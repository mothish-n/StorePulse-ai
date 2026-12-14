import { Footer } from '../components/layout/Footer';
import { Capabilities } from '../features/capabilities/Capabilities';
import { FinalCta } from '../features/cta/FinalCta';
import { Demo } from '../features/demo/Demo';
import { Faq } from '../features/faq/Faq';
import { Pricing } from '../features/pricing/Pricing';
import { Workflow } from '../features/workflow/Workflow';

/** Everything below the hero, shipped as one chunk so anchor links land in the right place. */
export function Sections() {
  return (
    <>
      <Capabilities />
      <Demo />
      <Workflow />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}

export { Footer };
