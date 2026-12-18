import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Heart, ArrowRight } from 'lucide-react';
import Ambient from './Ambient';
import { HeartShape } from './Ambient';
import { loveLetter } from '../config/site';

interface LoveLetterProps {
  onContinue: () => void;
}

type Stage = 'sealed' | 'opening' | 'letter';

/** Envelope with heart seal that opens into a typewritten love letter. */
export default function LoveLetter({ onContinue }: LoveLetterProps) {
  const [stage, setStage] = useState<Stage>('sealed');
  const [typed, setTyped] = useState(0);
  const letterRef = useRef<HTMLDivElement>(null);

  const fullText = [
    loveLetter.greeting,
    '',
    ...loveLetter.paragraphs,
    '',
    loveLetter.signature,
    loveLetter.signatureName,
  ].join('\n');

  useEffect(() => {
    if (stage !== 'letter' || typed >= fullText.length) return;
    const timeout = setTimeout(() => {
      setTyped((t) => Math.min(t + 2, fullText.length));
    }, 28);
    return () => clearTimeout(timeout);
  }, [stage, typed, fullText]);

  const openLetter = () => {
    setStage('opening');
    playOpenChime();
    setTimeout(() => setStage('letter'), 1400);
  };

  const doneTyping = typed >= fullText.length;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-20">
      <Ambient hearts={10} petals={12} stars={16} />

      <AnimatePresence mode="wait">
        {stage !== 'letter' && (
          <motion.div
            key="envelope"
            className="relative z-10 flex flex-col items-center text-center"
            exit={{ opacity: 0, y: -40, scale: 0.9 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-display text-2xl sm:text-3xl text-ink mb-10 max-w-md">
              Someone has a little message for you...
            </p>

            {/* Envelope */}
            <motion.div
              className="relative cursor-pointer"
              onClick={openLetter}
              whileHover={{ scale: 1.05, rotate: -2 }}
              animate={stage === 'opening' ? { scale: [1, 1.08, 1.02] } : { y: [0, -8, 0] }}
              transition={stage === 'opening' ? { duration: 0.6 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="relative w-[300px] h-[200px] sm:w-[360px] sm:h-[240px]">
                {/* body */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blush-200 to-blush-300 shadow-card" />
                {/* flap */}
                <motion.div
                  className="absolute inset-x-0 top-0 h-1/2 origin-top rounded-t-2xl bg-gradient-to-b from-blush-300 to-blush-400"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                  animate={stage === 'opening' ? { rotateX: 180 } : { rotateX: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                  transform-template="rotateX(0deg)"
                />
                {/* letter peeking while opening */}
                <AnimatePresence>
                  {stage === 'opening' && (
                    <motion.div
                      className="absolute left-1/2 -translate-x-1/2 top-4 w-[82%] h-[85%] rounded-lg bg-cream shadow-soft"
                      initial={{ y: 40, opacity: 0 }}
                      animate={{ y: -110, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
                    />
                  )}
                </AnimatePresence>
                {/* heart seal */}
                <motion.div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  animate={stage === 'opening' ? { scale: 0, opacity: 0, rotate: 30 } : { scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-glow">
                    <HeartShape size={34} color="#EC6D9B" />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <button onClick={openLetter} className="btn-love mt-10">
              <MailOpen size={18} /> OPEN MY LETTER <span aria-hidden>💌</span>
            </button>
          </motion.div>
        )}

        {stage === 'letter' && (
          <motion.div
            key="letter"
            ref={letterRef}
            className="relative z-10 w-full max-w-2xl"
            initial={{ opacity: 0, y: 80, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <div className="glass-card relative p-8 sm:p-12 shadow-card">
              {/* washi tape */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-lavender-200/90 rotate-[-3deg] rounded-sm shadow-sm" />

              <div className="flex justify-center mb-4">
                <Heart size={26} className="text-rose-400 fill-rose-300" />
              </div>

              <p
                className="whitespace-pre-wrap font-script text-[1.45rem] sm:text-3xl leading-relaxed text-ink min-h-[340px] sm:min-h-[380px]"
                aria-label={fullText.slice(0, typed)}
              >
                {fullText.slice(0, typed)}
                {!doneTyping && <span className="type-caret" />}
              </p>

              {doneTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex flex-col items-center gap-5"
                >
                  <p className="font-script text-2xl text-rose-500">— from someone who loves you lots</p>
                  <button onClick={onContinue} className="btn-love">
                    CONTINUE OUR STORY <ArrowRight size={18} />
                  </button>
                </motion.div>
              )}
            </div>

            {/* floating hearts while reading */}
            <FloatingLetterHearts />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function FloatingLetterHearts() {
  const hearts = [
    { left: '6%', delay: '0s', size: 16 },
    { left: '88%', delay: '1.2s', size: 20 },
    { left: '16%', delay: '2.1s', size: 13 },
    { left: '78%', delay: '0.7s', size: 15 },
    { left: '48%', delay: '1.8s', size: 12 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden>
      {hearts.map((h, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: h.left, bottom: '10%' }}
          animate={{ y: [0, -130], opacity: [0, 1, 0] }}
          transition={{ duration: 4, delay: parseFloat(h.delay), repeat: Infinity, ease: 'easeOut' }}
        >
          <HeartShape size={h.size} color="#F48FB1" />
        </motion.div>
      ))}
    </div>
  );
}

/** Tiny paper "pop" sound via WebAudio — soft, no asset needed. */
function playOpenChime() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + i * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.09 + 0.5);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.09);
      osc.stop(ctx.currentTime + i * 0.09 + 0.55);
    });
    setTimeout(() => ctx.close(), 1500);
  } catch {
    /* audio not available — silent fallback */
  }
}
