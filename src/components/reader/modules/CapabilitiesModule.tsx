import { capabilityCategories, capabilityNetwork } from '@/data/portfolio';
import { HoloTag, HoloTitle, Reveal } from '../HoloBits';

export default function CapabilitiesModule() {
  return (
    <div className="space-y-8">
      <HoloTitle
        code="capabilities"
        title="能力栈"
        hint="从具体业务场景出发，拆解我解决问题的方法。"
      />

      <Reveal delay={80}>
        <div className="grid gap-3 sm:grid-cols-2">
          {capabilityNetwork.map(row => (
            <div key={row.scene} className="holo-shard p-5">
              <p className="text-sm font-medium md:text-base">{row.scene}</p>
              <p className="mt-2 text-sm text-teal">→ {row.capability}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="space-y-6">
        {capabilityCategories.map((cat, ci) => (
          <Reveal key={cat.name} delay={220 + ci * 70}>
            <div className="flex items-center gap-2">
              <span className="h-px w-4 bg-teal/60" />
              <h3 className="font-mono text-xs tracking-[0.2em] text-teal/80">{cat.name}</h3>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <HoloTag key={item}>{item}</HoloTag>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
