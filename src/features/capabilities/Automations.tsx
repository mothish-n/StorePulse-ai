import { useState } from 'react';
import { Switch } from '../../components/ui/Switch';

const rules = [
  { id: 'tag', label: 'Tag repeat buyers', result: 'Tagged 12 customers as repeat buyers.' },
  { id: 'stock', label: 'Alert me on low stock', result: 'Sent a low-stock alert for 2 products.' },
  { id: 'hide', label: 'Hide sold-out products', result: 'Would hide 1 sold-out product after approval.' },
];

export function Automations({ className }: { className: string }) {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({ tag: true });
  const active = rules.filter((rule) => enabled[rule.id]);

  return (
    <article className={`panel flex flex-col p-6 ${className}`}>
      <h3 className="title text-xl">Automate the routine</h3>
      <div className="mt-3 divide-y divide-line">
        {rules.map((rule) => (
          <Switch key={rule.id} label={rule.label} checked={Boolean(enabled[rule.id])} onChange={(value) => setEnabled((state) => ({ ...state, [rule.id]: value }))} />
        ))}
      </div>
      <div aria-live="polite" className="mt-4 grow rounded-xl bg-paper p-4">
        <p className="text-sm font-semibold">Simulated activity</p>
        <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
          {active.length === 0 ? <li>Turn a rule on to see what it would do.</li> : active.map((rule) => <li key={rule.id}>{rule.result}</li>)}
        </ul>
      </div>
    </article>
  );
}
