import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { AudioButton } from '@/components/AudioButton';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useTheme } from '@/hooks/useTheme';
import { AUDIO_URL } from '@/lib/data';

export function Hero() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="px-5 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-ch-xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-center gap-4 sm:gap-7"
        >
          <div className="shrink-0">
            <div className={`flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl shadow-xl sm:h-28 sm:w-28 ${isDark ? 'bg-zinc-900/50' : 'bg-zinc-100/60'}`}>
              {avatarFailed ? (
                <span className={`font-serif text-4xl sm:text-5xl ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>A</span>
              ) : (
                <img src="/assets/me.png" alt="Ahmed" className="h-full w-full object-cover" onError={() => setAvatarFailed(true)} />
              )}
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h1 className={`font-serif text-3xl leading-none tracking-tight sm:text-5xl ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>Ahmed</h1>
            <p className={`mt-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] sm:text-xs sm:tracking-[0.15em] ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Software Engineer</p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <AudioButton audioUrl={AUDIO_URL} />
            <ThemeToggle />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }} className="mt-8 max-w-3xl">
          <p className={`max-w-[22ch] font-serif text-3xl leading-[1.05] tracking-tight sm:max-w-2xl sm:text-5xl sm:leading-[1.02] ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>
            Shipping Production-Ready AI-powered Systems & Backend Infrastructure
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button onClick={scrollToContact} className={`rounded-xl px-6 py-3 text-sm font-medium transition-transform hover:scale-[1.02] active:scale-95 ${isDark ? 'bg-zinc-100 text-zinc-950' : 'bg-zinc-900 text-zinc-50'}`}>
              Get in touch
            </button>
            <button onClick={() => setIsCallModalOpen(true)} className={`rounded-xl px-6 py-3 text-sm font-medium transition-all hover:scale-[1.02] hover:bg-zinc-900/40 active:scale-95 ${isDark ? 'text-zinc-300' : 'text-zinc-600 hover:bg-zinc-100/60'}`}>
              Book a call
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isCallModalOpen && (
          <motion.div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCallModalOpen(false)}>
            <motion.div role="dialog" aria-modal="true" aria-labelledby="calendly-title" className={`relative w-full max-w-md rounded-2xl p-6 shadow-2xl ${isDark ? 'bg-zinc-900 text-zinc-100' : 'bg-white text-zinc-900'}`} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} onClick={(event) => event.stopPropagation()}>
              <button aria-label="Close confirmation" onClick={() => setIsCallModalOpen(false)} className="absolute right-4 top-4 rounded-xl p-2 text-zinc-500 transition-colors hover:text-current"><X size={17} /></button>
              <h2 id="calendly-title" className="pr-8 font-serif text-3xl">Book a call</h2>
              <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>You are about to be redirected to Calendly to book a call. Do you wish to proceed?</p>
              <div className="mt-6 flex justify-end gap-3">
                <button onClick={() => setIsCallModalOpen(false)} className={`rounded-xl px-4 py-2.5 text-sm font-medium ${isDark ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-700'}`}>Cancel</button>
                <a href="https://calendly.com/ahmedawa-dev/30min-1" target="_blank" rel="noopener noreferrer" onClick={() => setIsCallModalOpen(false)} className={`rounded-xl px-4 py-2.5 text-sm font-medium ${isDark ? 'bg-zinc-100 text-zinc-950' : 'bg-zinc-900 text-zinc-50'}`}>Confirm</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
