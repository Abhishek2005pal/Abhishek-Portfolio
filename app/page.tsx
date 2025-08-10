import CodingProblemsPage from '@/components/sections/CodingProblem';
import InteractiveDemos from '@/components/sections/interactiveDemos';
import JourneyPage from '@/components/sections/Journey';
import { Layout } from '../components/layout/Layout';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';

export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <CodingProblemsPage/>
      <InteractiveDemos/>
      <SkillsSection />
      <JourneyPage />

      <ContactSection />
    </Layout>
  );
}