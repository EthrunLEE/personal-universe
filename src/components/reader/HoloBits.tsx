import type { ReactNode } from 'react';
import { modulesById, type ModuleId } from '@/data/portfolio';

export function HoloTitle({ code, title, hint }: { code: ModuleId; title: string; hint?: string }) {
  return (
    <header className="chapter-title">
      <p className="eyebrow">{modulesById[code].labelEn}</p>
      <h2>{title}</h2>
      {hint && <p>{hint}</p>}
    </header>
  );
}

export function HoloMetric({ value, label, delay = 0 }: { value: string; label: string; delay?: number }) {
  return (
    <Reveal className="holo-shard p-3 sm:p-5" delay={delay}>
      <div className="text-xl font-semibold text-teal sm:text-3xl">{value}</div>
      <div className="mt-2 text-xs text-slate-300">{label}</div>
    </Reveal>
  );
}

export function HoloTag({ children, hot = false }: { children: ReactNode; hot?: boolean }) {
  return <span className={hot ? 'tag hot' : 'tag'}>{children}</span>;
}

export function Reveal({ children, delay = 0, className = '' }: {
  children: ReactNode; delay?: number; className?: string;
}) {
  return (
    <div className={`holo-reveal ${className}`} style={{ animationDelay: `${delay * 0.45}ms` }}>
      {children}
    </div>
  );
}
