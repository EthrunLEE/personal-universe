import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { jobs } from '@/data/portfolio';
import { useCardTilt } from '@/hooks/useCardTilt';
import { HoloTitle } from '../HoloBits';

function JobCard({
  job,
  idx,
  open,
  onToggle,
}: {
  job: (typeof jobs)[number];
  idx: number;
  open: boolean;
  onToggle: () => void;
}) {
  const tilt = useCardTilt(5, 1.012);
  const visible = open ? job.highlights : job.highlights.slice(0, 2);

  return (
    <motion.article
      className="relative"
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Anchor on timeline axis; scale only the inner dot so transform doesn't shift it */}
      <span className="absolute -left-4 top-[1.375rem] flex h-0 w-0 items-center justify-center">
        <motion.span
          className="block h-2.5 w-2.5 rounded-full border-2"
          animate={
            open
              ? { borderColor: '#83efff', backgroundColor: '#103445', scale: 1.15 }
              : { borderColor: '#333340', backgroundColor: 'transparent', scale: 1 }
          }
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        />
      </span>
      <div
        ref={tilt.ref}
        className="group relative"
        style={tilt.style}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
      >
        <button
          type="button"
          data-active={open}
          className="holo-shard relative w-full p-4 text-left md:p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
          onClick={onToggle}
          aria-expanded={open}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              boxShadow:
                'inset 0 0 0 1px rgba(0, 212, 170, 0.28), 0 0 28px rgba(0, 212, 170, 0.07)',
            }}
            aria-hidden
          />
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#e8e6e3] md:text-base">{job.company}</h3>
              <p className="mt-0.5 text-sm text-teal">{job.role}</p>
            </div>
            <span className="text-xs text-slate-400">{job.period}</span>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">{job.description}</p>
          <ul className="mt-4 space-y-2">
            <AnimatePresence initial={false}>
              {visible.map((h) => (
                <motion.li
                  key={h}
                  className="flex gap-2 text-sm text-slate-300"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="text-teal">›</span>
                  <span>{h}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {job.highlights.length > 2 && (
            <p className="mt-3 text-xs text-teal">
              {open ? '收起' : `展开全部 ${job.highlights.length} 条`}
            </p>
          )}
        </button>
      </div>
    </motion.article>
  );
}

export default function ExperienceModule() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <div className="space-y-7">
      <HoloTitle
        code="experience"
        title="工作经历"
        hint="从消费端电商到企业服务，再到健康保障领域的产品管理。"
      />

      {/* pl-8 gutter; axis at left-4 (= gutter center) for both line and dots */}
      <div className="relative space-y-4 pl-8" style={{ perspective: 1200 }}>
        <div className="pointer-events-none absolute bottom-2 left-4 top-3 w-px -translate-x-1/2 bg-gradient-to-b from-teal via-teal/30 to-transparent" />

        {jobs.map((job, idx) => (
          <JobCard
            key={job.company}
            job={job}
            idx={idx}
            open={expanded === idx}
            onToggle={() => setExpanded(expanded === idx ? null : idx)}
          />
        ))}
      </div>
    </div>
  );
}
