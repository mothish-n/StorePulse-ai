import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import { Navbar } from '../components/layout/Navbar';
import { Hero } from '../features/hero/Hero';
import { useDeferredModule } from '../hooks/useDeferredModule';

const loadBelowFold = () => import('./BelowFold');

export function App() {
  const { loaded, failed } = useDeferredModule(loadBelowFold);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only z-50 rounded-lg bg-sun px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <div id="top" />
        <Navbar />
        <main id="main" tabIndex={-1}>
          <Hero />
          {loaded && <loaded.Sections />}
          {failed && (
            <p role="alert" className="shell py-24">
              The rest of the page did not load. Check your connection and reload.
            </p>
          )}
        </main>
        {loaded && <loaded.Footer />}
      </MotionConfig>
    </LazyMotion>
  );
}
