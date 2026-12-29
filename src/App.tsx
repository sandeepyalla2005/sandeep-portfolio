import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  NAV_ITEMS,
  ProjectItem,
  SITE_META,
  SocialLink,
} from './data/portfolioData';
import { useLenis } from './hooks/useLenis';
import { useActiveSection } from './hooks/useActiveSection';
import { useScrollAnimations } from './hooks/useScrollAnimations';
import ScrollProgress from './components/ScrollProgress';
import SpotlightBackground from './components/SpotlightBackground';
import CustomCursor from './animations/CustomCursor';
import IntelligenceAwakensIntro, { shouldPlayIntro } from './components/IntelligenceAwakensIntro';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ProjectsSection from './sections/ProjectsSection';
import JourneySection from './sections/JourneySection';
import SkillsSection from './sections/SkillsSection';
import EducationCertsSection from './sections/EducationCertsSection';
import ContactSection from './sections/ContactSection';
import Footer from './components/Footer';
import ProjectDetailModal from './components/ProjectDetailModal';
import NoticeToast from './components/NoticeToast';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const { scrollTo } = useLenis();
  const activeSection = useActiveSection(SECTION_IDS);
  useScrollAnimations();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [notice, setNotice] = useState('');
  const [showIntro, setShowIntro] = useState<boolean>(() => shouldPlayIntro());
  const timerRef = useRef<number | null>(null);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setNotice(''), 5500);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleDownloadResume = useCallback(() => {
    const a = document.createElement('a');
    a.href = SITE_META.resumeUrl;
    a.download = SITE_META.resumeFileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }, []);

  const handleSocialClick = useCallback(
    (link: SocialLink) => {
      if (!link.url) {
        showNotice(link.placeholderHint);
        return;
      }
      if (link.id === 'email' || link.id === 'phone') {
        window.location.href = link.url;
        return;
      }
      window.open(link.url, '_blank', 'noopener,noreferrer');
    },
    [showNotice]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-screen overflow-x-clip bg-studio-canvas text-ink-950">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <ScrollProgress />
        <SpotlightBackground />
        <CustomCursor />

        {showIntro && (
          <IntelligenceAwakensIntro onComplete={() => setShowIntro(false)} />
        )}

        <Navbar
          activeSection={activeSection}
          onNavigate={scrollTo}
          onDownloadResume={handleDownloadResume}
        />

        <main id="main-content" className="relative z-10">
          <HeroSection
            onViewProjects={() => scrollTo('#projects')}
            onContact={() => scrollTo('#contact')}
            onSocialClick={handleSocialClick}
            introReady={!showIntro}
          />
          <AboutSection />
          <ProjectsSection
            onSelectProject={setSelectedProject}
            onNotice={showNotice}
          />
          <JourneySection />
          <SkillsSection onSelectProject={setSelectedProject} />
          <EducationCertsSection />
          <ContactSection
            onSocialClick={handleSocialClick}
            onDownloadResume={handleDownloadResume}
            onNotice={showNotice}
          />
        </main>

        <div className="relative z-10">
          <Footer
            onNavigate={scrollTo}
            onReplayIntro={() => {
              window.scrollTo({ top: 0, behavior: 'auto' });
              setShowIntro(true);
            }}
          />
        </div>

        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNotice={showNotice}
        />

        <NoticeToast message={notice} onClose={() => setNotice('')} />
      </div>
    </MotionConfig>
  );
}
