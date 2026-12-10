// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ActionResult } from '@/server/actions/result';
import {
  ActionForm,
  ActionFormFooter,
  SubmissionIdField,
  type ActionFormTexts,
  type FormAction,
} from './action-form';

const TEXTS: ActionFormTexts = {
  submit: 'Send bestilling',
  pending: 'Sender …',
  sentPrefix: 'Bestilling sendt kl.',
  sentNote: 'Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.',
  startOver: 'Ny bestilling',
  failed: 'Bestillingen ble ikke sendt. Det du har skrevet er beholdt, så du kan prøve igjen.',
};

/** An action that answers when the test says so. */
function controlledAction() {
  const calls: FormData[] = [];
  const resolvers: Array<(result: ActionResult) => void> = [];
  const action: FormAction = vi.fn(
    (_previous: ActionResult | null, formData: FormData) =>
      new Promise<ActionResult>((resolve) => {
        calls.push(formData);
        resolvers.push(resolve);
      }),
  );
  /** Answers the latest call, once React has made it. */
  async function answer(result: ActionResult) {
    await waitFor(() => expect(resolvers.length).toBeGreaterThan(0));
    await act(async () => resolvers.at(-1)!(result));
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Sender …' })).toBeNull());
  }
  return { action, calls, answer };
}

const SERVER_ID = '11111111-1111-4111-8111-111111111111';

function renderForm(action: FormAction, initialSubmissionId?: string) {
  return render(
    <ActionForm action={action} initialSubmissionId={initialSubmissionId}>
      {({ locked }) => (
        <>
          <label htmlFor="name">Navn</label>
          <input id="name" name="name" readOnly={locked} />
          <input type="hidden" name="startedAt" defaultValue="1" />
          <SubmissionIdField />
          <ActionFormFooter texts={TEXTS} startOverHref="/bestill" />
        </>
      )}
    </ActionForm>,
  );
}

const status = () => document.querySelector<HTMLElement>('[role="status"]')!;
const alert = () => document.querySelector<HTMLElement>('[role="alert"]')!;
const nameField = () => screen.getByLabelText('Navn') as HTMLInputElement;
const submissionId = () =>
  document.querySelector<HTMLInputElement>('input[name="submissionId"]')!.value;
const submit = () => fireEvent.submit(document.querySelector('form')!);

afterEach(cleanup);

describe('ActionForm', () => {
  it('has empty status and alert regions from the start', () => {
    renderForm(controlledAction().action);
    expect(status().textContent).toBe('');
    expect(status().getAttribute('aria-live')).toBe('polite');
    expect(status().getAttribute('aria-atomic')).toBe('true');
    expect(alert().textContent).toBe('');
    expect(submissionId()).toBe('');
  });

  it('sends the submissionId the server made for the page', async () => {
    const { action, calls, answer } = controlledAction();
    renderForm(action, SERVER_ID);
    expect(submissionId()).toBe(SERVER_ID);
    submit();
    await answer({ ok: false, error: 'SEND_FAILED' });
    expect(calls[0].get('submissionId')).toBe(SERVER_ID);
  });

  it('treats a failed request as SEND_FAILED: unlocks, shows the alert and keeps the values', async () => {
    let fail = true;
    const action: FormAction = vi.fn(async () => {
      if (fail) throw new Error('Failed to fetch');
      return { ok: true, sentAt: '2026-12-10T13:32:00.000Z' } as const;
    });
    renderForm(action, SERVER_ID);
    fireEvent.change(nameField(), { target: { value: 'Kari' } });

    submit();

    await waitFor(() => expect(alert().textContent).toBe(TEXTS.failed));
    expect(nameField().value).toBe('Kari');
    expect(nameField().readOnly).toBe(false);
    expect(screen.getByRole('button', { name: 'Send bestilling' })).toBeTruthy();

    // Not stuck: the next send goes through, with the same id.
    fail = false;
    submit();
    await waitFor(() => expect(document.querySelector('[data-confirmation]')).not.toBeNull());
    expect(action).toHaveBeenCalledTimes(2);
    const ids = vi.mocked(action).mock.calls.map(([, formData]) => formData.get('submissionId'));
    expect(ids).toEqual([SERVER_ID, SERVER_ID]);
  });

  it('shows «Sender …», locks the fields and ignores more submits while sending', async () => {
    const { action, calls, answer } = controlledAction();
    renderForm(action);
    fireEvent.change(nameField(), { target: { value: 'Kari' } });

    submit();
    submit();
    const button = await screen.findByRole('button', { name: 'Sender …' });
    submit();

    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(nameField().readOnly).toBe(true);
    expect(status().textContent).toBe('Sender …');
    expect(calls).toHaveLength(1);
    expect(calls[0].get('name')).toBe('Kari');
    expect(calls[0].get('submissionId')).toMatch(/^[0-9a-f-]{36}$/);
    expect(submissionId()).toBe(calls[0].get('submissionId'));
    // Finish the send: React entangles unfinished actions with the next test's.
    await answer({ ok: false, error: 'SEND_FAILED' });
  });

  it('shows the confirmation with the Oslo time, moves focus to it and keeps the fields locked', async () => {
    const { action, answer } = controlledAction();
    renderForm(action);
    submit();
    await answer({ ok: true, sentAt: '2026-12-10T13:32:00.000Z' });

    const confirmation = document.querySelector<HTMLElement>('[data-confirmation]')!;
    expect(confirmation.textContent).toContain('Bestilling sendt kl. 14:32');
    expect(confirmation.textContent).toContain(TEXTS.sentNote);
    expect(confirmation.getAttribute('tabindex')).toBe('-1');
    expect(confirmation.getAttribute('role')).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(confirmation));
    expect(screen.queryByRole('button', { name: 'Send bestilling' })).toBeNull();
    expect(status().textContent).toBe(`Bestilling sendt kl. 14:32. ${TEXTS.sentNote}`);
    expect(nameField().readOnly).toBe(true);
  });

  it('keeps what was typed and the same submissionId after ok: false', async () => {
    const { action, calls, answer } = controlledAction();
    renderForm(action);
    fireEvent.change(nameField(), { target: { value: 'Kari' } });
    submit();
    await answer({ ok: false, error: 'SEND_FAILED' });
    const id = calls[0].get('submissionId');

    expect(alert().textContent).toBe(TEXTS.failed);
    expect(nameField().value).toBe('Kari');
    expect(nameField().readOnly).toBe(false);
    const button = screen.getByRole('button', { name: 'Send bestilling' });
    expect(button.getAttribute('aria-disabled')).toBeNull();

    submit();
    await screen.findByRole('button', { name: 'Sender …' });
    expect(calls).toHaveLength(2);
    expect(calls[1].get('submissionId')).toBe(id);
    await answer({ ok: false, error: 'SPAM' });
    // No values in the answer, and the id is still kept.
    expect(submissionId()).toBe(id);
  });

  it('«Ny bestilling» unlocks, clears, restarts the spam timer and makes a new submissionId', async () => {
    const { action, calls, answer } = controlledAction();
    renderForm(action, SERVER_ID);
    fireEvent.change(nameField(), { target: { value: 'Kari' } });
    submit();
    await answer({ ok: true, sentAt: '2026-12-10T13:32:00.000Z' });
    const id = calls[0].get('submissionId');

    const link = screen.getByRole('link', { name: 'Ny bestilling' });
    // Without JavaScript it loads an empty booking page.
    expect(link.getAttribute('href')).toBe('/bestill');
    const before = Date.now();
    fireEvent.click(link);

    await waitFor(() => expect(nameField().value).toBe(''));
    expect(nameField().readOnly).toBe(false);
    expect(document.activeElement).toBe(nameField());
    expect(screen.getByRole('button', { name: 'Send bestilling' })).toBeTruthy();
    expect(status().textContent).toBe('');
    const startedAt = document.querySelector<HTMLInputElement>('input[name="startedAt"]')!;
    expect(Number(startedAt.value)).toBeGreaterThanOrEqual(before);

    submit();
    await screen.findByRole('button', { name: 'Sender …' });
    expect(calls[1].get('submissionId')).toMatch(/^[0-9a-f-]{36}$/);
    expect(calls[1].get('submissionId')).not.toBe(id);
    await answer({ ok: false, error: 'SPAM' });
  });
});
