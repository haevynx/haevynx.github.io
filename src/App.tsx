import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './hooks/useAppContext';
import { useLenis } from './hooks/useLenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { ScreenshotLightbox } from './components/ScreenshotLightbox';
import { CommandPalette } from './components/CommandPalette';
import type { ProjectItem } from './data/portfolioData';
import type { ShowcaseShot } from './data/screenshots';

const PortfolioContent: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxImages, setLightboxImages] = useState<ShowcaseShot[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const anyDialogOpen =
    Boolean(selectedProject) || lightboxIdx !== null || commandOpen;

  useLenis(anyDialogOpen);

  useEffect(() => {
    if (CSS.supports('animation-timeline', 'scroll()')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onScroll = () => {
      const el = progressRef.current;
      if (!el) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      el.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenLightbox = (images: ShowcaseShot[], startIndex: number) => {
    setLightboxImages(images);
    setLightboxIdx(startIndex);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <div
          ref={progressRef}
          aria-hidden="true"
          className="scroll-progress-bar"
        />
        <Navbar onOpenCommand={() => setCommandOpen(true)} />
        <main className="flex-1">
          <HeroSection onOpenLightbox={handleOpenLightbox} />
          <ProjectsSection
            onSelectProject={setSelectedProject}
            onOpenLightbox={handleOpenLightbox}
          />
          <ExperienceSection />
          <SkillsSection />
        </main>
        <ContactSection />
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenLightbox={handleOpenLightbox}
        />
        <ScreenshotLightbox
          images={lightboxImages}
          activeIndex={lightboxIdx}
          onChangeIndex={setLightboxIdx}
        />
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </MotionConfig>
  );
};

export const App: React.FC = () => (
  <AppProvider>
    <PortfolioContent />
  </AppProvider>
);

export default App;
