import { labItems } from '@/data/portfolio';
import { useCardTilt } from '@/hooks/useCardTilt';
import { HoloTag, HoloTitle, Reveal } from '../HoloBits';

function LabCard({
  item,
  index,
}: {
  item: (typeof labItems)[number];
  index: number;
}) {
  const tilt = useCardTilt(5, 1.015);

  return (
    <Reveal delay={70 + index * 70}>
      <article
        ref={tilt.ref}
        className="holo-shard group relative p-4 md:p-5"
        style={tilt.style}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            boxShadow: 'inset 0 0 0 1px rgba(0, 212, 170, 0.28), 0 0 28px rgba(0, 212, 170, 0.07)',
          }}
          aria-hidden
        />
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-[#e8e6e3]">{item.title}</h3>
          <span
            className={`text-xs tracking-wide ${
              item.status === 'live' ? 'text-teal' : 'text-slate-400'
            }`}
          >
            ● {item.status === 'live' ? '已上线' : '即将推出'}
          </span>
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <HoloTag key={tag} hot={item.status === 'live'}>
              {tag}
            </HoloTag>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

export default function LabModule() {
  return (
    <div className="space-y-7">
      <HoloTitle code="lab" title="实验室" hint="用 AI 解决团队日常工作里的重复问题。" />

      <div className="space-y-3" style={{ perspective: 1200 }}>
        {labItems.map((item, i) => (
          <LabCard key={item.title} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}
