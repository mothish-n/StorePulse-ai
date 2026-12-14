import { AnimatePresence, m } from 'framer-motion';
import { Check, RotateCcw, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Area, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { seriesFor, suggestedActions, totalsFor, type Metric, type Range } from '../../data/dashboard';
import { formatMoney, formatMoneyCompact, formatNumber, formatPercent, formatSigned } from '../../lib/format';

const ranges = [
  { value: '24h', label: '24 hours' },
  { value: '7d', label: '7 days' },
  { value: '30d', label: '30 days' },
] as const;

const metrics: { id: Metric; label: string }[] = [
  { id: 'revenue', label: 'Revenue' },
  { id: 'orders', label: 'Orders' },
  { id: 'conversion', label: 'Conversion rate' },
];

type Decision = 'approved' | 'skipped';

export default function DashboardPreview({ addedOrders, addedRevenue }: { addedOrders: number; addedRevenue: number }) {
  const [range, setRange] = useState<Range>('7d');
  const [metric, setMetric] = useState<Metric>('revenue');
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const data = useMemo(() => seriesFor(range, metric), [range, metric]);
  const totals = totalsFor(range);

  const display = {
    revenue: formatMoney(totals.revenue.value + addedRevenue),
    orders: formatNumber(totals.orders.value + addedOrders),
    conversion: formatPercent(totals.conversion.value, 2),
  };
  const formatValue = (value: number) =>
    metric === 'revenue' ? formatMoney(value) : metric === 'orders' ? formatNumber(value) : `${value}%`;
  const undo = (id: string) =>
    setDecisions((current) => Object.fromEntries(Object.entries(current).filter(([key]) => key !== id)));

  const approved = Object.values(decisions).filter((d) => d === 'approved').length;

  return (
    <div className="panel overflow-hidden shadow-lift">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
        <p className="flex flex-wrap items-center gap-2 font-semibold">
          Fern &amp; Field
          <span className="rounded-md bg-sun-soft px-2 py-0.5 text-xs font-semibold">Sample store</span>
        </p>
        <SegmentedControl label="Date range" value={range} options={ranges} onChange={setRange} />
      </div>

      <div className="grid lg:grid-cols-[1fr_21rem]">
        <div className="min-w-0 p-4 sm:p-6">
          <div role="group" aria-label="Metric shown in chart" className="grid grid-cols-3 border-b border-line">
            {metrics.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={metric === item.id}
                onClick={() => setMetric(item.id)}
                className="-mb-px border-b-3 border-transparent pr-2 pb-3 text-left transition-colors hover:border-line aria-pressed:border-blue"
              >
                <span className="block text-xs text-muted sm:text-sm">{item.label}</span>
                <span className="title mt-1 block text-lg sm:text-3xl">{display[item.id]}</span>
                <span className={`text-xs font-semibold ${totals[item.id].change >= 0 ? 'text-good' : 'text-bad'}`}>
                  {formatSigned(totals[item.id].change)}
                  <span className="sr-only sm:not-sr-only sm:font-normal sm:text-muted"> on previous</span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-4 flex gap-5 text-xs text-muted" aria-hidden="true">
            <span className="flex items-center gap-2"><span className="h-0.5 w-5 bg-blue" /> This period</span>
            <span className="flex items-center gap-2"><span className="w-5 border-t-2 border-dashed border-[#8e90ab]" /> Previous period</span>
          </div>
          <div className="mt-2 h-60 sm:h-72" role="img" aria-label={`${metric} over ${range}, compared with the previous period`}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="#e8e9f1" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} minTickGap={16} tick={{ fill: '#63647f', fontSize: 12 }} />
                <YAxis
                  width={48}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#63647f', fontSize: 12 }}
                  tickFormatter={(value: number) =>
                    metric === 'revenue' ? formatMoneyCompact(value) : metric === 'conversion' ? `${value}%` : formatNumber(value)
                  }
                />
                <Tooltip
                  formatter={(value) => formatValue(Number(value))}
                  contentStyle={{ borderRadius: 10, border: '1px solid #dcdeea', fontSize: 13 }}
                />
                <Area type="monotone" dataKey="current" name="This period" stroke="#2a2fd6" strokeWidth={2} fill="#2a2fd6" fillOpacity={0.09} animationDuration={500} />
                <Line type="monotone" dataKey="previous" name="Previous period" stroke="#8e90ab" strokeWidth={2} strokeDasharray="5 5" dot={false} animationDuration={500} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <aside aria-label="Suggested actions" className="border-t border-line bg-[#fafaff] p-4 sm:p-6 lg:border-t-0 lg:border-l">
          <h2 className="flex items-center gap-2 font-semibold">
            <Sparkles size={17} className="text-blue" aria-hidden="true" /> What to do next
          </h2>
          <p className="mt-1 text-sm text-muted" role="status">
            {approved === 0 ? 'Approve an action to queue it.' : `${approved} queued in the sample store.`}
          </p>
          <ul className="mt-3 divide-y divide-line">
            {suggestedActions.map((action) => {
              const decision = decisions[action.id];
              return (
                <li key={action.id} className="py-4">
                  <p className={`text-sm font-semibold ${decision === 'skipped' ? 'text-muted line-through' : ''}`}>{action.title}</p>
                  <p className="mt-1 text-sm text-muted">{action.detail}</p>
                  <AnimatePresence mode="wait" initial={false}>
                    <m.div
                      key={decision ?? 'open'}
                      className="mt-3 flex items-center gap-2"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.14 }}
                    >
                      {decision ? (
                        <>
                          {decision === 'approved' && (
                            <span className="flex items-center gap-1 rounded-md bg-good-soft px-2 py-1 text-xs font-semibold text-good">
                              <Check size={13} aria-hidden="true" /> Queued
                            </span>
                          )}
                          <button
                            type="button"
                            className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-ink-soft hover:bg-paper"
                            aria-label={`Undo: ${action.title}`}
                            onClick={() => undo(action.id)}
                          >
                            <RotateCcw size={12} aria-hidden="true" /> Undo
                          </button>
                        </>
                      ) : (
                        <>
                          <button type="button" className="rounded-md bg-ink px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue" aria-label={`Approve: ${action.title}`} onClick={() => setDecisions((d) => ({ ...d, [action.id]: 'approved' }))}>
                            Approve
                          </button>
                          <button type="button" className="rounded-md px-3 py-1.5 text-xs font-semibold text-ink-soft hover:bg-paper" aria-label={`Skip: ${action.title}`} onClick={() => setDecisions((d) => ({ ...d, [action.id]: 'skipped' }))}>
                            Skip
                          </button>
                        </>
                      )}
                    </m.div>
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
