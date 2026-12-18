import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { MusicProvider, useMusic } from './components/MusicPlayer';
import CursorTrail from './components/CursorTrail';
import LoadingScreen from './components/LoadingScreen';
import IntroScreen from './components/IntroScreen';
import LoveLetter from './components/LoveLetter';
import FirstMeeting from './components/FirstMeeting';
import PhotoGallery from './components/PhotoGallery';
import LoveTimeline from './components/LoveTimeline';
import FoxQuiz from './components/FoxQuiz';
import LoveMessage from './components/LoveMessage';
import ProposalScreen from './components/ProposalScreen';
import CelebrationScreen from './components/CelebrationScreen';
import { secrets } from './config/site';

type Chapter =
  | 'loading'
  | 'intro'
  | 'letter'
  | 'meeting'
  | 'gallery'
  | 'timeline'
  | 'quiz'
  | 'message'
  | 'proposal'
  | 'celebration';

const ORDER: Chapter[] = ['intro', 'letter', 'meeting', 'gallery', 'timeline', 'quiz', 'message', 'proposal', 'celebration'];

function Story() {
  const [chapter, setChapter] = useState<Chapter>('loading');
  const { start } = useMusic();
  const [whisper, setWhisper] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);

  // loading -> intro
  useEffect(() => {
    if (chapter !== 'loading') return;
    const t = setTimeout(() => setChapter('intro'), 2600);
    return () => clearTimeout(t);
  }, [chapter]);

  // back-to-top visibility + random romantic whispers while scrolling
  useEffect(() => {
    if (chapter === 'loading' || chapter === 'intro') return;
    const onScroll = () => {
      setShowTop(window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const whisperTimer = setInterval(() => {
      if (Math.random() < 0.4) {
        setWhisper(secrets.randomWhispers[Math.floor(Math.random() * secrets.randomWhispers.length)]);
        setTimeout(() => setWhisper(null), 5200);
      }
    }, 26000);

    return () => {
      window.removeEventListener('scroll', onScroll);
      clearInterval(whisperTimer);
    };
  }, [chapter]);

  // scroll to top between full-screen chapters
  useEffect(() => {
    if (['loading', 'intro', 'letter', 'proposal', 'celebration'].includes(chapter)) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [chapter]);

  const next = () => {
    const idx = ORDER.indexOf(chapter);
    if (idx >= 0 && idx < ORDER.length - 1) {
      setChapter(ORDER[idx + 1]);
    }
  };

  const restart = () => setChapter('intro');

  // Fox click -> tiny hearts (works on screens that show the foxes inline)
  const handleClickHeart = (e: React.MouseEvent) => {
    const span = document.createElement('span');
    span.textContent = '💗';
    span.style.cssText = `position:fixed;left:${e.clientX - 10}px;top:${e.clientY - 14}px;font-size:20px;pointer-events:none;z-index:95;animation:floatUp 1.6s ease-out forwards;transition:transform 1.6s ease-out,opacity 1.6s ease-out;opacity:1;`;
    document.body.appendChild(span);
    requestAnimationFrame(() => {
      span.style.transform = 'translateY(-110px) scale(1.4)';
      span.style.opacity = '0';
    });
    setTimeout(() => span.remove(), 1700);
  };

  return (
    <div onClick={handleClickHeart} className="relative">
      <AnimatePresence mode="wait">
        {chapter === 'loading' && <LoadingScreen key="loading" />}
        {chapter === 'intro' && (
          <IntroScreen
            key="intro"
            onEnter={() => {
              start();
              next();
            }}
          />
        )}
        {chapter === 'letter' && <LoveLetter key="letter" onContinue={next} />}
        {chapter === 'meeting' && <FirstMeeting key="meeting" />}
        {chapter === 'gallery' && <PhotoGallery key="gallery" />}
        {chapter === 'timeline' && <LoveTimeline key="timeline" />}
        {chapter === 'quiz' && <FoxQuiz key="quiz" onComplete={next} />}
        {chapter === 'message' && <LoveMessage key="message" onNext={next} />}
        {chapter === 'proposal' && <ProposalScreen key="proposal" onYes={next} />}
        {chapter === 'celebration' && <CelebrationScreen key="celebration" onReplay={restart} />}
      </AnimatePresence>

      {/* scroll cue for mid chapters */}
      {['meeting', 'gallery', 'timeline', 'quiz', 'message'].includes(chapter) && (
        <ScrollChapterNav chapter={chapter} onNext={next} />
      )}

      {/* random tiny romantic whisper */}
      <AnimatePresence>
        {whisper && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[70] glass-card px-5 py-3 font-script text-xl sm:text-2xl text-ink shadow-soft whitespace-nowrap"
          >
            {whisper}
          </motion.div>
        )}
      </AnimatePresence>

      {/* back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-4 right-4 z-[85] p-3 rounded-full bg-white/80 backdrop-blur shadow-soft text-rose-500 hover:bg-white transition-colors"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Gentle "keep scrolling" nudge for the flow chapters. */
function ScrollChapterNav({ chapter, onNext }: { chapter: Chapter; onNext: () => void }) {
  const label: Partial<Record<Chapter, string>> = {
    meeting: 'Continue to our memories',
    gallery: 'See our little journey',
    timeline: 'Play the little quiz',
    quiz: 'One more thing...',
    message: '',
  };
  const text = label[chapter];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 6000);
    return () => clearTimeout(t);
  }, [chapter]);

  if (!text) {
    // message chapter has its own button
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[70]"
        >
          <button onClick={onNext} className="btn-soft text-sm shadow-soft">
            {text} ↓
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MusicProvider>
      <CursorTrail />
      <Story />
    </MusicProvider>
  );
}
