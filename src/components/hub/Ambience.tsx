import { useEffect, useRef, useState } from 'react';

// A quiet, slowly shifting chord. Audio is only created after a user gesture.
function createAmbience() {
  const context = new AudioContext();
  const volume = context.createGain();
  volume.gain.value = 0;
  volume.connect(context.destination);
  for (const [index, hz] of [110, 164.81, 220.25, 277.18, 329.63, 493.88].entries()) {
    const tone = context.createOscillator();
    const gain = context.createGain();
    const wave = context.createOscillator();
    const depth = context.createGain();
    tone.frequency.value = hz;
    gain.gain.value = 0.045 / (index + 1);
    wave.frequency.value = 0.045 + index * 0.013;
    depth.gain.value = gain.gain.value * 0.9;
    wave.connect(depth).connect(gain.gain);
    tone.connect(gain).connect(volume);
    wave.start();
    tone.start();
  }
  return { context, volume };
}

export default function Ambience() {
  const audio = useRef<ReturnType<typeof createAmbience> | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!audio.current) return;
    const { context, volume } = audio.current;
    let timer: number;
    const update = () => {
      clearTimeout(timer);
      const play = enabled && !document.hidden;
      if (play) void context.resume().catch(() => setEnabled(false));
      volume.gain.setTargetAtTime(play ? 1 : 0, context.currentTime, play ? 0.55 : 0.08);
      if (!play) timer = window.setTimeout(() => void context.suspend(), 480);
    };
    update();
    document.addEventListener('visibilitychange', update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [enabled]);

  useEffect(() => () => { void audio.current?.context.close(); }, []);

  if (typeof AudioContext === 'undefined') return null;
  return (
    <button
      className="sound icon-button"
      aria-label="环境音"
      aria-pressed={enabled}
      title={enabled ? '关闭环境音' : '开启环境音'}
      onClick={() => {
        audio.current ??= createAmbience();
        setEnabled(!enabled);
      }}
    >
      {[6, 13, 20, 10, 16, 7].map((h, i) => (
        <i key={h} style={{ height: h, animationDelay: `${-i * 0.37}s` }} />
      ))}
    </button>
  );
}
