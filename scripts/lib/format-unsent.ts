import { formatOsloDateTime } from '@/server/messages';
import type { UnsentRow } from '@/server/services/unsent';

// Output of `npm run unsent`. Only type, id, time, service and status (AD-10).

const TYPE_LABEL: Record<UnsentRow['type'], string> = {
  booking: 'bestilling',
  contact: 'melding',
};

/** The rows as an aligned text table, or one line when there are none. */
export function formatUnsent(rows: UnsentRow[]): string {
  if (rows.length === 0) {
    return 'Ingen bestillinger eller meldinger venter. Alle e-poster til Andreas er sendt.';
  }
  const header = ['Type', 'Id', 'Mottatt', 'Tjeneste', 'Status'];
  const lines = rows.map((row) => [
    TYPE_LABEL[row.type],
    row.id,
    formatOsloDateTime(row.createdAt),
    row.serviceSlug ?? '-',
    row.emailStatus,
  ]);
  const widths = header.map((title, column) =>
    Math.max(title.length, ...lines.map((line) => line[column].length)),
  );
  const pad = (cells: string[]) =>
    cells
      .map((cell, column) => cell.padEnd(widths[column]))
      .join('  ')
      .trimEnd();
  return [`${rows.length} ikke sendt (eldste først):`, '', pad(header), ...lines.map(pad)].join(
    '\n',
  );
}
