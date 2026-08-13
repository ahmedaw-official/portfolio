import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { PROJECTS, type Project } from '@/lib/data';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const imageFallback = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.src = project.fallbackImage;
  };

  const ActionButtons = ({ compact = false }: { compact?: boolean }) => (
    <div className={`flex items-center gap-3 ${compact ? 'md:hidden' : 'hidden md:flex'}`}>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live website`}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium transition-all hover:scale-105 active:scale-95 ${
            compact
              ? isDark ? 'text-zinc-400 hover:text-zinc-100' : 'text-zinc-500 hover:text-zinc-900'
              : isDark ? 'bg-zinc-100 text-zinc-950' : 'bg-zinc-900 text-zinc-50'
          }`}
        >
          {compact ? <ExternalLink size={16} /> : <><ExternalLink size={13} /> Live Website</>}
        </a>
      )}
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} code repository`}
        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium backdrop-blur-md transition-all hover:scale-105 active:scale-95 ${
          compact
            ? isDark ? 'text-zinc-400 hover:text-zinc-100' : 'text-zinc-500 hover:text-zinc-900'
            : isDark ? 'bg-zinc-900/50 text-zinc-300 hover:text-zinc-100' : 'bg-zinc-100/60 text-zinc-600 hover:text-zinc-900'
        }`}
      >
        {compact ? <Github size={16} /> : <><Github size={13} /> Code</>}
      </a>
    </div>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className={`group flex flex-col overflow-hidden rounded-2xl backdrop-blur-md transition-all duration-300 hover:scale-[1.02] ${isDark ? 'bg-zinc-900/30 hover:bg-zinc-900/50' : 'bg-zinc-100/40 hover:bg-zinc-100/60'}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={project.image} onError={imageFallback} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Mobile: title + buttons above description */}
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-serif text-2xl tracking-tight ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>{project.title}</h3>
          <ActionButtons compact />
        </div>

        <p className={`mt-2 flex-1 text-sm font-light leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>{project.description}</p>

        {/* Desktop: full buttons below description */}
        <div className="mt-5 hidden items-center gap-3 md:flex">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium transition-all hover:scale-105 active:scale-95 ${isDark ? 'bg-zinc-100 text-zinc-950' : 'bg-zinc-900 text-zinc-50'}`}>
              <ExternalLink size={13} /> Live Website
            </a>
          )}
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium backdrop-blur-md transition-all hover:scale-105 active:scale-95 ${isDark ? 'bg-zinc-900/50 text-zinc-300 hover:text-zinc-100' : 'bg-zinc-100/60 text-zinc-600 hover:text-zinc-900'}`}>
            <Github size={13} /> Code
          </a>
        </div>
      </div>
    </motion.article>
  );
}

interface ProjectsProps { count?: number; showHeader?: boolean; }

export function Projects({ count = 4, showHeader = true }: ProjectsProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const projects = PROJECTS.slice(0, count);

  return (
    <section id="projects" className="px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-ch-xl">
        {showHeader && (
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Selected Work</p>
              <h2 className={`mt-2 font-serif text-4xl tracking-tight sm:text-5xl ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>Projects</h2>
            </div>
            <Link to="/projects" className={`group inline-flex items-center gap-1 text-sm font-medium ${isDark ? 'text-zinc-400 hover:text-zinc-100' : 'text-zinc-500 hover:text-zinc-900'}`}>
              View All
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}
        <div className={`${showHeader ? 'mt-8' : 'mt-4'} grid grid-cols-1 gap-5 sm:grid-cols-2`}>
          {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
        </div>
      </div>
    </section>
  );
}
