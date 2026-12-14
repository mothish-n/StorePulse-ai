import { m, useReducedMotion } from 'framer-motion';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { buttonStyles } from '../../components/ui/buttonStyles';
import { useOnScreen } from '../../hooks/useOnScreen';
import { useOrderStream } from '../../hooks/useOrderStream';
import { formatMoney } from '../../lib/format';
import { PulseStrip } from './PulseStrip';

const DashboardPreview = lazy(() => import('./DashboardPreview'));

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] as const },
});

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  const playing = userChoice ?? !reducedMotion;
  const [ref, onScreen] = useOnScreen<HTMLElement>();
  const stream = useOrderStream(playing && onScreen);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative">
      <div className="bg-blue pt-10 pb-40 text-white sm:pt-12 sm:pb-52">
        <div className="shell">
          <div className="grid gap-7 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-12">
            <m.h1 id="hero-title" {...rise(0)} className="display text-[clamp(2.6rem,5.6vw,4.4rem)]">
              Know your store’s next move.
            </m.h1>
            <m.div {...rise(0.12)} className="lg:pb-2">
              <p className="max-w-[44ch] text-lg leading-relaxed text-white/90">
                StorePulse AI reads your sales, shoppers and stock, then tells you what to fix first and does the routine part once you approve.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#demo" className={buttonStyles('sun')}>
                  Try the demo
                  <ArrowDown size={18} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
                </a>
                <a href="#how-it-works" className={buttonStyles('onBlue')}>See how it connects</a>
              </div>
              <p className="mt-4 text-sm text-white/80">Concept product for Shopify. Every number here is sample data.</p>
            </m.div>
          </div>
        </div>

        <m.div {...rise(0.24)} className="mt-6">
          <PulseStrip playing={playing && onScreen} latest={stream.latest} />
          <div className="shell mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
            <p className="min-w-0">
              <span className="font-semibold text-sun">Simulated order #{stream.latest.id}</span>{' '}
              <span className="text-white/85">
                {stream.latest.item} to {stream.latest.city}, {formatMoney(stream.latest.total)}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setUserChoice(!playing)}
              className="inline-flex items-center gap-2 rounded-md px-2 py-1 font-semibold hover:bg-white/10"
            >
              {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              {playing ? 'Pause live feed' : 'Play live feed'}
            </button>
          </div>
        </m.div>
      </div>

      <m.div {...rise(0.34)} className="shell relative -mt-28 sm:-mt-40">
        <Suspense fallback={<div className="panel min-h-[36rem] shadow-lift" aria-busy="true" />}>
          <DashboardPreview addedOrders={stream.added} addedRevenue={stream.addedRevenue} />
        </Suspense>
      </m.div>
    </section>
  );
}
