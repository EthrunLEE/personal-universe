import { useEffect } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { identity, metrics } from '@/data/portfolio';
import { useUniverse } from '@/context/UniverseContext';
import Magnetic from '@/components/motion/Magnetic';

function MetricValue({ value, index }: { value: string; index: number }) {
  const { activeModule, reducedMotion } = useUniverse();
  const target = Number.parseInt(value, 10);
  const count = useMotionValue(reducedMotion ? target : 0);
  const digits = useTransform(count, n => Math.round(n).toString());

  useEffect(() => {
    if (reducedMotion) {
      count.set(target);
      return;
    }
    if (activeModule || count.get() === target) return;
    const animation = animate(count, target, {
      delay: 0.24 + index * 0.08,
      duration: 1.1,
      ease: [0.25, 0.6, 0.35, 1],
    });
    return () => animation.stop();
  }, [activeModule, count, index, reducedMotion, target]);

  return (
    <dd>
      <span className="sr-only">{value}</span>
      <span className="metric-digits" aria-hidden>
        <span>{target}</span>
        <motion.span>{digits}</motion.span>
      </span>
      {value.includes('万') && <small aria-hidden>万</small>}
      {value.endsWith('+') && <sup aria-hidden>+</sup>}
    </dd>
  );
}

export default function IdentityPanel() {
  const { openModule } = useUniverse();
  const [role, specialty] = identity.title.split(' × ');

  return (
    <section className="identity" aria-labelledby="name">
      <p className="eyebrow">Personal Universe</p>
      <h1 id="name">{identity.name}<span /></h1>
      <p className="role">{role}<span>×</span>{specialty}</p>
      <p className="mission">{identity.tagline}</p>
      <dl className="metrics">
        {metrics.map(({ value, label }, index) => (
          <div key={label}>
            <dt>{label}</dt>
            <MetricValue value={value} index={index} />
          </div>
        ))}
      </dl>
      <div className="actions">
        <Magnetic strength={0.09}>
          <button className="pill primary" onClick={() => openModule('projects')}>
            探索项目 <ArrowUpRight size={19} />
          </button>
        </Magnetic>
        <button className="pill" onClick={() => openModule('contact')}>
          <Mail size={17} /> 联系我
        </button>
      </div>
    </section>
  );
}
