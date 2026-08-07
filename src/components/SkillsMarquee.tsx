import { useTheme } from '@/hooks/useTheme';
import { BrandIcon } from '@/components/BrandIcons';

const TOP_ROW = ['Python', 'FastAPI', 'PyTorch', 'LangGraph', 'PostgreSQL', 'Docker', 'Redis'];
const BOTTOM_ROW = ['LangChain', 'Qdrant', 'REST APIs', 'Git', 'Next.js', 'TailWind', 'GCP'];

function Badge({ name, isDark }: { name: string; isDark: boolean }) {
  return (
    <div
      className={`mx-2.5 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium tracking-wide transition-colors ${
        isDark
          ? 'bg-zinc-900/40 text-zinc-300 backdrop-blur-sm'
          : 'bg-zinc-100/60 text-zinc-600'
      }`}
    >
      <BrandIcon name={name} size={15} />
      <span>{name}</span>
    </div>
  );
}

function Row({
  items,
  direction,
  isDark,
}: {
  items: string[];
  direction: 'left' | 'right';
  isDark: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="flex w-max" style={{ willChange: 'transform' }}>
      <div
        className={`flex ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
      >
        {doubled.map((item, i) => (
          <Badge key={`${item}-${i}`} name={item} isDark={isDark} />
        ))}
      </div>
    </div>
  );
}

export function SkillsMarquee() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section className="px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-ch-xl">
        <h2
          className={`font-serif text-3xl tracking-tight sm:text-4xl ${
            isDark ? 'text-zinc-100' : 'text-zinc-900'
          }`}
        >
          My Tech Stack
        </h2>

        <div className="marquee-mask mt-6 flex flex-col gap-3 overflow-hidden">
          <Row items={TOP_ROW} direction="left" isDark={isDark} />
          <Row items={BOTTOM_ROW} direction="right" isDark={isDark} />
        </div>
      </div>
    </section>
  );
}
