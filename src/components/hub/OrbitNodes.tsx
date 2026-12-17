import { BriefcaseBusiness, FlaskConical, Layers3, Mail, UserRound, FolderOpen } from 'lucide-react';
import { modules, type ModuleId } from '@/data/portfolio';
import { useUniverse } from '@/context/UniverseContext';

/** angle + optical scale — Lucide glyphs don't fill the viewBox evenly */
const positions = {
  projects: [FolderOpen, -58, 1],
  experience: [BriefcaseBusiness, 2, 0.96],
  capabilities: [Layers3, 53, 0.98],
  contact: [Mail, 116, 1],
  lab: [FlaskConical, 184, 1.02],
  about: [UserRound, 232, 1],
} as const;

export default function OrbitNodes({ preview }: { preview: (id: ModuleId | null) => void }) {
  const { openModule } = useUniverse();
  return (
    <nav className="orbit" aria-label="星球导航">
      <div className="orbit-track" aria-hidden="true">
        <div className="satellites"><i /><i /><i /><i /></div>
      </div>
      {modules.map(mod => {
        const [Icon, angle, scale] = positions[mod.id];
        const theta = angle * Math.PI / 180;
        return (
          <button
            key={mod.id}
            className="orbit-node"
            data-node={mod.id}
            style={{ left: `${50 + Math.cos(theta) * 50}%`, top: `${50 + Math.sin(theta) * 50}%` }}
            onPointerEnter={event => { if (event.pointerType === 'mouse') preview(mod.id); }}
            onPointerLeave={() => preview(null)}
            onFocus={event => { if (event.currentTarget.matches(':focus-visible')) preview(mod.id); }}
            onBlur={() => preview(null)}
            onClick={() => { preview(null); openModule(mod.id, 'orbit'); }}
            aria-label={`${mod.label}，${mod.subtitle}`}
          >
            <span className="node-icon" aria-hidden style={{ ['--icon-scale' as string]: scale }}>
              <Icon strokeWidth={1.7} />
            </span>
            <span className="node-label">{mod.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
