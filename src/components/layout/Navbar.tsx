import { AnimatePresence, m } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navLinks, sectionIds } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { buttonStyles } from '../ui/buttonStyles';
import { Logo } from './Logo';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <header className={`sticky top-0 z-40 bg-blue text-white transition-shadow ${scrolled || open ? 'shadow-[0_8px_30px_-12px_rgb(10_10_60/0.6)]' : ''}`}>
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="rounded-lg" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'location' : undefined}
                className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-white/10 aria-[current]:bg-white/15"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#demo" className={buttonStyles('sun', 'max-sm:hidden')}>
            Try the demo
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="rounded-lg p-2.5 hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className="lg:hidden">
        <AnimatePresence initial={false}>
          {open && (
            <m.ul
              className="shell overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              {[...navLinks, { id: 'demo', label: 'Try the demo' }].map((link, index) => (
                <li key={`${link.id}-${index}`} className="border-t border-white/15 last:mb-3">
                  <a href={`#${link.id}`} className="block py-3 font-semibold" onClick={() => setOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </m.ul>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
