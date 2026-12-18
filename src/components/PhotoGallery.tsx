import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import Ambient from './Ambient';
import { memories } from '../config/site';

/** Polaroid-style photo gallery with a fullscreen viewer. */
export default function PhotoGallery() {
  const [active, setActive] = useState<number | null>(null);

  const prev = () => setActive((a) => (a === null ? null : (a - 1 + memories.length) % memories.length));
  const next = () => setActive((a) => (a === null ? null : (a + 1) % memories.length));

  return (
    <section className="relative min-h-screen py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-blush-50 to-blush-100" />
      <Ambient hearts={8} petals={10} stars={10} />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-script text-3xl sm:text-4xl text-rose-500"
        >
          little pieces of us
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="heading-display text-3xl sm:text-4xl md:text-5xl mt-2"
        >
          Our Beautiful Memories
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14 justify-items-center">
          {memories.map((m, i) => {
            const tilt = i % 2 === 0 ? -3 : 3;
            return (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 40, rotate: tilt * 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.15 }}
                className="polaroid relative cursor-pointer bg-white p-3 pb-4 rounded-lg shadow-card"
                style={{ rotate: tilt }}
                onClick={() => setActive(i)}
                whileHover={{ scale: 1.04 }}
              >
                {/* heart sticker */}
                <Heart
                  size={22}
                  className="absolute -top-2.5 -right-2.5 text-rose-400 fill-rose-300 rotate-12 drop-shadow"
                  aria-hidden
                />
                <div className="w-56 sm:w-60 aspect-[4/5] overflow-hidden rounded-md bg-blush-100">
                  <img
                    src={m.src}
                    alt={m.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <figcaption className="pt-3">
                  <p className="font-script text-2xl text-ink leading-tight">{m.caption}</p>
                  <p className="font-body text-[11px] uppercase tracking-widest text-ink/50 mt-1">{m.date}</p>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* fullscreen viewer */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#3c1f2e]/90 backdrop-blur-md p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button
              className="absolute top-5 right-5 text-white/80 hover:text-white p-2 rounded-full bg-white/10"
              onClick={() => setActive(null)}
              aria-label="Close viewer"
            >
              <X size={26} />
            </button>
            <button
              className="absolute left-3 sm:left-8 text-white/80 hover:text-white p-3 rounded-full bg-white/10"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={30} />
            </button>
            <button
              className="absolute right-3 sm:right-8 text-white/80 hover:text-white p-3 rounded-full bg-white/10"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next photo"
            >
              <ChevronRight size={30} />
            </button>

            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="bg-white p-4 pb-6 rounded-xl shadow-2xl max-w-[88vw] max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={memories[active].src}
                alt={memories[active].caption}
                className="max-h-[62vh] w-auto max-w-full object-contain rounded-lg"
              />
              <p className="font-script text-3xl text-ink text-center mt-4">{memories[active].caption}</p>
              <p className="font-body text-xs uppercase tracking-widest text-ink/50 text-center mt-1">
                {memories[active].date} · {active + 1} of {memories.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

