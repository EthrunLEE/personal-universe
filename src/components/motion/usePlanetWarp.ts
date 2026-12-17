import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { moduleIndex, type ModuleId } from '@/data/portfolio';
import { warpField } from './warpField';

function centerOf(element: Element) {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

/** Route changes own the timeline, including browser back/forward. Never delay navigation. */
export function usePlanetWarp(active: ModuleId | null) {
  const scene = useRef<HTMLDivElement>(null);
  const { state } = useLocation();
  const origin: ModuleId | null = state?.orbitOrigin ?? null;
  const previous = useRef({ active, origin });
  const interrupted = useRef(false);

  useLayoutEffect(() => {
    const root = scene.current;
    const from = previous.current;
    const reversing = interrupted.current;
    interrupted.current = false;
    previous.current = { active, origin };
    if (!root || active === from.active || !root.animate) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || document.hidden) return;

    if (active && from.active) {
      const sign = moduleIndex(active) > moduleIndex(from.active) ? 1 : -1;
      const slide = root.querySelector('.chapters > section:not([hidden])')?.animate([
        { opacity: 0, transform: `translateX(${sign * 26}px)` },
        { opacity: 1, transform: 'none' },
      ], { duration: 350, easing: 'cubic-bezier(.22,1,.36,1)' });
      return () => slide?.cancel();
    }

    // An immediate reversal cancels the trip instead of replaying from its far end.
    if (reversing) {
      // Cancelling the delayed entrance would otherwise expose a fully opaque
      // reader for one frame before Framer Motion starts its exit.
      if (!active) {
        const hide = root.querySelector('.reader')?.animate(
          [{ opacity: 0 }, { opacity: 0 }], { duration: 250 },
        );
        return () => hide?.cancel();
      }
      return;
    }
    const system = root.querySelector('.system');
    const planet = root.querySelector('.planet');
    if (!system || !planet || root.querySelector('.hub[data-still=true]')) return;
    const entering = !!active;
    const source = entering ? origin : from.origin;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('.orbit-node'));
    const selected = nodes.find(node => node.dataset.node === source);
    const node = selected ? centerOf(selected) : null;
    const center = centerOf(system);
    const dx = root.clientWidth / 2 - center.x;
    const dy = root.clientHeight / 2 - center.y;
    const radius = system.clientWidth / 2;
    const tilt = node ? Math.atan2(node.y - center.y, node.x - center.x) * 5 : 0;
    const lite = navigator.hardwareConcurrency <= 4;
    const duration = entering ? 1200 : 800;
    const animations: Animation[] = [];
    const play = (element: Element | null, frames: Keyframe[]) => {
      if (!element) return;
      animations.push(element.animate(frames, {
        duration, direction: entering ? 'normal' : 'reverse',
      }));
    };

    const camera = (p: number, zoom: number) => {
      const arc = Math.sin(p * Math.PI) * .23;
      const x = dx * p + (node ? node.x - center.x : 0) * arc;
      const y = dy * p + (node ? node.y - center.y : 0) * arc;
      return `translate(${x}px, ${y}px) rotate(${tilt * p}deg) scale(${zoom})`;
    };
    const zoom = Math.min(lite ? 3.6 : 6, Math.hypot(root.clientWidth, root.clientHeight) / (2 * radius) * 1.15);
    const resting = { transform: 'scale(1.27)', opacity: .32 };
    play(planet, [
      { offset: 0, transform: camera(0, 1), opacity: 1 },
      { offset: .13, transform: camera(0, 1.04), opacity: 1, easing: 'cubic-bezier(.42,0,.7,.4)' },
      { offset: .45, transform: camera(.85, 1.85), opacity: 1, easing: 'ease-in' },
      { offset: .61, transform: camera(1, zoom), opacity: .76 },
      { offset: .71, transform: camera(1, zoom * 1.08), opacity: 0 },
      { offset: .72, transform: resting.transform, opacity: 0 },
      { offset: 1, ...resting },
    ]);
    play(root.querySelector('.identity'), [
      { opacity: 1, transform: 'none', filter: 'none' },
      { offset: .32, opacity: 0, transform: 'translateX(-24px) scale(.92)', filter: lite ? 'none' : 'blur(5px)' },
      { opacity: 0 },
    ]);
    play(root.querySelector('.instruments'), [{ opacity: 1 }, { offset: .16, opacity: 0 }, { opacity: 0 }]);
    play(root.querySelector('.orbit'), [{ opacity: 1 }, { offset: .13, opacity: 1 }, { offset: .29, opacity: 0 }, { opacity: 0 }]);
    nodes.forEach((button, i) => {
      const delay = entering ? 0 : (nodes.length - i) * .022;
      const hot = button === selected;
      play(button, [
        { offset: 0, opacity: 1, transform: 'none' },
        { offset: delay, opacity: 1, transform: 'none' },
        { offset: delay + .09, opacity: hot ? 1 : .45, transform: 'scale(.94)',
          boxShadow: hot ? '0 0 32px #70efff99, inset 0 0 22px #67faff66' : 'none' },
        { offset: delay + .21, opacity: 0, transform: 'scale(.83)' },
        { opacity: 0 },
      ]);
    });

    if (entering) {
      play(root.querySelector('.reader'), [
        { opacity: 0, pointerEvents: 'none' },
        { offset: .57, opacity: 0, pointerEvents: 'none' },
        { offset: .74, opacity: 1, pointerEvents: 'auto' },
        { opacity: 1 },
      ]);
      const reveal = (element: Element | null, offset: number) => play(element, [
        { opacity: 0, transform: 'translateY(15px) scale(.98)' },
        { offset, opacity: 0, transform: 'translateY(15px) scale(.98)', easing: 'cubic-bezier(.22,1,.36,1)' },
        { opacity: 1, transform: 'none' },
      ]);
      reveal(root.querySelector('.reader-layout'), .64);
      reveal(root.querySelector('.reader aside'), .69);
      reveal(root.querySelector('.reader footer'), .72);
      root.querySelectorAll('.chapters > section:not([hidden]) .chapter-title ~ *')
        .forEach((el, i) => reveal(el, .72 + Math.min(i, 3) * .035));
    }

    root.dispatchEvent(new CustomEvent('planet-warp', { detail: { entering, duration }, bubbles: true }));
    const stopField = warpField(root, center, node, entering, duration, lite);
    const stop = () => {
      reduced.removeEventListener('change', stop);
      window.removeEventListener('resize', stop);
      document.removeEventListener('visibilitychange', stop);
      animations.forEach(animation => animation.cancel());
      animations.length = 0;
      stopField();
      root.dispatchEvent(new Event('planet-warp-stop', { bubbles: true }));
    };
    animations[0].onfinish = stop;
    reduced.addEventListener('change', stop);
    window.addEventListener('resize', stop);
    document.addEventListener('visibilitychange', stop);
    return () => {
      interrupted.current = animations[0]?.playState === 'running';
      if (animations.length) stop();
    };
  }, [active, origin]);

  return scene;
}
