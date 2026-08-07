import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { BLOG_POSTS, type BlogPost } from '@/lib/data';

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
    >
      <Link
        to={`/blog/${post.slug}`}
        className="group flex items-center justify-between gap-4 border-b border-zinc-800/20 py-6 transition-opacity sm:gap-6"
      >
        <div className="flex-1">
          <h3 className={`font-serif text-xl tracking-tight transition-colors sm:text-2xl ${isDark ? 'text-zinc-200 group-hover:text-zinc-100' : 'text-zinc-800 group-hover:text-zinc-900'}`}>
            {post.title}
          </h3>
          <p className={`mt-1.5 max-w-2xl text-sm font-light leading-relaxed ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
            {post.excerpt}
          </p>
          <span className="mt-2.5 inline-block font-mono text-[11px] text-zinc-500">{post.readTime}</span>
        </div>
        <ArrowRight size={20} strokeWidth={1.5} className={`shrink-0 transition-all duration-300 ${isDark ? 'text-zinc-700 group-hover:translate-x-1 group-hover:text-zinc-100' : 'text-zinc-300 group-hover:translate-x-1 group-hover:text-zinc-900'}`} />
      </Link>
    </motion.div>
  );
}

interface BlogProps { count?: number; showHeader?: boolean; }

export function Blog({ count = 3, showHeader = true }: BlogProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const posts = BLOG_POSTS.slice(0, count);

  return (
    <section id="blogs" className="px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-ch-xl">
        {showHeader && (
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Recent Posts</p>
            <h2 className={`mt-2 font-serif text-4xl tracking-tight sm:text-5xl ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>Writing &amp; Thoughts</h2>
          </div>
        )}
        <div className={`${showHeader ? 'mt-6' : 'mt-0'} max-w-4xl`}>
          {posts.map((post, i) => <BlogCard key={post.slug} post={post} index={i} />)}
        </div>
      </div>
    </section>
  );
}
