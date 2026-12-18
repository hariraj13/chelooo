import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PartyPopper, RotateCcw } from 'lucide-react';
import Ambient, { HeartBurst } from './Ambient';
import { BoyFox, GirlFox } from './FoxCharacter';
import { quiz } from '../config/site';

interface QuizProps {
  onComplete: () => void;
}

const FINAL = 'YAY! You know our little world so well! ❤️';

export default function FoxQuiz({ onComplete }: QuizProps) {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<'boy' | 'girl' | null>(null);
  const [burst, setBurst] = useState<{ id: number; x: number; y: number } | null>(null);
  const done = step >= quiz.length;

  const pick = (who: 'boy' | 'girl', e: React.MouseEvent) => {
    setAnswer(who);
    setBurst({ id: Date.now(), x: e.clientX - 60, y: e.clientY - 80 });
    setTimeout(() => {
      setAnswer(null);
      setStep((s) => s + 1);
    }, 2400);
  };

  const current = quiz[step];

  return (
    <section className="relative min-h-screen py-24 px-4 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blush-100 via-cream to-lavender-100" />
      <Ambient hearts={10} petals={8} stars={14} />

      <div className="relative z-10 w-full max-w-xl text-center">
        <p className="font-script text-3xl sm:text-4xl text-rose-500">a tiny game for you</p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-display text-3xl sm:text-4xl mt-2"
        >
          Let&apos;s See How Well You Know Us! <span aria-hidden>🦊</span>
        </motion.h2>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.45 }}
              className="glass-card mt-10 p-7 sm:p-9 shadow-card"
            >
              <p className="font-body text-xs uppercase tracking-widest text-ink/50">
                Question {step + 1} of {quiz.length}
              </p>
              <h3 className="font-display text-xl sm:text-2xl text-ink mt-3 leading-snug">{current.q}</h3>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <button onClick={(e) => pick('boy', e)} className="group flex flex-col items-center gap-2 rounded-2xl border-2 border-blush-200 bg-white/70 p-4 transition-all hover:border-rose-400 hover:bg-white hover:-translate-y-1">
                  <BoyFox size={90} />
                  <span className="font-body text-sm font-medium text-ink">Me 🦊</span>
                </button>
                <button onClick={(e) => pick('girl', e)} className="group flex flex-col items-center gap-2 rounded-2xl border-2 border-blush-200 bg-white/70 p-4 transition-all hover:border-rose-400 hover:bg-white hover:-translate-y-1">
                  <GirlFox size={90} />
                  <span className="font-body text-sm font-medium text-ink">You 🦊</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="glass-card mt-10 p-8 shadow-card"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex justify-center"
              >
                <PartyPopper size={40} className="text-rose-500" />
              </motion.div>
              <h3 className="font-display text-2xl sm:text-3xl text-ink mt-4">{FINAL}</h3>
              <p className="font-script text-2xl text-rose-500 mt-3">You passed with flying hearts!</p>

              <div className="flex justify-center mt-6">
                <div className="flex items-end">
                  <BoyFox mood="love" size={110} />
                  <GirlFox mood="love" size={110} className="-ml-4" />
                </div>
              </div>

              <button onClick={() => { setStep(0); setAnswer(null); }} className="btn-soft mt-7">
                <RotateCcw size={16} /> Play again
              </button>
              <div>
                <button onClick={onComplete} className="btn-love mt-4">
                  Continue to the next chapter →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* reaction overlay */}
        <AnimatePresence>
          {answer && (
            <motion.div
              key={`${current?.id ?? 'x'}-${answer}`}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-x-4 bottom-8 z-[60] mx-auto max-w-md glass-card p-5 shadow-card"
            >
              <p className="font-script text-2xl text-ink leading-snug">
                {current?.reactions[answer!]}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {burst && <HeartBurst x={burst.x} y={burst.y} count={10} />}
      </div>
    </section>
  );
}
