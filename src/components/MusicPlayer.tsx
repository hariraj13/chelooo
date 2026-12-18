import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { site } from '../config/site';

// ---------------------------------------------------------------
// Music context — one audio element shared by the whole app so the
// track never restarts between sections.
// ---------------------------------------------------------------

interface MusicState {
  playing: boolean;
  muted: boolean;
  volume: number;
  start: () => void;
  toggle: () => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
}

const MusicContext = createContext<MusicState | null>(null);

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used inside MusicProvider');
  return ctx;
}

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.55);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const audio = new Audio(site.musicFile);
    audio.loop = true;
    audio.volume = 0.55;
    audio.preload = 'auto';
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setStarted(true);
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [playing]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !muted;
    setMuted(!muted);
  }, [muted]);

  const setVolume = useCallback((v: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = v;
    audio.muted = false;
    setMuted(false);
    setVolumeState(v);
    if (v > 0) setStarted(true);
  }, []);

  return (
    <MusicContext.Provider value={{ playing, muted, volume, start, toggle, toggleMute, setVolume }}>
      {children}
      {started && <MusicDock playing={playing} muted={muted} volume={volume} onToggle={toggle} onMute={toggleMute} onVolume={setVolume} />}
    </MusicContext.Provider>
  );
}

/** Compact floating music control, bottom-left. */
function MusicDock({
  playing,
  muted,
  volume,
  onToggle,
  onMute,
  onVolume,
}: {
  playing: boolean;
  muted: boolean;
  volume: number;
  onToggle: () => void;
  onMute: () => void;
  onVolume: (v: number) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 left-4 z-[85]"
    >
      <div className="glass-card flex items-center gap-1.5 p-2 pr-3 shadow-soft">
        <button
          onClick={onToggle}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="relative p-2 rounded-full bg-rose-400 text-white hover:bg-rose-500 transition-colors"
        >
          {playing ? <Pause size={17} /> : <Play size={17} />}
          {playing && (
            <motion.span
              className="absolute inset-0 rounded-full border-2 border-rose-300"
              animate={{ scale: [1, 1.35], opacity: [0.8, 0] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          )}
        </button>

        <button
          onClick={() => setExpanded((e) => !e)}
          aria-label="Music options"
          className="p-2 rounded-full text-ink/70 hover:text-ink hover:bg-white/60 transition-colors"
        >
          <Music2 size={17} />
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="overflow-hidden flex items-center gap-2"
            >
              <button onClick={onMute} aria-label={muted ? 'Unmute' : 'Mute'} className="p-1.5 text-ink/70 hover:text-ink">
                {muted || volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => onVolume(parseFloat(e.target.value))}
                aria-label="Volume"
                className="w-20 accent-rose-400"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
