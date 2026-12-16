import { identity, metrics } from '@/data/portfolio';
import { HoloMetric, HoloTag, HoloTitle, Reveal } from '../HoloBits';

export default function AboutModule() {
  return (
    <div className="space-y-8">
      <HoloTitle code="about" title="关于我" hint={identity.philosophy} />

      <div className="grid grid-cols-3 gap-3">
        {metrics.map((m, i) => (
          <HoloMetric key={m.label} value={m.value} label={m.label} delay={80 + i * 70} />
        ))}
      </div>

      <Reveal delay={280} className="holo-shard p-5 md:p-6">
        <p className="text-[15px] leading-8 text-slate-300">{identity.about}</p>
      </Reveal>

      <Reveal delay={360} className="flex flex-wrap gap-2">
        {identity.aboutTags.map((tag) => (
          <HoloTag key={tag} hot>
            {tag}
          </HoloTag>
        ))}
      </Reveal>
    </div>
  );
}
