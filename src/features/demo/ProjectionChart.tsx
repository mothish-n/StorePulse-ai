import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatMoney, formatMoneyCompact } from '../../lib/format';

interface Week {
  week: string;
  baseline: number;
  projected: number;
}

export function ProjectionChart({ data }: { data: Week[] }) {
  return (
    <figure className="mt-8">
      <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted">
        <span className="font-semibold text-ink">Projected weekly revenue</span>
        <span className="flex items-center gap-2"><span aria-hidden="true" className="h-0.5 w-5 bg-blue" /> With changes</span>
        <span className="flex items-center gap-2"><span aria-hidden="true" className="w-5 border-t-2 border-dashed border-[#8e90ab]" /> No changes</span>
      </figcaption>
      <div className="mt-3 h-64 sm:h-72" role="img" aria-label={`Weekly revenue reaches ${formatMoney(data.at(-1)?.projected ?? 0)} by week ${data.length}, against ${formatMoney(data.at(-1)?.baseline ?? 0)} with no changes`}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="#e8e9f1" />
            <XAxis dataKey="week" tickFormatter={(w: string) => w.replace('Week ', 'W')} tickLine={false} axisLine={false} tick={{ fill: '#63647f', fontSize: 12 }} />
            {/* Lines, not bars, so the axis can start above zero without exaggerating area. */}
            <YAxis width={52} domain={[(min: number) => Math.floor((min * 0.9) / 1000) * 1000, (max: number) => Math.ceil((max * 1.08) / 1000) * 1000]} tickFormatter={(v: number) => formatMoneyCompact(v)} tickLine={false} axisLine={false} tick={{ fill: '#63647f', fontSize: 12 }} />
            <Tooltip formatter={(value) => formatMoney(Number(value))} contentStyle={{ borderRadius: 10, border: '1px solid #dcdeea', fontSize: 13 }} />
            <Line name="No changes" dataKey="baseline" stroke="#8e90ab" strokeWidth={2} strokeDasharray="5 5" dot={false} animationDuration={400} />
            <Line name="With changes" dataKey="projected" stroke="#2a2fd6" strokeWidth={2.5} dot={{ r: 4, fill: '#2a2fd6', stroke: '#fff', strokeWidth: 2 }} animationDuration={400} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}
