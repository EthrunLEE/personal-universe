import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/** Only the surface spins. The light source and ring stay in world space. */
export default function Planet({ still }: { still: boolean }) {
  const start = useRef({ x: 0, rotation: 0, scale: 1 });
  const angle = useMotionValue(0);
  const rotation = useSpring(angle, { stiffness: 155, damping: 22 });
  const tilt = useSpring(0, { stiffness: 75, damping: 17 });

  return (
    <motion.div
      className="planet"
      aria-hidden="true"
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        const el = event.currentTarget;
        el.setPointerCapture(event.pointerId);
        start.current = { x: event.clientX, rotation: angle.get(), scale: 180 / el.offsetWidth };
      }}
      onPointerMove={event => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
        const delta = (event.clientX - start.current.x) * start.current.scale;
        angle.set(start.current.rotation + delta);
        if (!still) tilt.set(Math.tanh(delta / 65) * 9);
      }}
      onLostPointerCapture={() => tilt.set(0)}
    >
      <div className="globe">
        <motion.div className="surface" style={{ rotate: still ? angle : rotation }}>
          <div />
        </motion.div>
        <div className="shade" />
        <div className="light" />
      </div>
      <motion.div className="belt" style={{ rotate: tilt }} />
    </motion.div>
  );
}
