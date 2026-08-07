import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { Blog } from '@/components/Blog';
import { BLOG_POSTS } from '@/lib/data';
import { Contact } from '@/components/Contact';

export function BlogPage() {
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
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Blogs</p>
            <h1 className={`mt-2 font-serif text-5xl tracking-tight sm:text-6xl ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>Writing &amp; Thoughts</h1>
          </motion.div>
        </div>
      </section>

      <Blog count={BLOG_POSTS.length} showHeader={false} />

      <div className="mx-auto max-w-ch-xl px-5 pb-10 sm:px-8">
        <div className="max-w-4xl">
          <a
            href="https://github.com/ahmedaw-official"
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-1.5 text-sm font-medium ${isDark ? 'text-zinc-400 hover:text-zinc-100' : 'text-zinc-500 hover:text-zinc-900'}`}
          >
            More on GitHub
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <Contact />
    </>
  );
}
