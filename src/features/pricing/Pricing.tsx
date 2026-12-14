import { AnimatePresence, m } from 'framer-motion';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { buttonStyles } from '../../components/ui/buttonStyles';
import { Dialog } from '../../components/ui/Dialog';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { formatMoney, formatNumber } from '../../lib/format';
import { PAID_MONTHS_PER_YEAR, plans, priceFor, recommendPlan, type BillingCycle, type Plan } from '../../lib/pricing';

const cycles = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: `Yearly, ${12 - PAID_MONTHS_PER_YEAR} months free` },
] as const;

const orderStops = [100, 300, 500, 1000, 2000, 3000, 5000, 10000, 15000, 25000];
const exactMoney = (value: number) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: Number.isInteger(value) ? 0 : 2 });

export function Pricing() {
  const [cycle, setCycle] = useState<BillingCycle>('monthly');
  const [stop, setStop] = useState(3);
  const [chosen, setChosen] = useState<Plan | null>(null);
  const orders = orderStops[stop]!;
  const recommended = recommendPlan(orders);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-white py-24 sm:py-32">
      <div className="shell">
        <SectionHeading id="pricing-title" title="Priced by how much you sell">
          Illustrative pricing for the concept. Nothing can be bought on this page.
        </SectionHeading>

        <div className="mt-10 grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
          <SegmentedControl label="Billing period" value={cycle} options={cycles} onChange={setCycle} />
          <div className="max-w-xl">
            <label htmlFor="orders" className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
              <span>Orders in a typical month: {formatNumber(orders)}</span>
              <span className="text-blue" aria-live="polite">{recommended ? `${recommended.name} fits` : 'Above Scale, would need a custom plan'}</span>
            </label>
            <input id="orders" type="range" min={0} max={orderStops.length - 1} value={stop} onChange={(e) => setStop(Number(e.target.value))} aria-valuetext={`${orders} orders`} className="mt-2 w-full accent-blue" />
          </div>
        </div>

        {/* One joined table rather than three floating cards, so plans compare line by line. */}
        <div className="mt-8 grid overflow-hidden rounded-2xl border border-line lg:grid-cols-3">
          {plans.map((plan) => {
            const price = priceFor(plan, cycle);
            const fits = recommended?.id === plan.id;
            return (
              <article key={plan.id} className={`flex flex-col border-b border-line p-6 transition-colors last:border-b-0 sm:p-8 lg:border-r lg:border-b-0 lg:last:border-r-0 ${fits ? 'bg-blue-soft' : 'bg-white'}`}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="title text-2xl">{plan.name}</h3>
                  {fits && <span className="rounded-md bg-blue px-2 py-1 text-xs font-semibold text-white">Fits your volume</span>}
                </div>
                <p className="mt-2 min-h-12 text-ink-soft">{plan.summary}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <m.span key={price.perMonth} className="display text-5xl" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
                      {exactMoney(price.perMonth)}
                    </m.span>
                  </AnimatePresence>
                  <span className="text-muted">/ month</span>
                </p>
                <p className="mt-2 text-sm text-muted">
                  {cycle === 'yearly' ? `${formatMoney(price.billed)} billed yearly, saving ${formatMoney(price.saving)}` : 'Billed every month'}
                </p>
                <button type="button" onClick={() => setChosen(plan)} className={buttonStyles(fits ? 'blue' : 'outline', 'mt-6')}>
                  Preview {plan.name}
                </button>
                <p className="mt-6 text-sm font-semibold">Up to {formatNumber(plan.orderLimit)} orders a month</p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <Check size={17} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>

      <Dialog open={chosen !== null} onClose={() => setChosen(null)} title={chosen ? `${chosen.name} plan preview` : 'Plan preview'}>
        {chosen && (
          <>
            <dl className="divide-y divide-line rounded-xl border border-line px-4">
              {[
                ['Billing', cycle === 'yearly' ? 'Yearly' : 'Monthly'],
                ['Each charge would be', formatMoney(priceFor(chosen, cycle).billed)],
                ['Charged to you today', formatMoney(0)],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 py-3">
                  <dt>{term}</dt>
                  <dd className="font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <p>StorePulse AI is a concept, so there is no checkout. A real app would ask you to approve this charge inside Shopify.</p>
            <a href="#demo" onClick={() => setChosen(null)} className={buttonStyles('blue', 'w-full')}>Go to the demo</a>
          </>
        )}
      </Dialog>
    </section>
  );
}
