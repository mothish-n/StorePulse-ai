import { useState } from 'react';

const segments = [
  { id: 'new', label: 'New', size: 46, next: 'Send a welcome note with care tips.' },
  { id: 'repeat', label: 'Repeat', size: 31, next: 'Suggest a refill around day 40.' },
  { id: 'lapsing', label: 'Lapsing', size: 23, next: 'Win back with a reason to return.' },
] as const;

/** One dot per customer in a sample of 100, scattered in a stable shuffled order. */
const dots = Array.from({ length: 100 }, (_, i) => {
  const rank = (i * 37) % 100;
  return rank < 46 ? 'new' : rank < 77 ? 'repeat' : 'lapsing';
});

export function Segments({ className }: { className: string }) {
  const [selected, setSelected] = useState<(typeof segments)[number]['id']>('repeat');
  const current = segments.find((s) => s.id === selected)!;

  return (
    <article className={`panel flex flex-col border-blue-soft! bg-blue-soft! p-6 ${className}`}>
      <h3 className="title text-xl">Know who is buying</h3>
      <div role="group" aria-label="Customer segment" className="mt-4 flex flex-wrap gap-2">
        {segments.map((segment) => (
          <button
            key={segment.id}
            type="button"
            aria-pressed={segment.id === selected}
            onClick={() => setSelected(segment.id)}
            className="rounded-full border border-blue/30 px-3 py-1 text-sm font-semibold transition-colors hover:border-blue aria-pressed:border-blue aria-pressed:bg-blue aria-pressed:text-white"
          >
            {segment.label}
          </button>
        ))}
      </div>
      <div aria-hidden="true" className="mx-auto mt-5 grid w-full max-w-60 grid-cols-10 gap-2">
        {dots.map((segment, i) => (
          <span key={i} className={`aspect-square rounded-full transition-[background-color,scale] duration-300 ${segment === selected ? 'bg-blue' : 'scale-60 bg-blue/30'}`} />
        ))}
      </div>
      <p aria-live="polite" className="mt-5 text-sm">
        <strong>{current.size} of 100 sample customers.</strong> {current.next}
      </p>
    </article>
  );
}
