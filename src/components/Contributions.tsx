import { GitHubCalendar } from 'react-github-calendar';
import { useTheme } from '@/hooks/useTheme';

const THEME_LIGHT = ['#e4e4e7', '#a1a1aa', '#71717a', '#3f3f46', '#18181b'];
const THEME_DARK = ['#18181b', '#27272a', '#52525b', '#a1a1aa', '#f4f4f5'];

export function Contributions() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section className="px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-ch-xl">
        <h2
          className={`font-serif text-4xl tracking-tight sm:text-5xl ${
            isDark ? 'text-zinc-100' : 'text-zinc-900'
          }`}
        >
          <span className="md:hidden">GitHub</span>
          <span className="hidden md:inline">Activity &amp; Contributions</span>
        </h2>

        <div className="mt-6 react-github-calendar">
          <GitHubCalendar
            username="ahmedaw-official"
            year="last"
            colorScheme={isDark ? 'dark' : 'light'}
            theme={{
              light: THEME_LIGHT,
              dark: THEME_DARK,
            }}
            labels={{
              totalCount: '{{count}} contributions in the last year',
            }}
            fontSize={10}
            blockSize={11}
            blockRadius={2}
            blockMargin={2}
          />
        </div>
      </div>
    </section>
  );
}
