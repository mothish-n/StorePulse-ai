import { useState } from 'react';
import { navLinks } from '../../data/navigation';
import { Dialog } from '../ui/Dialog';
import { Logo } from './Logo';

type Panel = 'about' | 'privacy' | null;

export function Footer() {
  const [panel, setPanel] = useState<Panel>(null);
  const linkClass = 'rounded text-white/80 underline-offset-4 hover:text-white hover:underline';

  return (
    <footer className="bg-ink pt-16 pb-10 text-white">
      <div className="shell grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-white/75">
            A concept app for Shopify merchants, designed and built as a front-end project. All stores, orders and results shown are simulated.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold">Product</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className={linkClass}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-semibold">This project</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><button type="button" className={linkClass} onClick={() => setPanel('about')}>About the demo</button></li>
            <li><button type="button" className={linkClass} onClick={() => setPanel('privacy')}>Privacy</button></li>
            <li><a href="#top" className={linkClass}>Back to top</a></li>
          </ul>
        </div>
      </div>
      <p className="shell mt-12 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/70">
        © {new Date().getFullYear()} StorePulse AI concept. Not affiliated with or endorsed by Shopify. Shopify is a trademark of Shopify Inc.
      </p>

      <Dialog open={panel === 'about'} onClose={() => setPanel(null)} title="About the demo">
        <p>StorePulse AI is a fictional product. The charts, orders, answers and projections run entirely in your browser on invented data.</p>
        <p>Nothing here calls Shopify, an AI model or a payment service. The “How it works” section describes how a real version would be built.</p>
      </Dialog>
      <Dialog open={panel === 'privacy'} onClose={() => setPanel(null)} title="Privacy">
        <p>This page has no sign-up form, analytics or tracking cookies, and sends nothing you do in the demo to a server.</p>
        <p>The hosting provider may keep standard request logs.</p>
      </Dialog>
    </footer>
  );
}
