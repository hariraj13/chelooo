import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Ambient from './Ambient';
import { BoyFox, GirlFox } from './FoxCharacter';

type Phase = 'walking' | 'stopping' | 'sparkle' | 'blushing' | 'heart' | 'settled';

const PHASE_TIMINGS: { phase: Phase; at: number }[] = [
  { phase: 'stopping', at: 2600 },
  { phase: 'sparkle', at: 3800 },
  { phase: 'blushing', at: 5000 },
  { phase: 'heart', at: 6200 },
  { phase: 'settled', at: 7600 },
];

/** Cinematic first-meeting scene with a timed animation sequence. */
export default function FirstMeeting() {
  const [phase, setPhase] = useState<Phase>('walking');

  useEffect(() => {
    const timers = PHASE_TIMINGS.map(({ phase: p, at }) => setTimeout(() => setPhase(p), at));
    return () => timers.forEach(clearTimeout);
  }, []);

  const boyX = phase === 'walking' ? '18%' : '33%';
  const girlX = phase === 'walking' ? '82%' : '67%';
  const mood = phase === 'blushing' || phase === 'heart' || phase === 'settled' ? 'blush' : 'happy';

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-end overflow-hidden pb-16">
      {/* dreamy garden backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-lavender-100 via-blush-100 to-blush-200" />
      <Ambient hearts={8} petals={20} stars={14} />

      {/* flower field silhouettes */}
      <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-rose-300/60 to-transparent" />
      <div className="absolute bottom-6 left-[8%] text-4xl opacity-80 animate-sway" aria-hidden>🌷</div>
      <div className="absolute bottom-10 left-[22%] text-3xl opacity-70 animate-sway" style={{ animationDelay: '-1.5s' }} aria-hidden>🌸</div>
      <div className="absolute bottom-8 right-[14%] text-4xl opacity-80 animate-sway" style={{ animationDelay: '-2.6s' }} aria-hidden>🌷</div>
      <div className="absolute bottom-12 right-[28%] text-3xl opacity-70 animate-sway" style={{ animationDelay: '-0.8s' }} aria-hidden>🌼</div>

      {/* story text */}
      <div className="absolute top-14 inset-x-0 z-10 flex flex-col items-center text-center px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="heading-display text-3xl sm:text-4xl md:text-5xl"
        >
          Every beautiful story has a beginning...
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-body text-ink/75 text-sm sm:text-lg mt-4 max-w-xl leading-relaxed"
        >
          Little did I know that one person would become such a beautiful part of my life.
        </motion.p>
      </div>

      {/* the meeting */}
      <div className="relative z-10 w-full max-w-4xl h-[300px] sm:h-[340px] mt-8">
        {/* boy walks in from left */}
        <motion.div
          className="absolute bottom-4"
          animate={{ left: boyX }}
          transition={{ duration: 2.2, ease: phase === 'walking' ? 'linear' : 'easeOut' }}
        >
          <motion.div
            animate={phase === 'walking' ? { y: [0, -6, 0], rotate: [0, -2, 0] } : { y: 0, rotate: 0 }}
            transition={{ duration: 0.6, repeat: phase === 'walking' ? Infinity : 0 }}
          >
            <BoyFox mood={mood} size={160} className="drop-shadow-xl" />
          </motion.div>
        </motion.div>

        {/* girl walks in from right */}
        <motion.div
          className="absolute bottom-4"
          animate={{ left: girlX }}
          transition={{ duration: 2.2, ease: phase === 'walking' ? 'linear' : 'easeOut' }}
        >
          <motion.div
            animate={phase === 'walking' ? { y: [0, -6, 0], rotate: [0, 2, 0] } : { y: 0, rotate: 0 }}
            transition={{ duration: 0.6, repeat: phase === 'walking' ? Infinity : 0 }}
          >
            <GirlFox mood={mood} size={160} className="drop-shadow-xl -scale-x-100" />
          </motion.div>
        </motion.div>

        {/* eyes sparkle */}
        {phase === 'sparkle' && (
          <motion.div
            className="absolute bottom-[52%] left-1/2 -translate-x-1/2 text-2xl"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.6, 0] }}
            transition={{ duration: 1, repeat: 2 }}
          >
            ✨
          </motion.div>
        )}

        {/* heart appears between them */}
        {phase === 'heart' && (
          <motion.div
            className="absolute bottom-[58%] left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: [0, 1.4, 1], y: [-10, -30, -26] }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <Heart size={42} className="text-rose-500 fill-rose-400 drop-shadow-glow" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
