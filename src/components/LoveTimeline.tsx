import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Ambient from './Ambient';
import { timeline } from '../config/site';

/** Scrapbook-style vertical love timeline with scroll reveals. */
export default function LoveTimeline() {
  return (
    <section className="relative min-h-screen py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-lavender-100 via-blush-50 to-blush-100" />
      <Ambient hearts={7} petals={10} stars={12} />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center">
          <p className="font-script text-3xl sm:text-4xl text-rose-500">our little journey</p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="heading-display text-3xl sm:text-4xl md:text-5xl mt-2"
          >
            Our Love Timeline
          </motion.h2>
        </div>

        <div className="relative mt-16">
          {/* pink connecting line */}
          <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-1 sm:-translate-x-1/2 rounded-full bg-gradient-to-b from-blush-300 via-rose-300 to-lavender-300 opacity-70" />

          <div className="space-y-14">
            {timeline.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  className={`relative flex items-start gap-6 sm:gap-0 ${
                    left ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* heart milestone marker */}
                  <div className="absolute left-5 sm:left-1/2 top-2 -translate-x-1/2 z-10">
                    <motion.div
                      className="w-11 h-11 rounded-full bg-white shadow-soft flex items-center justify-center border-2 border-rose-300"
                      whileHover={{ scale: 1.15 }}
                    >
                      <Heart size={20} className="text-rose-500 fill-rose-400" />
                    </motion.div>
                  </div>

                  {/* card */}
                  <div
                    className={`ml-14 sm:ml-0 sm:w-[calc(50%-3rem)] ${
                      left ? 'sm:mr-auto sm:pr-0' : 'sm:pl-0'
                    }`}
                  >
                    <div className="glass-card overflow-hidden shadow-card hover:shadow-glow transition-shadow duration-500">
                      <div className="relative h-44 sm:h-52 overflow-hidden">
                        <img
                          src={item.src}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-blush-200/60 to-transparent" />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/85 backdrop-blur font-body text-[11px] uppercase tracking-widest text-ink/70">
                          {item.date}
                        </span>
                      </div>
                      <div className="p-5 sm:p-6">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">{item.title}</h3>
                        <p className="font-body text-sm sm:text-base text-ink/75 leading-relaxed mt-2">{item.text}</p>
                      </div>
                    </div>
                  </div>

                  {/* spacer for the other side on desktop */}
                  <div className="hidden sm:block sm:w-[calc(50%-3rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
