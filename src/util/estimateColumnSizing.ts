import { ColumnDef, ColumnSizingState } from "@tanstack/react-table";

import { Dataset } from "@/components/Datasets";

const CHAR_PX = 6;    // ~0.55 × font-size for a typical sans-serif font
const PADDING = 16;     // cell padding left + right
export const DEFAULT_COLUMN_MIN = 20;
export const DEFAULT_COLUMN_MAX = 400;

export default function estimateColumnSizing(
  columns: ColumnDef<Dataset, any>[],
  rows: Dataset[],
  sample = 200,
): ColumnSizingState {
  const sizing: ColumnSizingState = {};
  const sampled = rows.slice(0, sample);

  for (const col of columns) {
    const id = (col.id ?? (col as any).accessorKey) as string;
    const header = typeof col.header === 'string' ? col.header : id;

    let maxLen = header.length;
    for (const row of sampled) {
      const v = (row as any)[id];
      if (v != null) maxLen = Math.max(maxLen, String(v).length);
    }

    sizing[id] = Math.min(DEFAULT_COLUMN_MAX, Math.max(DEFAULT_COLUMN_MIN, Math.ceil(maxLen * CHAR_PX + PADDING)));
  }
  return sizing;
}
