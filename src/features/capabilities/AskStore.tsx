import { AnimatePresence, m } from 'framer-motion';
import { useState } from 'react';

const questions = [
  { q: 'Why did sales dip on Tuesday?', a: 'Traffic held steady, but checkout completion fell. A discount code that ended Monday night was still shown in your banner.' },
  { q: 'What should I restock first?', a: 'Barrier repair serum. About 7 days remain and your supplier needs 14.' },
  { q: 'Which product is underperforming?', a: 'The three-step starter set. It gets plenty of views but converts far below your other products.' },
];

export function AskStore({ className }: { className: string }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <article className={`panel flex flex-col border-sun! bg-sun! p-6 ${className}`}>
      <h3 className="title text-xl">Ask your store</h3>
      <p className="mt-1 text-sm">Scripted answers in this demo, no live model.</p>
      <div className="mt-4 flex flex-col items-start gap-2">
        {questions.map((item, i) => (
          <button
            key={item.q}
            type="button"
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
            className="rounded-2xl border border-ink/25 px-4 py-2 text-left text-sm font-semibold transition-[background-color,translate] hover:translate-x-1 hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            {item.q}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 min-h-28 grow">
        <AnimatePresence mode="wait">
          {index !== null && (
            <m.p key={index} className="rounded-2xl rounded-tl-sm bg-white p-4 text-sm leading-relaxed" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              {questions[index]!.a}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}
