import { Hero } from '@/components/Hero';
import { SkillsMarquee } from '@/components/SkillsMarquee';
import { Projects } from '@/components/Projects';
import { Contributions } from '@/components/Contributions';
import { Experience } from '@/components/Experience';
import { Blog } from '@/components/Blog';
import { Contact } from '@/components/Contact';

export function HomePage() {
  return (
    <>
      <Hero />
      <SkillsMarquee />
      <Projects count={4} />
      <Contributions />
      <Experience />
      <Blog count={3} />
      <Contact />
    </>
  );
}
