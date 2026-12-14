import { ArrowDown, ArrowUp, ArrowUpDown, Download } from 'lucide-react';
import { useState } from 'react';
import { buttonStyles } from '../../components/ui/buttonStyles';
import type { SampleStore } from '../../data/stores';
import { downloadCsv, toCsv } from '../../lib/csv';
import { formatMoney, formatPercent } from '../../lib/format';
import { toProductRow, type ProductRow } from '../../lib/inventory';

type SortKey = 'name' | 'revenue30d' | 'conversion' | 'daysOfCover';

const columns: { key: SortKey; label: string }[] = [
  { key: 'name', label: 'Product' },
  { key: 'revenue30d', label: 'Sales, 30 days' },
  { key: 'conversion', label: 'Units per view' },
  { key: 'daysOfCover', label: 'Stock left' },
];

const compare = (key: SortKey) => (a: ProductRow, b: ProductRow) =>
  key === 'name' ? a.name.localeCompare(b.name) : a[key] - b[key];

export function ProductTable({ store }: { store: SampleStore }) {
  const [sort, setSort] = useState<{ key: SortKey; ascending: boolean }>({ key: 'revenue30d', ascending: false });
  const [onlyAtRisk, setOnlyAtRisk] = useState(false);

  const rows = store.products
    .map(toProductRow)
    .filter((row) => !onlyAtRisk || row.atRisk)
    .sort((a, b) => compare(sort.key)(a, b) * (sort.ascending ? 1 : -1));

  const exportRows = () =>
    downloadCsv(
      `${store.id}-sample-products.csv`,
      toCsv(
        ['SKU', 'Product', 'Sales 30d (USD)', 'Units per view', 'Days of stock', 'Lead time (days)'],
        rows.map((r) => [r.sku, r.name, r.revenue30d, r.conversion.toFixed(4), Math.round(r.daysOfCover), r.leadTimeDays]),
      ),
    );

  return (
    <div className="panel mt-4 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <h3 className="font-semibold">Products in {store.name}</h3>
        <div className="flex flex-wrap items-center gap-4">
          <label htmlFor="at-risk" className="flex items-center gap-2 text-sm font-medium">
            <input id="at-risk" type="checkbox" checked={onlyAtRisk} onChange={(e) => setOnlyAtRisk(e.target.checked)} className="size-4 accent-blue" />
            Only show stockout risks
          </label>
          <button type="button" onClick={exportRows} className={buttonStyles('outline')}>
            <Download size={16} aria-hidden="true" /> Export CSV
          </button>
        </div>
      </div>
      {/* Focusable so keyboard users can scroll the table sideways on small screens. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className="overflow-x-auto" role="region" aria-label="Product table" tabIndex={0}>
        <table className="w-full text-left text-sm">
          <thead className="border-y border-line bg-paper">
            <tr>
              {columns.map((column) => {
                const active = sort.key === column.key;
                const Icon = !active ? ArrowUpDown : sort.ascending ? ArrowUp : ArrowDown;
                return (
                  <th key={column.key} scope="col" aria-sort={active ? (sort.ascending ? 'ascending' : 'descending') : 'none'} className={`px-3 py-1 sm:px-5 ${column.key === 'conversion' ? 'max-sm:hidden' : ''}`}>
                    <button type="button" className="inline-flex items-center gap-1.5 py-2 font-semibold" onClick={() => setSort({ key: column.key, ascending: active ? !sort.ascending : column.key === 'name' })}>
                      {column.label}
                      <Icon size={13} aria-hidden="true" className={active ? 'text-blue' : 'text-muted'} />
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={row.sku} className="transition-colors hover:bg-[#f7f7fe]">
                <th scope="row" className="px-3 py-3 font-medium sm:px-5">
                  {row.name}
                  <span className="block text-xs font-normal text-muted">{row.sku}</span>
                </th>
                <td className="px-3 py-3 sm:px-5">{formatMoney(row.revenue30d)}</td>
                <td className="px-5 py-3 max-sm:hidden">{formatPercent(row.conversion)}</td>
                <td className="px-3 py-3 sm:px-5">
                  <span className={`rounded-md px-2 py-1 text-xs font-semibold ${row.atRisk ? 'bg-bad-soft text-bad' : 'bg-good-soft text-good'}`}>
                    {Math.round(row.daysOfCover)} days{row.atRisk ? ', reorder' : ''}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={4} className="px-5 py-8 text-muted">No stockout risks. Clear the filter to see all products.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
