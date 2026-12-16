import { useRef } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { identity, modules } from '@/data/portfolio';
import { useUniverse } from '@/context/UniverseContext';
import BrandMark from '@/components/brand/BrandMark';
import Ambience from './Ambience';

export default function TopBar() {
  const { activeModule, openModule, closeModule } = useUniverse();
  const menu = useRef<HTMLDialogElement>(null);

  return (
    <header className="masthead">
      <button className="signature" onClick={() => {
        if (activeModule) closeModule();
        else document.querySelector('.hub')?.scrollTo({ top: 0 });
      }} aria-label="李进浩 · 返回首页">
        <BrandMark />
        {identity.nameEn}
      </button>
      <div className="tools">
        <Ambience />
        <a className="pill resume" href={identity.resumeUrl} download={identity.resumeDownloadName}>
          <Download size={16} /> 下载简历
        </a>
        <button className="icon-button menu-trigger" onClick={() => menu.current?.showModal()}
          aria-label="打开导航" aria-haspopup="dialog">
          <span /><span />
        </button>
      </div>
      <dialog ref={menu} className="directory" aria-label="站点导航"
        onClick={event => { if (event.target === menu.current) menu.current?.close(); }}>
        <div>
          <div className="flex items-center justify-between">
            <span className="eyebrow">Navigation</span>
            <button className="icon-button" aria-label="关闭导航" onClick={() => menu.current?.close()}>
              <X size={20} />
            </button>
          </div>
          <nav>
            <button onClick={() => { menu.current?.close(); closeModule(); }}>
              首页 <small>Home</small><ArrowUpRight />
            </button>
            {modules.map(m => (
              <button key={m.id} aria-current={m.id === activeModule ? 'page' : undefined}
                onClick={() => { menu.current?.close(); openModule(m.id); }}>
                {m.label} <small>{m.labelEn}</small><ArrowUpRight />
              </button>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
