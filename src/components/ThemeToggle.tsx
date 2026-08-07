import { motion, AnimatePresence } from 'framer-motion';
import { Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative flex h-9 w-9 items-center justify-center rounded-xl backdrop-blur-md transition-all active:scale-90 sm:h-10 sm:w-10 ${
        isDark
          ? 'bg-zinc-900/50 text-zinc-400 hover:text-zinc-100'
          : 'bg-zinc-100/60 text-zinc-500 hover:text-zinc-900'
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.25 }}
          className="absolute"
        >
          <Sun size={15} strokeWidth={1.5} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
