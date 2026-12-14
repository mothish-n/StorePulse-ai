import { SectionHeading } from '../../components/ui/SectionHeading';
import { AskStore } from './AskStore';
import { Automations } from './Automations';
import { FunnelLeak } from './FunnelLeak';
import { Segments } from './Segments';
import { StockRunway } from './StockRunway';

export function Capabilities() {
  return (
    <section id="features" aria-labelledby="features-title" className="shell py-24 sm:py-32">
      <SectionHeading id="features-title" title="Five jobs you can stop doing by hand">
        Each panel below is a working miniature of the feature. Click around: everything responds, and everything is sample data.
      </SectionHeading>
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <FunnelLeak className="md:col-span-2 lg:col-span-7" />
        <StockRunway className="md:col-span-2 lg:col-span-5" />
        <Automations className="lg:col-span-4" />
        <Segments className="lg:col-span-4" />
        <AskStore className="md:col-span-2 lg:col-span-4" />
      </div>
    </section>
  );
}
