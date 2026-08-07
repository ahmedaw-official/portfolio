import { NavLink } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useClock } from '@/hooks/useClock';
import { useTheme } from '@/hooks/useTheme';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blogs', to: '/blogs' },
];

export function Header() {
  const time = useClock();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-xl ${
        isDark ? 'bg-black/60' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-ch-xl px-5 pt-4 sm:px-8">
        {/* Clock row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-zinc-500">
            <span className="h-1 w-1 animate-pulse rounded-full bg-zinc-400" />
            <span className="hidden sm:inline">{time.full}</span>
            <span className="sm:hidden">{time.short}</span>
          </div>

          {/* Star badge */}
          <a
            href="https://github.com/ahmedaw-official/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Portfolio repository"
            className={`group flex items-center gap-1.5 rounded-xl px-3 py-1.5 backdrop-blur-md transition-all hover:text-zinc-100 ${
              isDark
                ? 'bg-zinc-900/50 text-zinc-400'
                : 'bg-zinc-100/60 text-zinc-500 hover:text-zinc-900'
            }`}
          >
            <Sparkles
              size={14}
              strokeWidth={1.5}
              className="transition-transform group-hover:rotate-12"
            />
            <span className="hidden font-mono text-[10px] tracking-wider sm:inline">
              REPO
            </span>
          </a>
        </div>

        {/* Nav row — centered, no box, always visible */}
        <nav className="mt-4 flex items-center justify-center gap-1 pb-3 sm:mt-3">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-xl px-4 py-1.5 text-sm font-medium tracking-wide transition-colors sm:px-5 ${
                  isActive
                    ? isDark
                      ? 'bg-zinc-800/60 text-zinc-100'
                      : 'bg-zinc-200/60 text-zinc-900'
                    : isDark
                      ? 'text-zinc-400 hover:text-zinc-100'
                      : 'text-zinc-500 hover:text-zinc-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
