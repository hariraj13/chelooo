import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface AmbientProps {
  hearts?: number;
  petals?: number;
  stars?: number;
  clouds?: boolean;
  className?: string;
}

const random = (min: number, max: number) => min + Math.random() * (max - min);

/** Heart / petal / star / cloud ambience layered behind scene content. */
export default function Ambient({
  hearts = 10,
  petals = 14,
  stars = 18,
  clouds = true,
  className = '',
}: AmbientProps) {
  const items = useMemo(() => {
    const heartItems = Array.from({ length: hearts }, (_, i) => ({
      kind: 'heart' as const,
      id: `h${i}`,
      left: random(2, 96),
      size: random(12, 26),
      delay: random(0, 14),
      duration: random(9, 17),
      drift: random(-40, 40),
      opacity: random(0.35, 0.8),
    }));
    const petalItems = Array.from({ length: petals }, (_, i) => ({
      kind: 'petal' as const,
      id: `p${i}`,
      left: random(0, 98),
      size: random(9, 18),
      delay: random(0, 16),
      duration: random(10, 20),
      drift: random(-70, 70),
      opacity: random(0.5, 0.95),
    }));
    const starItems = Array.from({ length: stars }, (_, i) => ({
      kind: 'star' as const,
      id: `s${i}`,
      left: random(1, 97),
      top: random(2, 90),
      size: random(3, 7),
      delay: random(0, 4),
      duration: random(2.5, 5.5),
      opacity: 1,
    }));
    return [...heartItems, ...petalItems, ...starItems];
  }, [hearts, petals, stars]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {clouds && (
        <>
          <div
            className="absolute top-[8%] w-52 h-20 rounded-full bg-white/50 blur-md animate-drift"
            style={{ animationDuration: '70s', animationDelay: '-20s' }}
          />
          <div
            className="absolute top-[22%] w-36 h-14 rounded-full bg-white/40 blur-md animate-drift"
            style={{ animationDuration: '90s', animationDelay: '-60s' }}
          />
        </>
      )}

      {items.map((item) => {
        if (item.kind === 'star') {
          const s = item as { id: string; left: number; top: number; size: number; delay: number; duration: number };
          return (
            <div
              key={s.id}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                boxShadow: '0 0 8px 2px rgba(255,255,255,0.85)',
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`,
              }}
            />
          );
        }
        const it = item as {
          id: string;
          kind: 'heart' | 'petal';
          left: number;
          size: number;
          delay: number;
          duration: number;
          drift: number;
          opacity: number;
        };
        return (
          <motion.div
            key={it.id}
            className="absolute -top-8"
            style={{ left: `${it.left}%`, opacity: it.opacity }}
            animate={{ y: ['0vh', '115vh'], x: [0, it.drift, 0], rotate: it.kind === 'petal' ? [0, 260] : [0, 30, 0] }}
            transition={{ duration: it.duration, delay: it.delay, repeat: Infinity, ease: 'linear' }}
          >
            {it.kind === 'heart' ? (
              <HeartShape size={it.size} color={it.opacity > 0.6 ? '#F48FB1' : '#FFC1D6'} />
            ) : (
              <PetalShape size={it.size} />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

export function HeartShape({ size = 16, color = '#F48FB1' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3.1A4.6 4.6 0 0 1 20 10c0 5.8-8 11-8 11z" />
    </svg>
  );
}

function PetalShape({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path
        d="M12 2 C18 6 20 13 12 22 C4 13 6 6 12 2 Z"
        fill="#FFC1D6"
        opacity="0.9"
        transform="rotate(20 12 12)"
      />
    </svg>
  );
}

/** Small burst of hearts used on clicks and happy moments. */
export function HeartBurst({ x, y, count = 8 }: { x: number; y: number; count?: number }) {
  const bursts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        dx: random(-70, 70),
        dy: random(-110, -40),
        size: random(10, 22),
        delay: random(0, 0.25),
        color: ['#F48FB1', '#EC6D9B', '#FFC1D6', '#E9DDFB'][i % 4],
      })),
    [count],
  );
  return (
    <div className="pointer-events-none fixed z-[90]" style={{ left: x, top: y }}>
      {bursts.map((b) => (
        <motion.div
          key={b.id}
          className="absolute"
          initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
          animate={{ opacity: 0, x: b.dx, y: b.dy, scale: 1.3 }}
          transition={{ duration: 1.4, delay: b.delay, ease: 'easeOut' }}
        >
          <HeartShape size={b.size} color={b.color} />
        </motion.div>
      ))}
    </div>
  );
}
