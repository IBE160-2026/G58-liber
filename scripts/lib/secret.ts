export const MIN_SECRET_LENGTH = 32;

/**
 * Returns the .env text with a new BETTER_AUTH_SECRET if the current one is
 * missing or shorter than 32 characters, or null when nothing needs to change.
 */
export function withSecret(envText: string, makeSecret: () => string): string | null {
  const match = envText.match(/^BETTER_AUTH_SECRET=(.*)$/m);
  const current = match?.[1]?.trim().replace(/^["']|["']$/g, '') ?? '';
  if (current.length >= MIN_SECRET_LENGTH) return null;

  const line = `BETTER_AUTH_SECRET=${makeSecret()}`;
  if (match) return envText.replace(/^BETTER_AUTH_SECRET=.*$/m, line);
  return `${envText.replace(/\s*$/, '')}\n${line}\n`;
}
