import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Ambient from './Ambient';
import { BoyFox, GirlFox } from './FoxCharacter';
import { loveMessage } from '../config/site';

/** Dreamy sunset scene where the boy fox holds the girl fox's paw. */
export default function LoveMessage({ onNext }: { onNext: () => void }) {
  return (
    <section className="relative min-h-screen py-24 px-4 flex flex-col items-center justify-center overflow-hidden">
      {/* sunset-pink sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFD9E8] via-[#FFE7F0] to-[#F6C6DE]" />
      {/* soft sun glow */}
      <div
        className="absolute left-1/2 top-[26%] -translate-x-1/2 w-72 h-72 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(255,214,229,0.4) 55%, transparent 75%)' }}
      />
      <Ambient hearts={12} petals={16} stars={22} clouds={false} />

      <div className="relative z-10 max-w-2xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 font-script text-3xl sm:text-4xl text-rose-600"
        >
          <Sparkles size={22} className="text-rose-400" /> {loveMessage.hook}
        </motion.p>

        <div className="mt-8 space-y-5">
          {loveMessage.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.25 }}
              className={`leading-relaxed ${
                i % 2 === 1
                  ? 'font-script text-2xl sm:text-3xl text-ink'
                  : 'font-body text-base sm:text-lg text-ink/80'
              }`}
            >
              {p}
            </motion.p>
          ))}
        </div>

        {/* foxes sitting together, paw in paw */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-12 relative inline-block"
        >
          <div className="flex items-end justify-center animate-bob">
            <BoyFox mood="blush" size={165} />
            {/* tiny paw-holding hearts */}
            <div className="relative -mx-6 -mb-1 z-10">
              <motion.div
                animate={{ y: [0, -8, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="text-xl"
              >
                💗
              </motion.div>
            </div>
            <GirlFox mood="blush" size={165} className="-scale-x-100" />
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 0.8 }}
          onClick={onNext}
          className="btn-love mt-12 animate-pulseGlow"
        >
          ONE LAST SURPRISE... <span aria-hidden>💗</span>
        </motion.button>
      </div>
    </section>
  );
}
