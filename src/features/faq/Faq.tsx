import { AnimatePresence, m } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { faqs, faqTopics } from '../../data/faq';

export function Faq() {
  const [topic, setTopic] = useState<(typeof faqTopics)[number]>('All');
  const [openId, setOpenId] = useState<string | null>('real');
  const visible = faqs.filter((item) => topic === 'All' || item.topic === topic);

  return (
    <section id="faq" aria-labelledby="faq-title" className="shell grid gap-10 py-24 sm:py-32 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <div>
        <h2 id="faq-title" className="display text-[clamp(2rem,4.6vw,3.4rem)]">Fair questions</h2>
        <div role="group" aria-label="Filter questions by topic" className="mt-6 flex flex-wrap gap-2 lg:flex-col lg:items-start">
          {faqTopics.map((item) => (
            <button key={item} type="button" aria-pressed={topic === item} onClick={() => setTopic(item)} className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-semibold transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">
              {item}
            </button>
          ))}
        </div>
      </div>

      <ul className="border-t border-ink/20">
        {visible.map((item) => {
          const open = openId === item.id;
          return (
            <li key={item.id} className="border-b border-ink/20">
              <h3>
                <button type="button" id={`faq-q-${item.id}`} aria-expanded={open} aria-controls={`faq-a-${item.id}`} onClick={() => setOpenId(open ? null : item.id)} className="group flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-semibold">
                  {item.question}
                  <Plus aria-hidden="true" className={`shrink-0 text-blue transition-transform duration-200 group-hover:scale-125 ${open ? 'rotate-45' : ''}`} />
                </button>
              </h3>
              <div id={`faq-a-${item.id}`} role="region" aria-labelledby={`faq-q-${item.id}`}>
                <AnimatePresence initial={false}>
                  {open && (
                    <m.div className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.24, ease: 'easeOut' }}>
                      <p className="max-w-[62ch] pb-6 leading-relaxed text-ink-soft">{item.answer}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
