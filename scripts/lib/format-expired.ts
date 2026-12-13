import { formatOsloDateTime } from '@/server/messages';
import type { ExpiredRow } from '@/server/services/retention';

// Output of `npm run delete-old`. Only type, id and time (AD-10).

const TYPE_LABEL: Record<ExpiredRow['type'], string> = {
  booking: 'bestilling',
  contact: 'melding',
};

export function formatExpired(rows: ExpiredRow[], deleted: boolean): string {
  if (rows.length === 0) return 'Ingen bestillinger eller meldinger er gamle nok til å slettes.';
  const lines = rows.map(
    (row) => `${TYPE_LABEL[row.type].padEnd(10)}  ${row.id}  ${formatOsloDateTime(row.createdAt)}`,
  );
  const title = deleted
    ? `Slettet ${rows.length}:`
    : `${rows.length} kan slettes (ingenting er slettet ennå):`;
  const next = deleted
    ? 'Slett også e-postene om de samme henvendelsene i e-postprogrammet.'
    : 'Kjør `npm run delete-old:confirm` for å slette dem for godt.';
  return [title, '', ...lines, '', next].join('\n');
}
