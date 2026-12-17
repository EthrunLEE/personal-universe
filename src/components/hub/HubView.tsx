import { useEffect, useState } from 'react';
import { MapPin, Mouse, Pause, Play } from 'lucide-react';
import { identity, modulesById, type ModuleId } from '@/data/portfolio';
import { useUniverse } from '@/context/UniverseContext';
import IdentityPanel from './IdentityPanel';
import OrbitNodes from './OrbitNodes';
import Planet from './Planet';

const shanghai = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai', hour12: false, timeStyle: 'medium',
});

function LocalTime() {
  const [time, setTime] = useState(() => shanghai.format(new Date()));
  useEffect(() => {
    const timer = window.setInterval(() => setTime(shanghai.format(new Date())), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="local-time">
      <MapPin size={15} /> {identity.location} <i /> <time>{time}</time>
    </div>
  );
}

export default function HubView() {
  const { activeModule, reducedMotion } = useUniverse();
  const [paused, setPaused] = useState(false);
  const [preview, setPreview] = useState<ModuleId | null>(null);

  return (
    <main className="hub" data-paused={paused || !!activeModule} data-still={paused}>
      <div className="stage">
        <IdentityPanel />
        <div className="system">
          <Planet still={!!reducedMotion || paused} />
          <OrbitNodes preview={setPreview} />
        </div>
        <footer className="instruments">
          <LocalTime />
          <div className="control">
            <span className="hint" key={preview}>
              {preview ? modulesById[preview].hook : <><Mouse size={15} /> 拖动星球 · 点击节点探索</>}
            </span>
            {!reducedMotion && (
              <button className="icon-button" onClick={() => setPaused(!paused)}
                aria-label={paused ? '恢复星球动画' : '暂停星球动画'}>
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            )}
          </div>
        </footer>
      </div>
    </main>
  );
}
