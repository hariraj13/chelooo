import { useEffect, useRef, useState } from 'react';
import { HeartShape } from './Ambient';

/** Floating heart trail that follows the cursor on pointer-fine devices. */
export default function CursorTrail() {
  const [enabled, setEnabled] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; size: number; drift: number }[]>([]);
  const idRef = useRef(0);
  const lastRef = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastRef.current < 90) return;
      lastRef.current = now;
      const id = ++idRef.current;
      setHearts((h) =>
        [...h, { id, x: e.clientX, y: e.clientY, size: 10 + Math.random() * 8, drift: Math.random() * 30 - 15 }].slice(-14),
      );
      setTimeout(() => setHearts((h) => h.filter((x) => x.id !== id)), 1500);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[80]" aria-hidden="true">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute animate-floatUp"
          style={{ left: h.x - h.size / 2, top: h.y - h.size / 2, ['--drift' as string]: `${h.drift}px` }}
        >
          <div style={{ transform: `translateX(${h.drift}px)` }}>
            <HeartShape size={h.size} color={h.id % 2 ? '#F48FB1' : '#FFC1D6'} />
          </div>
        </div>
      ))}
    </div>
  );
}
