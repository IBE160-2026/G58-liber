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
  failed:
    'Bestillingen ble ikke sendt. Det kan være dårlig dekning. Det du har skrevet er beholdt, så du kan prøve igjen. Du kan også ringe eller sende e-post til Andreas.',
  callLink: 'Ring',
  emailLink: 'Send e-post til',
};

const CONTACT = { phone: '+47 400 00 000', email: 'andreas@example.test' };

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
          <ActionFormFooter texts={TEXTS} contact={CONTACT} startOverHref="/bestill" />
        </>
      )}
    </ActionForm>,
  );
}

/** Two fields that show `fieldErrors` the way the booking form does. */
function renderWithFieldErrors(action: FormAction) {
  return render(
    <ActionForm action={action}>
      {({ fieldErrors }) => (
        <>
          {(['name', 'email'] as const).map((field) => (
            <div key={field}>
              <label htmlFor={field}>{field}</label>
              <input
                id={field}
                name={field}
                type={field === 'email' ? 'email' : 'text'}
                required
                aria-invalid={fieldErrors?.[field] ? 'true' : undefined}
                aria-describedby={fieldErrors?.[field] ? `${field}-error` : undefined}
              />
              {fieldErrors?.[field] && <p id={`${field}-error`}>{fieldErrors[field]}</p>}
            </div>
          ))}
          <ActionFormFooter texts={TEXTS} contact={CONTACT} startOverHref="/bestill" />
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

    await waitFor(() => expect(alert().textContent).toContain(TEXTS.failed));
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

    expect(alert().textContent).toContain(TEXTS.failed);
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

  it('VALIDATION: messages at the fields, focus on the first invalid field, alert empty', async () => {
    const { action, answer } = controlledAction();
    renderWithFieldErrors(action);
    const name = screen.getByLabelText('name') as HTMLInputElement;
    const email = screen.getByLabelText('email') as HTMLInputElement;
    fireEvent.change(email, { target: { value: 'kari@' } });

    submit();
    await answer({
      ok: false,
      error: 'VALIDATION',
      fieldErrors: { email: 'E-postadressen ser ikke riktig ut.', name: 'Skriv inn navnet ditt.' },
      values: { email: 'kari@' },
    });

    expect(name.getAttribute('aria-invalid')).toBe('true');
    expect(email.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById('name-error')!.textContent).toBe('Skriv inn navnet ditt.');
    // First in form order, not first in the answer.
    await waitFor(() => expect(document.activeElement).toBe(name));
    expect(alert().textContent).toBe('');
    expect(email.value).toBe('kari@');
  });

  it('hides a field message once the field is valid in the browser, and keeps the others', async () => {
    const { action, answer } = controlledAction();
    renderWithFieldErrors(action);
    submit();
    await answer({
      ok: false,
      error: 'VALIDATION',
      fieldErrors: { name: 'Skriv inn navnet ditt.', email: 'E-postadressen ser ikke riktig ut.' },
    });
    const name = screen.getByLabelText('name') as HTMLInputElement;
    const email = screen.getByLabelText('email') as HTMLInputElement;

    // Still empty: still invalid, the message stays.
    fireEvent.input(name, { target: { value: '' } });
    expect(document.getElementById('name-error')).not.toBeNull();

    fireEvent.input(name, { target: { value: 'Kari' } });
    await waitFor(() => expect(document.getElementById('name-error')).toBeNull());
    expect(name.getAttribute('aria-invalid')).toBeNull();
    expect(email.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById('email-error')).not.toBeNull();
  });

  it.each(['SEND_FAILED', 'SPAM'] as const)(
    '%s: the same alert with phone and e-mail links, focus on the active send button',
    async (error) => {
      const { action, answer } = controlledAction();
      renderWithFieldErrors(action);
      const name = screen.getByLabelText('name') as HTMLInputElement;
      fireEvent.change(name, { target: { value: 'Kari' } });
      name.focus();

      submit();
      await answer({ ok: false, error });

      expect(alert().textContent).toContain(TEXTS.failed);
      expect(alert().textContent).not.toMatch(/spam/i);
      const call = screen.getByRole('link', { name: 'Ring +47 400 00 000' });
      expect(call.getAttribute('href')).toBe('tel:+4740000000');
      const mail = screen.getByRole('link', { name: 'Send e-post til andreas@example.test' });
      expect(mail.getAttribute('href')).toBe('mailto:andreas@example.test');
      const button = screen.getByRole('button', { name: 'Send bestilling' });
      expect(button.getAttribute('aria-disabled')).toBeNull();
      await waitFor(() => expect(document.activeElement).toBe(button));
      expect(document.querySelector('[data-confirmation]')).toBeNull();
      expect(status().textContent).toBe('');
      expect(name.value).toBe('Kari');
    },
  );
});

/** The contact form's variant: the fields are emptied after success (Story 2.2). */
function renderClearingForm(action: FormAction) {
  return render(
    <ActionForm action={action} afterSuccess="clear">
      {({ locked, values }) => (
        <>
          <label htmlFor="name">Navn</label>
          <input id="name" name="name" readOnly={locked} defaultValue={values?.name ?? ''} />
          <label htmlFor="message">Melding</label>
          <textarea
            id="message"
            name="message"
            readOnly={locked}
            defaultValue={values?.message ?? ''}
          />
          <input type="hidden" name="startedAt" defaultValue="1" />
          <SubmissionIdField />
          <ActionFormFooter
            texts={{ ...TEXTS, submit: 'Send melding', sentPrefix: 'Melding sendt kl.' }}
            contact={CONTACT}
            buttonStyle="ghost"
          />
        </>
      )}
    </ActionForm>,
  );
}

describe('ActionForm with afterSuccess="clear"', () => {
  const messageField = () => screen.getByLabelText('Melding') as HTMLTextAreaElement;

  it('shows the time under the button, empties the fields and leaves focus alone', async () => {
    const { action, calls, answer } = controlledAction();
    renderClearingForm(action);
    fireEvent.change(nameField(), { target: { value: 'Ola' } });
    fireEvent.change(messageField(), { target: { value: 'Hei' } });
    messageField().focus();
    const before = Date.now();

    submit();
    await answer({ ok: true, sentAt: '2026-12-11T13:32:00.000Z' });

    await waitFor(() => expect(nameField().value).toBe(''));
    expect(messageField().value).toBe('');
    expect(messageField().readOnly).toBe(false);
    expect(status().textContent).toBe('Melding sendt kl. 14:32.');
    expect(document.activeElement).toBe(messageField());
    expect(document.querySelector('[data-confirmation]')).toBeNull();
    const button = screen.getByRole('button', { name: 'Send melding' });
    expect(button.className).toContain('button-ghost');
    expect(button.className).not.toContain('button-primary');
    const startedAt = document.querySelector<HTMLInputElement>('input[name="startedAt"]')!;
    expect(Number(startedAt.value)).toBeGreaterThanOrEqual(before);

    // A new message can be sent, with a new id.
    expect(submissionId()).not.toBe(calls[0].get('submissionId'));
    submit();
    await screen.findByRole('button', { name: 'Sender …' });
    expect(calls[1].get('submissionId')).toMatch(/^[0-9a-f-]{36}$/);
    expect(calls[1].get('submissionId')).not.toBe(calls[0].get('submissionId'));
    await answer({ ok: false, error: 'SEND_FAILED' });
  });

  it('keeps what was typed and the id after an error, then empties after the retry', async () => {
    const { action, calls, answer } = controlledAction();
    renderClearingForm(action);
    fireEvent.change(nameField(), { target: { value: 'Ola' } });
    fireEvent.change(messageField(), { target: { value: 'Hei' } });

    submit();
    await answer({
      ok: false,
      error: 'SEND_FAILED',
      values: { name: 'Ola', message: 'Hei', submissionId: SERVER_ID },
    });
    expect(nameField().value).toBe('Ola');
    expect(messageField().value).toBe('Hei');

    submit();
    await screen.findByRole('button', { name: 'Sender …' });
    expect(calls[1].get('submissionId')).toBe(SERVER_ID);
    await answer({ ok: true, sentAt: '2026-12-11T13:32:00.000Z' });
    // Also emptied when the values from the failed send were the fields' defaults.
    await waitFor(() => expect(nameField().value).toBe(''));
    expect(messageField().value).toBe('');
  });
});
