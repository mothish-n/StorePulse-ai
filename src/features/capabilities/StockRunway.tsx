import { useState } from 'react';
import { sampleStores } from '../../data/stores';
import { toProductRow } from '../../lib/inventory';

const rows = sampleStores[0]!.products.slice(0, 4).map(toProductRow);
const MAX_DAYS = 45;

export function StockRunway({ className }: { className: string }) {
  const [leadTime, setLeadTime] = useState(14);
  const atRisk = rows.filter((row) => row.daysOfCover < leadTime).length;

  return (
    <article className={`panel p-6 sm:p-8 ${className}`}>
      <h3 className="title text-2xl">Reorder before the shelf is empty</h3>
      <label htmlFor="lead-time" className="mt-5 flex justify-between text-sm font-semibold">
        <span>Supplier lead time</span>
        <span>{leadTime} days</span>
      </label>
      <input id="lead-time" type="range" min={5} max={40} value={leadTime} onChange={(e) => setLeadTime(Number(e.target.value))} className="mt-2 w-full accent-blue" />

      <ul className="mt-5 space-y-4">
        {rows.map((row) => {
          const short = row.daysOfCover < leadTime;
          return (
            <li key={row.sku}>
              <div className="flex justify-between gap-3 text-sm">
                <span>{row.name}</span>
                <span className={`shrink-0 font-semibold ${short ? 'text-bad' : 'text-good'}`}>
                  {Math.round(row.daysOfCover)} days, {short ? 'order now' : 'covered'}
                </span>
              </div>
              <div className="relative mt-1.5 h-2.5 rounded-full bg-paper">
                <div className={`h-full rounded-full transition-colors ${short ? 'bg-bad' : 'bg-blue'}`} style={{ width: `${Math.min(100, (row.daysOfCover / MAX_DAYS) * 100)}%` }} />
                <div className="absolute -top-1 h-4.5 w-0.5 bg-ink transition-[left] duration-200" style={{ left: `${(leadTime / MAX_DAYS) * 100}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
      <p role="status" className="mt-5 text-sm text-muted">
        {atRisk === 0 ? 'Every product lasts until a new delivery.' : `${atRisk} of ${rows.length} products would sell out before delivery.`}
      </p>
    </article>
  );
}
