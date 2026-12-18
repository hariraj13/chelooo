import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Ambient from './Ambient';
import { HeartShape } from './Ambient';
import { BoyFox, GirlFox } from './FoxCharacter';
import { site } from '../config/site';

type Stage = 'walking' | 'stopped' | 'kneeling' | 'proposed';

const TIMINGS: { stage: Stage; at: number }[] = [
  { stage: 'stopped', at: 2400 },
  { stage: 'kneeling', at: 4200 },
  { stage: 'proposed', at: 5800 },
];

/** The most special moment — the proposal under the cherry blossom tree. */
export default function ProposalScreen({ onYes }: { onYes: () => void }) {
  const [stage, setStage] = useState<Stage>('walking');

  useEffect(() => {
    const timers = TIMINGS.map(({ stage: s, at }) => setTimeout(() => setStage(s), at));
    return () => timers.forEach(clearTimeout);
  }, []);

  const showQuestion = stage === 'proposed';

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-20">
      {/* dreamy pink-lavender sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-lavender-200 via-[#FFE1EE] to-blush-200" />
      {/* magical lighting */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 18%, rgba(255,255,255,0.55) 0%, transparent 55%)' }}
      />
      <Ambient hearts={14} petals={24} stars={26} />

      {/* cherry blossom tree */}
      <CherryTree />

      <div className="relative z-10 w-full max-w-3xl flex flex-col items-center text-center mt-[42vh] sm:mt-0 sm:pt-[46vh]">
        {/* the scene */}
        <div className="relative h-[240px] w-full max-w-md -mt-[10vh] sm:mt-0">
          {/* girl fox */}
          <motion.div className="absolute bottom-2 left-[16%]">
            <motion.div
              animate={stage === 'walking' ? { y: [0, -6, 0] } : {}}
              transition={{ duration: 0.6, repeat: stage === 'walking' ? Infinity : 0 }}
            >
              <GirlFox
                mood={stage === 'proposed' ? 'surprised' : 'happy'}
                size={150}
                className={stage === 'proposed' ? 'drop-shadow-glow' : ''}
              />
            </motion.div>
            {stage === 'proposed' && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -top-3 -right-2 text-2xl"
              >
                😳
              </motion.div>
            )}
          </motion.div>

          {/* boy fox */}
          <motion.div className="absolute bottom-2 right-[16%]">
            <motion.div
              animate={
                stage === 'walking'
                  ? { y: [0, -6, 0] }
                  : stage === 'kneeling'
                    ? { y: [0, -14, 4], rotate: [0, -6, 0] }
                    : { y: 4 }
              }
              transition={{ duration: stage === 'kneeling' ? 1.1 : 0.6, repeat: stage === 'walking' ? Infinity : 0 }}
              style={{ transformOrigin: 'bottom center' }}
            >
              <BoyFox mood={stage === 'proposed' ? 'blush' : 'happy'} size={150} className={stage === 'proposed' ? 'scale-95' : ''} />
            </motion.div>
          </motion.div>

          {/* ring presentation */}
          {(stage === 'kneeling' || stage === 'proposed') && (
            <motion.div
              className="absolute bottom-6 right-[13%]"
              initial={{ opacity: 0, y: 10, scale: 0 }}
              animate={{ opacity: 1, y: -4, scale: 1 }}
              transition={{ delay: stage === 'proposed' ? 0 : 0.8, duration: 0.6, type: 'spring' }}
            >
              <div className="relative">
                <HeartShape size={26} color="#EC6D9B" />
                <motion.div
                  className="absolute inset-0 -m-2 rounded-full"
                  style={{ boxShadow: '0 0 18px 6px rgba(236,109,155,0.6)' }}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
              </div>
            </motion.div>
          )}

          {/* glowing heart above them */}
          {stage === 'proposed' && (
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2"
              initial={{ opacity: 0, y: 30, scale: 0.4 }}
              animate={{ opacity: 1, y: -6, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <motion.div animate={{ y: [-6, -14, -6] }} transition={{ duration: 2.4, repeat: Infinity }}>
                <Heart size={52} className="text-rose-500 fill-rose-400 drop-shadow-glow" />
              </motion.div>
            </motion.div>
          )}
        </div>

        {/* the question */}
        {showQuestion && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="mt-4 flex flex-col items-center"
          >
            <h2 className="heading-display text-3xl sm:text-5xl md:text-6xl drop-shadow-sm">
              {site.proposalTitle}
            </h2>
            <p className="font-body text-sm sm:text-lg text-ink/80 max-w-xl mt-5 leading-relaxed">
              {site.proposalText}
            </p>
            <p className="font-script text-2xl sm:text-3xl text-rose-500 mt-4">
              (There is no wrong answer... only happy ones 🥺)
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
              <button onClick={onYes} className="btn-love animate-pulseGlow">
                YESSS! <span aria-hidden>❤️</span>
              </button>
              <button onClick={onYes} className="btn-soft">
                OF COURSE, SILLY! <span aria-hidden>🥺</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/** SVG cherry blossom tree framing the scene. */
function CherryTree() {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 z-[5] pointer-events-none" aria-hidden>
      <svg width="640" height="420" viewBox="0 0 640 420" className="w-[130vw] max-w-none sm:w-[640px] -translate-x-1/2 sm:translate-x-0 left-1/2 relative">
        {/* trunk */}
        <path
          d="M320 420 C316 350 310 300 300 260 C295 240 285 225 275 215 M320 420 C324 340 330 295 342 258 C348 240 358 224 368 214"
          stroke="#9C6B7A"
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />
        {/* blossom canopy */}
        <g opacity="0.95">
          <circle cx="230" cy="150" r="82" fill="#F9B8CF" />
          <circle cx="330" cy="105" r="95" fill="#FBC6D9" />
          <circle cx="425" cy="150" r="80" fill="#F9B8CF" />
          <circle cx="285" cy="185" r="70" fill="#FFD3E2" />
          <circle cx="375" cy="185" r="68" fill="#FFD3E2" />
          <circle cx="325" cy="165" r="60" fill="#FFE4EF" />
        </g>
        {/* little blossoms */}
        {[
          [215, 120], [260, 90], [300, 130], [350, 85], [395, 120], [430, 165], [250, 165], [370, 160],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`} className="animate-twinkle" style={{ animationDelay: `${i * 0.4}s` }}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse key={deg} cx="0" cy="-4.5" rx="2.4" ry="4" fill="#fff" opacity="0.85" transform={`rotate(${deg})`} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
