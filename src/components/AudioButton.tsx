import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

interface AudioButtonProps {
  audioUrl: string;
}

export function AudioButton({ audioUrl }: AudioButtonProps) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const audio = new Audio(audioUrl);
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [audioUrl]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={playing ? 'Pause ambient audio' : 'Play ambient audio'}
      aria-pressed={playing}
      className={`relative flex h-9 w-9 items-center justify-center rounded-xl backdrop-blur-md transition-all active:scale-90 sm:h-10 sm:w-10 ${
        isDark
          ? 'bg-zinc-900/50 text-zinc-400 hover:text-zinc-100'
          : 'bg-zinc-100/60 text-zinc-500 hover:text-zinc-900'
      }`}
    >
      {/* Glowing sound waves */}
      <AnimatePresence>
        {playing && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.6, scale: 1 }}
                animate={{ opacity: 0, scale: 2.2 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: 'easeOut',
                }}
                className={`absolute rounded-full border ${
                  isDark ? 'border-zinc-400' : 'border-zinc-500'
                }`}
                style={{ width: '20px', height: '20px' }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={playing ? 'on' : 'off'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="relative z-10"
        >
          <Volume2
            size={15}
            strokeWidth={1.5}
            className={playing ? (isDark ? 'text-zinc-100' : 'text-zinc-900') : ''}
          />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
