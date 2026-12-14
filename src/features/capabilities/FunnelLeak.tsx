import { useState } from 'react';
import { formatNumber, formatPercent } from '../../lib/format';

const stages = [
  { name: 'Visited', count: 42000, advice: 'Traffic is the starting point. StorePulse compares every later step against it.' },
  { name: 'Added to cart', count: 3864, advice: 'Most visitors leave before adding anything. Check product pages with many views and few carts first.' },
  { name: 'Reached checkout', count: 2164, advice: 'Some carts stall before checkout. Showing shipping cost earlier often helps.' },
  { name: 'Purchased', count: 1125, advice: 'Nearly half of checkouts are not completed. A timely reminder is the first fix to test.' },
];

export function FunnelLeak({ className }: { className: string }) {
  const [selected, setSelected] = useState(3);
  
  return (
    <article className={`panel flex flex-col bg-ink! p-6 text-white sm:p-8 ${className}`}>
      <h3 className="title text-2xl">Find where sales leak</h3>
      <p className="mt-2 max-w-[48ch] text-white/75">Pick a step to see how many shoppers make it there from the one before.</p>

      <div className="mt-8 grid grid-cols-4 items-end gap-2 sm:gap-3">
        {stages.map((stage, index) => {
          const previous = stages[index - 1];
          const kept = previous ? stage.count / previous.count : 1;
          return (
            <button
              key={stage.name}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className="group flex flex-col rounded-lg text-left"
            >
              <span className="text-sm font-semibold sm:text-xl">{formatNumber(stage.count)}</span>
              <span className="text-xs text-white/65">{formatPercent(kept, 0)}</span>
              <span className="mt-2 flex h-40 items-end">
                {/* Height is the share kept from the previous step, on a true linear scale. */}
                <span
                  className="w-full rounded-t-md bg-white/20 transition-colors group-hover:bg-white/35 group-aria-pressed:bg-sun"
                  style={{ height: `${kept * 100}%` }}
                />
              </span>
              <span className="mt-2 min-h-8 text-xs leading-tight font-medium">{stage.name}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-white/60">Bar height shows the share that continued from the step before.</p>
      <p aria-live="polite" className="mt-5 min-h-18 border-t border-white/15 pt-4 text-white/90">
        {stages[selected]!.advice}
      </p>
    </article>
  );
}
