import { useState } from 'react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { Switch } from '../../components/ui/Switch';
import { sampleStores } from '../../data/stores';
import { formatMoney, formatSigned } from '../../lib/format';
import { actions, monthlyRevenue, projectWeeks, type ActionId, type Scenario } from '../../lib/simulation';
import { ProductTable } from './ProductTable';
import { ProjectionChart } from './ProjectionChart';

const scenarios = [
  { value: 'cautious', label: 'Cautious' },
  { value: 'expected', label: 'Expected' },
  { value: 'hopeful', label: 'Hopeful' },
] as const;

const storeOptions = sampleStores.map((s) => ({ value: s.id, label: s.category }));

export function Demo() {
  const [storeId, setStoreId] = useState(sampleStores[0]!.id);
  const [scenario, setScenario] = useState<Scenario>('expected');
  const [enabled, setEnabled] = useState<ReadonlySet<ActionId>>(new Set<ActionId>(['recovery']));

  const store = sampleStores.find((s) => s.id === storeId)!;
  const baseline = monthlyRevenue(store, new Set(), scenario);
  const projected = monthlyRevenue(store, enabled, scenario);

  const toggle = (id: ActionId, on: boolean) => {
    const next = new Set(enabled);
    if (on) next.add(id);
    else next.delete(id);
    setEnabled(next);
  };

  return (
    <section id="demo" aria-labelledby="demo-title" className="bg-white py-24 sm:py-32">
      <div className="shell">
        <SectionHeading id="demo-title" title="Try a change before you make it">
          Choose a sample store, switch on fixes and watch the eight-week projection move. The assumptions are printed beside each one.
        </SectionHeading>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold" aria-hidden="true">Store</span>
            <SegmentedControl label="Sample store" value={storeId} options={storeOptions} onChange={setStoreId} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold" aria-hidden="true">Outlook</span>
            <SegmentedControl label="Outlook" value={scenario} options={scenarios} onChange={setScenario} />
          </div>
        </div>

        <div className="panel mt-5 grid overflow-hidden lg:grid-cols-[22rem_1fr]">
          <div className="border-b border-line bg-[#fafaff] p-5 sm:p-6 lg:border-r lg:border-b-0">
            <h3 className="font-semibold">Fixes to test on {store.name}</h3>
            <div className="mt-2 divide-y divide-line">
              {actions.map((action) => (
                <Switch key={action.id} label={action.label} description={action.assumption} checked={enabled.has(action.id)} onChange={(on) => toggle(action.id, on)} />
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Cautious halves each change and Hopeful adds half again. These are illustrative assumptions, not benchmarks.
            </p>
          </div>

          <div className="min-w-0 p-5 sm:p-8">
            <dl className="grid gap-4 sm:grid-cols-3" aria-live="polite">
              <div>
                <dt className="text-sm text-muted">Monthly revenue today</dt>
                <dd className="title mt-1 text-2xl">{formatMoney(baseline)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">With your changes</dt>
                <dd className="title mt-1 text-2xl text-blue">{formatMoney(projected)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Difference</dt>
                <dd className="title mt-1 text-2xl">{formatSigned(projected / baseline - 1)}</dd>
              </div>
            </dl>
            <ProjectionChart data={projectWeeks(store, enabled, scenario)} />
          </div>
        </div>

        <ProductTable key={store.id} store={store} />
      </div>
    </section>
  );
}
