import { Github, Linkedin } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export function Footer() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const socials = [
    { icon: Github, href: 'https://github.com/ahmedaw-official', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/ahmed-awad-i999/', label: 'LinkedIn' },
  ];
  return <footer className="px-5 pb-10 pt-12 sm:px-8"><div className="mx-auto max-w-ch-xl"><div className="flex flex-col items-center"><p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Let&apos;s Connect</p><div className="mt-6 flex flex-wrap items-center justify-center gap-3">{socials.map(({ icon: Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`group flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium backdrop-blur-md transition-all hover:scale-[1.03] ${isDark ? 'bg-zinc-900/40 text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100' : 'bg-zinc-100/60 text-zinc-500 hover:bg-zinc-100/80 hover:text-zinc-900'}`}><Icon size={18} strokeWidth={1.5} />{label}</a>)}</div></div><p className={`mt-12 text-center font-mono text-xs tracking-wide ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>© 2026 Ahmed. Built with precision.</p></div></footer>;
}
