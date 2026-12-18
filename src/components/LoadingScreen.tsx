import { motion } from 'framer-motion';
import { BoyFox, GirlFox } from './FoxCharacter';

/** Loading screen — both foxes sleeping together under a tiny moon. */
export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-blush-100 via-blush-200 to-lavender-200"
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="text-5xl mb-6"
      >
        🌙
      </motion.div>

      <div className="flex items-end opacity-90">
        <BoyFox mood="sleepy" size={150} />
        <GirlFox mood="sleepy" size={150} className="-ml-6" />
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <p className="font-script text-3xl text-ink">Shh... our story is waking up</p>
        <div className="flex gap-2 mt-2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2.5 h-2.5 rounded-full bg-rose-400"
              animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.18 }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
