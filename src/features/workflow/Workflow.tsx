import { AnimatePresence, m } from 'framer-motion';
import { useRef, useState, type KeyboardEvent } from 'react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { workflowSteps } from '../../data/workflow';

export function Workflow() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = workflowSteps[index]!;

  const onKeyDown = (event: KeyboardEvent) => {
    const last = workflowSteps.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="how-it-works" aria-labelledby="workflow-title" className="shell py-24 sm:py-32">
      <SectionHeading id="workflow-title" title="From install to first fix">
        This is the planned Shopify integration. It is a design for how a real version would work, and this site does not connect to any store.
      </SectionHeading>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.35fr] lg:gap-12">
        <div role="tablist" aria-label="Integration steps" aria-orientation="vertical" className="flex flex-col">
          {workflowSteps.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={i === index}
              aria-controls="workflow-panel"
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={onKeyDown}
              className="group flex items-center gap-4 text-left"
            >
              {/* Numbered because the steps happen in this order; the rail fills as you advance. */}
              <span className="flex flex-col items-center self-stretch" aria-hidden="true">
                <span className={`w-0.5 grow ${i === 0 ? 'opacity-0' : i <= index ? 'bg-blue' : 'bg-line'}`} />
                <span className={`grid size-9 shrink-0 place-items-center rounded-full border-2 text-sm font-bold transition-colors ${i <= index ? 'border-blue bg-blue text-white' : 'border-line bg-white text-muted group-hover:border-blue'}`}>
                  {i + 1}
                </span>
                <span className={`w-0.5 grow ${i === workflowSteps.length - 1 ? 'opacity-0' : i < index ? 'bg-blue' : 'bg-line'}`} />
              </span>
              <span className={`title py-5 text-xl transition-colors sm:text-2xl ${i === index ? '' : 'text-muted group-hover:text-ink'}`}>{item.title}</span>
            </button>
          ))}
        </div>

        <div id="workflow-panel" role="tabpanel" aria-labelledby={`tab-${step.id}`} className="panel min-h-[27rem] p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={step.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <p className="max-w-[54ch] text-lg leading-relaxed">{step.text}</p>
              <div className="mt-6 rounded-xl bg-ink p-5 text-white">
                <h3 className="text-sm font-semibold text-sun">{step.heading}</h3>
                <ul className="mt-3 divide-y divide-white/10 text-sm">
                  {step.lines.map((line) => (
                    <li key={line} className="py-2 font-mono text-[0.82rem] break-words">{line}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-sm text-muted">{step.note}</p>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
