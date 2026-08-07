import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { BLOG_POSTS } from '@/lib/data';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="px-5 pt-16 pb-16 sm:px-8">
        <div className="mx-auto max-w-ch-xl">
          <h1 className={`font-serif text-4xl tracking-tight sm:text-5xl ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>Article not found</h1>
          <p className={`mt-4 text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>The post you're looking for doesn't exist or may have been moved.</p>
          <Link to="/blogs" className={`mt-8 inline-flex items-center gap-2 text-sm font-medium ${isDark ? 'text-zinc-300 hover:text-zinc-100' : 'text-zinc-700 hover:text-zinc-900'}`}>
            <ArrowLeft size={16} /> Back to Writings
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
      <div className="mx-auto max-w-ch-xl">
        <Link to="/blogs" className={`group inline-flex items-center gap-2 text-sm font-medium transition-colors ${isDark ? 'text-zinc-400 hover:text-zinc-100' : 'text-zinc-500 hover:text-zinc-900'}`}>
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> Back to Writings
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-8"
        >
          <h1 className={`max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>
            {post.title}
          </h1>
          <span className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">{post.readTime}</span>

          <div className="mt-10 max-w-2xl space-y-6">
            {post.body.map((paragraph, i) => (
              <p key={i} className={`text-base font-light leading-relaxed sm:text-lg ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                {paragraph}
              </p>
            ))}
          </div>
        </motion.article>
      </div>
    </section>
  );
}
