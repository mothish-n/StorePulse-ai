import { m } from 'framer-motion';
import { buttonStyles } from '../../components/ui/buttonStyles';

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="overflow-hidden bg-blue pt-20 text-white sm:pt-28">
      <div className="shell flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="cta-title" className="display max-w-[14ch] text-[clamp(2.4rem,6vw,4.8rem)]">Start with one fix this week.</h2>
        <div className="flex flex-wrap gap-3 lg:pb-2">
          <a href="#demo" className={buttonStyles('sun')}>Try the demo</a>
          <a href="#pricing" className={buttonStyles('onBlue')}>Compare plans</a>
        </div>
      </div>
      {/* The hero trace returns, drawn once as the page ends. */}
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" className="mt-10 block h-28 w-full">
        <m.path
          d="M0 80H170l18-6 14 6 12 14 18-72 18 92 16-34H520l18-6 14 6 12 10 18-52 18 68 16-26H880l18-6 14 6 12 16 18-80 18 98 16-34H1200"
          fill="none"
          stroke="#ffc233"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
      </svg>
    </section>
  );
}
