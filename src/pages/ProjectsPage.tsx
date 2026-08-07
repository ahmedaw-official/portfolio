import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { Projects } from '@/components/Projects';
import { Contact } from '@/components/Contact';

export function ProjectsPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <>
      <section className="px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto max-w-ch-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">All Projects</p>
            <h1 className={`mt-2 font-serif text-5xl tracking-tight sm:text-6xl ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>Projects</h1>
            <p className={`mt-4 max-w-2xl text-base font-light leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              A collection of systems I've architected, engineered and shipped.
            </p>
          </motion.div>
        </div>
      </section>

      <Projects count={6} showHeader={false} />

      <div className="mx-auto max-w-ch-xl px-5 pb-10 sm:px-8">
        <div className="max-w-4xl">
          <a
            href="https://github.com/ahmedaw-official?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex w-full items-center justify-center gap-2 rounded-xl py-4 text-sm font-medium backdrop-blur-md transition-all hover:scale-[1.01] active:scale-95 ${
              isDark
                ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                : 'bg-zinc-900 text-zinc-50 hover:bg-zinc-800'
            }`}
          >
            <Github size={16} strokeWidth={2} className="transition-transform group-hover:rotate-12" />
            Explore on GitHub
          </a>
        </div>
      </div>

      <Contact />
    </>
  );
}
