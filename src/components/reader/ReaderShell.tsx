import { useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useIsPresent } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  moduleIndex, modules, modulesById, nextModuleId, prevModuleId, type ModuleId,
} from '@/data/portfolio';
import { useUniverse } from '@/context/UniverseContext';
import AboutModule from './modules/AboutModule';
import ProjectsModule from './modules/ProjectsModule';
import ExperienceModule from './modules/ExperienceModule';
import CapabilitiesModule from './modules/CapabilitiesModule';
import LabModule from './modules/LabModule';
import ContactModule from './modules/ContactModule';

const views = {
  about: AboutModule, projects: ProjectsModule, experience: ExperienceModule,
  capabilities: CapabilitiesModule, lab: LabModule, contact: ContactModule,
};

export default function ReaderShell({ activeModule }: { activeModule: ModuleId }) {
  const { openModule, closeModule, reducedMotion } = useUniverse();
  const present = useIsPresent();
  const scroller = useRef<HTMLDivElement>(null);
  const positions = useRef<Partial<Record<ModuleId, number>>>({});
  const next = nextModuleId(activeModule);
  const prev = prevModuleId(activeModule);

  useLayoutEffect(() => {
    const element = scroller.current;
    if (!element) return;
    element.scrollTop = positions.current[activeModule] ?? 0;
    element.focus({ preventScroll: true });
  }, [activeModule]);

  useEffect(() => {
    if (!present) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.defaultPrevented || document.querySelector('dialog[open]')) return;
      if (event.key === 'Escape') closeModule();
      if (event.key === 'ArrowRight' && next) openModule(next);
      if (event.key === 'ArrowLeft' && prev) openModule(prev);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [present, openModule, closeModule, next, prev]);

  return (
    <motion.main className="reader" inert={!present}
      initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: reducedMotion ? 0 : 0.2 }}>
      <div className="reader-layout">
        <aside>
          <button className="back" onClick={closeModule}><ArrowLeft size={16} /> 返回首页</button>
          <nav aria-label="切换章节">
            {modules.map((m, i) => (
              <button key={m.id} aria-current={m.id === activeModule ? 'page' : undefined}
                onClick={() => openModule(m.id)}>
                <small>0{i + 1}</small>{m.label}
              </button>
            ))}
          </nav>
          <span className="page-number">0{moduleIndex(activeModule) + 1} / 0{modules.length}</span>
        </aside>
        <div className="chapters" ref={scroller} tabIndex={-1} aria-label={modulesById[activeModule].label}
          onScroll={event => { positions.current[activeModule] = event.currentTarget.scrollTop; }}>
          {/* Keep disclosure state when moving between chapters. */}
          {modules.map(({ id }) => {
            const View = views[id];
            return <section hidden={id !== activeModule} key={id}><View /></section>;
          })}
        </div>
        <footer>
          <button onClick={() => prev ? openModule(prev) : closeModule()}>
            <ArrowLeft size={15} /> {prev ? modulesById[prev].label : '首页'}
          </button>
          <button onClick={() => next ? openModule(next) : closeModule()}>
            {next ? `下一篇 · ${modulesById[next].label}` : '返回首页'} <ArrowRight size={15} />
          </button>
        </footer>
      </div>
    </motion.main>
  );
}
