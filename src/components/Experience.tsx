import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';

interface Role { company: string; title: string; dateRange: string; description: string; }

const ROLES: Role[] = [
  { company: 'TopStep', title: 'Full-Stack AI/ML Engineer', dateRange: 'August 2022 - Present', description: 'Engineered event-driven microservices using FastAPI, TimescaleDB, and LangGraph agents to process 50K+ market tick events, automating real-time trading analysis and scaling prop capital allocation to $250K.' },
  { company: 'Outlier', title: 'ML Model Evaluation Engineer', dateRange: 'February 2025 - Present', description: 'Developed LLM evaluation systems, RLHF metrics, and bias detection frameworks across three model iterations. Boosted output accuracy and resolved edge cases to deliver reliable, production-ready customer solutions.' },
];

export function Experience() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return <section id="experience" className="px-5 py-10 sm:px-8 sm:py-12"><div className="mx-auto max-w-ch-xl"><p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Career</p><h2 className={`mt-2 font-serif text-4xl tracking-tight sm:text-5xl ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>Experience</h2><div className="mt-8 max-w-3xl">{ROLES.map((role, index) => <motion.article key={role.company} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay: index * 0.15 }} className="relative flex gap-6 pb-10 last:pb-0"><div className="flex flex-col items-center"><div className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${isDark ? 'bg-zinc-600' : 'bg-zinc-400'}`} />{index < ROLES.length - 1 && <div className={`mt-1 w-px flex-1 ${isDark ? 'bg-zinc-800' : 'bg-zinc-200'}`} />}</div><div className="flex-1"><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className={`font-serif text-2xl tracking-tight ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>{role.title}</h3><span className="font-mono text-xs text-zinc-500">{role.dateRange}</span></div><p className={`mt-1 text-sm font-medium ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{role.company}</p><p className={`mt-3 text-sm font-light leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>{role.description}</p></div></motion.article>)}</div></div></section>;
}
