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
    if (!enabled || !audio.current) return;
    const { context, volume } = audio.current;
    let sweep: OscillatorNode | undefined;
    const stop = () => {
      sweep?.stop();
      sweep = undefined;
    };
    const play = (event: Event) => {
      if (!(event instanceof CustomEvent) || document.hidden) return;
      stop();
      const { entering, duration } = event.detail;
      const start = context.currentTime;
      const length = duration / 1000;
      const envelope = context.createGain();
      envelope.gain.setValueAtTime(0, start);
      envelope.gain.linearRampToValueAtTime(.055, start + length * (entering ? .6 : .38));
      envelope.gain.exponentialRampToValueAtTime(.0001, start + length);
      sweep = context.createOscillator();
      sweep.frequency.setValueAtTime(entering ? 55 : 220, start);
      sweep.frequency.exponentialRampToValueAtTime(entering ? 220 : 55, start + length);
      sweep.connect(envelope).connect(volume);
      sweep.start(start);
      sweep.stop(start + length);
    };
    document.addEventListener('planet-warp', play);
    document.addEventListener('planet-warp-stop', stop);
    return () => {
      document.removeEventListener('planet-warp', play);
      document.removeEventListener('planet-warp-stop', stop);
      stop();
    };
  }, [enabled]);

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
