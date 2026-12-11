// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { SpamFields } from './spam-fields';

afterEach(cleanup);

const startedAt = (container: HTMLElement) =>
  container.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value;

describe('SpamFields', () => {
  it('keeps the start time when the form is drawn again', () => {
    const before = Date.now();
    const { container, rerender } = render(<SpamFields />);
    const first = startedAt(container);
    expect(Number(first)).toBeGreaterThanOrEqual(before);

    rerender(<SpamFields />);

    expect(startedAt(container)).toBe(first);
  });
});
