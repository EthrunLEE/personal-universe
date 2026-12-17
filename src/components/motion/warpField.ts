type Point = { x: number; y: number };

/** Short-lived foreground pass. All positions are in viewport CSS pixels. */
export function warpField(
  scene: HTMLElement, center: Point, node: Point | null, entering: boolean,
  duration: number, lite: boolean,
) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const w = scene.clientWidth;
  const h = scene.clientHeight;
  const ratio = Math.min(devicePixelRatio, lite ? 1 : 1.5);
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  canvas.className = 'warp-field';
  canvas.setAttribute('aria-hidden', 'true');
  scene.append(canvas);
  ctx.scale(ratio, ratio);

  const radius = Math.hypot(w, h) / 2;
  const stars = Array.from({ length: lite ? 48 : w < 820 ? 96 : 210 }, (_, i) => {
    const angle = i * 2.4 + Math.random() * 0.15;
    return {
      x: Math.cos(angle), y: Math.sin(angle),
      depth: Math.random(), brightness: Math.random() * .65 + .25,
    };
  });

  const start = performance.now();
  let frame = 0;
  function stop() {
    cancelAnimationFrame(frame);
    canvas.remove();
    canvas.width = 0;
  }
  const draw = (now: number) => {
    const elapsed = Math.max(0, (now - start) / duration);
    if (elapsed >= 1) return stop();
    const t = entering ? elapsed : 1 - elapsed;
    ctx.clearRect(0, 0, w, h);

    // A filament travels from the selected node to the near side of the globe.
    if (node && t < .24) {
      const p = t / .24;
      const x = node.x + (center.x - node.x) * p * p;
      const y = node.y + (center.y - node.y) * p * p;
      const trail = ctx.createLinearGradient(node.x, node.y, x, y);
      trail.addColorStop(0, 'transparent');
      trail.addColorStop(1, '#c8ffff');
      ctx.globalAlpha = Math.sin(p * Math.PI);
      ctx.strokeStyle = trail;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(node.x, node.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      const flare = ctx.createRadialGradient(x, y, 0, x, y, 44);
      flare.addColorStop(0, '#edffff');
      flare.addColorStop(.14, '#71ecffc9');
      flare.addColorStop(1, '#36bfff00');
      ctx.fillStyle = flare;
      ctx.fillRect(x - 44, y - 44, 88, 88);
    }

    if (t > .24) {
      const p = (t - .24) / .76;
      const speed = Math.sin(p * Math.PI) ** 4;
      const alpha = Math.sin(p * Math.PI);
      const drift = (1 - p) ** 3;
      ctx.save();
      ctx.translate(w / 2 + (center.x - w / 2) * drift, h / 2 + (center.y - h / 2) * drift);
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * .85);
      glow.addColorStop(0, '#b9faff');
      glow.addColorStop(.14, '#4bdfff99');
      glow.addColorStop(.55, '#358fff35');
      glow.addColorStop(1, '#2960ff00');
      ctx.globalAlpha = speed * .65;
      ctx.fillStyle = glow;
      ctx.fillRect(-radius, -radius, 2 * radius, 2 * radius);
      ctx.strokeStyle = '#b0eeff';
      for (const star of stars) {
        // Fade at both ends of each ray so recycling is invisible.
        const z = (star.depth + p * p * (3 - 2 * p)) % 1;
        const head = radius * (.035 + z ** 2);
        const tail = head * (1 - speed * star.brightness * .48) - 1;
        ctx.globalAlpha = alpha * star.brightness * Math.sin(z * Math.PI);
        ctx.lineWidth = .45 + star.brightness * z;
        ctx.beginPath();
        ctx.moveTo(star.x * tail, star.y * tail);
        ctx.lineTo(star.x * head, star.y * head);
        ctx.stroke();
      }
      ctx.restore();
    }
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return stop;
}
