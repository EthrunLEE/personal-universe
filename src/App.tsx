import { useEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { identity, modulesById } from '@/data/portfolio';
import TopBar from '@/components/hub/TopBar';
import HubView from '@/components/hub/HubView';
import ReaderShell from '@/components/reader/ReaderShell';

export default function App() {
  const { activeModule } = useUniverse();
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    document.title = `${identity.name} · ${activeModule ? modulesById[activeModule].label : 'Personal Universe'}`;
    if (!activeModule) opener.current?.focus({ preventScroll: true });
  }, [activeModule]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="universe" data-reading={!!activeModule}>
        <TopBar />
        <div inert={!!activeModule} onFocusCapture={event => { opener.current = event.target; }}>
          <HubView />
        </div>
        <AnimatePresence initial={false}>
          {activeModule && <ReaderShell activeModule={activeModule} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
