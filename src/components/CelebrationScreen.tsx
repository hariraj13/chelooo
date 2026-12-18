import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import Ambient from './Ambient';
import { BoyFox, GirlFox } from './FoxCharacter';
import { site } from '../config/site';

/** Full-screen celebration after she says yes. */
export default function CelebrationScreen({ onReplay }: { onReplay: () => void }) {
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;
    playCelebrationChime();

    // heart-shaped confetti barrage
    const heart = confetti.shapeFromText({ text: '❤', scalar: 2 });
    const star = confetti.shapeFromText({ text: '✨', scalar: 1.6 });

    const burstOnce = () =>
      confetti({
        particleCount: 90,
        spread: 100,
        startVelocity: 42,
        origin: { y: 0.7 },
        shapes: [heart, star],
        colors: ['#F48FB1', '#EC6D9B', '#FFC1D6', '#E9DDFB', '#FFD700'],
        scalar: 1.8,
        zIndex: 90,
      });

    burstOnce();
    const t1 = setTimeout(burstOnce, 500);
    const t2 = setTimeout(burstOnce, 1100);

    const fireworks = setInterval(() => {
      confetti({
        particleCount: 55,
        spread: 360,
        startVelocity: 30,
        decay: 0.92,
        origin: { x: 0.2 + Math.random() * 0.6, y: 0.25 + Math.random() * 0.3 },
        shapes: [heart, star],
        colors: ['#F48FB1', '#EC6D9B', '#FFC1D6', '#E9DDFB'],
        scalar: 1.6,
        zIndex: 90,
      });
    }, 1400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearInterval(fireworks);
    };
  }, []);

  return (
    <section
      id="yes-moment"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-24 text-center"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-blush-100 via-[#FFE1EE] to-lavender-200" />
      <Ambient hearts={20} petals={14} stars={24} />

      <div className="relative z-10 max-w-2xl flex flex-col items-center">
        {/* hugging foxes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, type: 'spring', bounce: 0.4 }}
          className="relative"
        >
          <div className="flex items-end justify-center">
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
              <BoyFox mood="love" size={185} className="rotate-3" />
            </motion.div>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: 0.3 }}>
              <GirlFox mood="blush" size={185} className="-ml-14 rotate-[-3deg] scale-95" />
            </motion.div>
          </div>
          {/* hug hearts */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute text-2xl"
              style={{ left: `${38 + i * 12}%`, top: `${18 + (i % 2) * 10}%` }}
              animate={{ y: [0, -40], opacity: [0, 1, 0], scale: [0.6, 1.2, 0.8] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.7 }}
            >
              💗
            </motion.div>
          ))}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="heading-display text-4xl sm:text-5xl md:text-6xl mt-8"
        >
          YAYYYYYYYYY!!! <span aria-hidden>❤️</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="font-display text-xl sm:text-2xl text-ink mt-5"
        >
          YOU JUST MADE MY LITTLE WORLD COMPLETE!
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="font-script text-3xl sm:text-4xl text-rose-500 mt-5"
        >
          I LOVE YOU SO MUCH, {site.herName.toUpperCase()}! <span aria-hidden>🦊💗</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="font-body text-sm sm:text-base text-ink/75 mt-7 max-w-lg leading-relaxed"
        >
          Two little foxes, one beautiful story. And I want our story to continue forever.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.7 }}
          onClick={onReplay}
          className="btn-love mt-10 animate-pulseGlow"
        >
          <RotateCcw size={18} /> PLAY OUR LOVE STORY AGAIN <span aria-hidden>💗</span>
        </motion.button>
      </div>
    </section>
  );
}

/** Cute rising arpeggio chime — soft WebAudio, no asset needed. */
function playCelebrationChime() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.14;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.7);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.75);
    });
    setTimeout(() => ctx.close(), 2500);
  } catch {
    /* silent fallback */
  }
}
