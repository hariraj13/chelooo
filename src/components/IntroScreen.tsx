import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Ambient, { HeartBurst } from './Ambient';
import { BoyFox, GirlFox } from './FoxCharacter';
import { site, secrets } from '../config/site';

interface IntroScreenProps {
  onEnter: () => void;
}

/** Full-screen magical welcome with both foxes together. */
export default function IntroScreen({ onEnter }: IntroScreenProps) {
  const [jumping, setJumping] = useState(false);
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [showSecret, setShowSecret] = useState(false);

  const handleEnter = (e: React.MouseEvent) => {
    setJumping(true);
    setBursts((b) => [
      ...b,
      { id: Date.now(), x: e.clientX - 60, y: e.clientY - 80 },
    ]);
    setTimeout(() => onEnter(), 950);
  };

  const foxMood = jumping ? 'love' : 'happy';
  const foxClass = jumping ? '' : 'animate-bob';

  return (
    <motion.section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush-100 via-blush-200 to-lavender-200 px-4 text-center"
      exit={{ opacity: 0, y: -60 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
    >
      <Ambient hearts={12} petals={16} stars={20} />

      {/* hidden secret star */}
      <button
        aria-label="A tiny secret"
        onClick={() => setShowSecret((s) => !s)}
        className="absolute top-6 right-6 z-20 opacity-40 hover:opacity-90 transition-opacity"
      >
        <Sparkles size={22} className="text-rose-400" />
      </button>
      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-16 right-4 z-20 max-w-[240px] glass-card px-4 py-3 font-script text-xl text-ink"
          >
            {secrets.hiddenMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center max-w-2xl"
      >
        <p className="font-script text-2xl sm:text-3xl text-rose-500 mb-2">{site.tagline}</p>

        <div className="relative">
          <div className={`flex items-end ${foxClass}`}>
            <BoyFox mood={foxMood} size={190} />
            <GirlFox mood={foxMood} size={190} className="-ml-5" />
          </div>
          <motion.div
            className="absolute -top-2 left-1/2 -translate-x-1/2 text-3xl"
            animate={{ y: [0, -12, 0], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          >
            💗
          </motion.div>
        </div>

        <h1 className="heading-display text-4xl sm:text-5xl md:text-6xl mt-6">
          Heyyy, My Favourite Person! <span aria-hidden>💗</span>
        </h1>
        <p className="font-body text-base sm:text-lg text-ink/80 mt-5 max-w-xl leading-relaxed">
          I made a little magical world for someone who means everything to me.
        </p>
        <p className="font-script text-2xl sm:text-3xl text-rose-500 mt-3">Are you ready to explore our little story?</p>

        <motion.button
          onClick={handleEnter}
          className="btn-love mt-9 animate-pulseGlow"
          whileTap={{ scale: 0.95 }}
        >
          ENTER OUR LITTLE WORLD <span aria-hidden>❤️</span>
        </motion.button>
      </motion.div>

      {/* click bursts */}
      <AnimatePresence>
        {bursts.map((b) => (
          <HeartBurst key={b.id} x={b.x} y={b.y} count={12} />
        ))}
      </AnimatePresence>
    </motion.section>
  );
}
