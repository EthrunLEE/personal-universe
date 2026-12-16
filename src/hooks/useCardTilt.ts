import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type RefObject,
} from 'react';

/** app-source-2.0 style: perspective tilt + slight scale, 0.15s ease-out */
export function useCardTilt<T extends HTMLElement = HTMLDivElement>(
  maxDeg = 6,
  scale = 1.02,
) {
  const ref = useRef<T | null>(null);
  const [transform, setTransform] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
  );

  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const card = ref.current;
      if (!card || window.matchMedia('(pointer: coarse)').matches) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -maxDeg;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * maxDeg;
      setTransform(
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
      );
    },
    [maxDeg, scale],
  );

  const onMouseLeave = useCallback(() => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)');
  }, []);

  const style: CSSProperties = {
    transform,
    transition: 'transform 0.15s ease-out',
    willChange: 'transform',
  };

  return {
    ref: ref as RefObject<T>,
    style,
    onMouseMove,
    onMouseLeave,
  };
}
