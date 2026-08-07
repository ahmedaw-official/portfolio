import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Check, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useTheme } from '@/hooks/useTheme';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [status, setStatus] = useState<Status>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus('submitting');

    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });

      if (error) throw error;

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const inputBase = `w-full rounded-xl border bg-transparent px-4 py-3 text-sm font-light outline-none transition-colors focus:border-zinc-500 ${
    isDark
      ? 'border-zinc-800/40 text-zinc-100 placeholder:text-zinc-600'
      : 'border-zinc-300 text-zinc-900 placeholder:text-zinc-400'
  }`;

  return (
    <section id="contact" className="px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-ch-xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`rounded-2xl backdrop-blur-md p-7 sm:p-12 ${
            isDark ? 'bg-zinc-900/30' : 'bg-zinc-100/40'
          }`}
        >
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Left — headline */}
            <div className="flex flex-col justify-center">
              <h2
                className={`font-serif text-4xl leading-tight tracking-tight sm:text-5xl ${
                  isDark ? 'text-zinc-100' : 'text-zinc-900'
                }`}
              >
                Get in Touch
              </h2>
              <p
                className={`mt-4 max-w-md text-lg font-light leading-relaxed ${
                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                Let&apos;s build something together.
              </p>
              <p
                className={`mt-5 max-w-md text-sm font-light leading-relaxed ${
                  isDark ? 'text-zinc-500' : 'text-zinc-500'
                }`}
              >
                Open to full-time, part-time, contractual roles and
                collaborations. Whether you have a project in mind or just want
                to talk shop — my inbox is open.
              </p>
            </div>

            {/* Right — form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-zinc-500"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={inputBase}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-zinc-500"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={inputBase}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-zinc-500"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  className={`${inputBase} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className={`mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${
                  isDark
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'bg-zinc-900 text-zinc-50'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {status === 'submitting' ? (
                    <motion.span
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </motion.span>
                  ) : status === 'success' ? (
                    <motion.span
                      key="success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Check size={16} strokeWidth={2.5} />
                      Message sent!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Send size={16} strokeWidth={2} />
                      Send Message
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <AnimatePresence>
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-sm text-red-500"
                  >
                    Something went wrong. Please try again.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
