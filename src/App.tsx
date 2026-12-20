import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { CinematicIntro } from './components/CinematicIntro';
import { SpeakerModal } from './components/SpeakerModal';
import { RegisterModal } from './components/RegisterModal';
import { HeroSection } from './sections/HeroSection';
import { AboutTedxSection } from './sections/AboutTedxSection';
import { ThemeSection } from './sections/ThemeSection';
import { PerspectiveExperimentSection } from './sections/PerspectiveExperimentSection';
import { SpeakersSection } from './sections/SpeakersSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ScheduleSection } from './sections/ScheduleSection';
import { GallerySection } from './sections/GallerySection';
import { SponsorsSection } from './sections/SponsorsSection';
import { TeamSection } from './sections/TeamSection';
import { FaqSection } from './sections/FaqSection';
import { ClosingSection } from './sections/ClosingSection';
import { FooterSection } from './sections/FooterSection';
import type { SpeakerProfile } from './data/eventContent';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function App() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Intro plays once on entry (skipped automatically if prefers-reduced-motion)
  const [showIntro, setShowIntro] = useState(() =>
    typeof window !== 'undefined'
      ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const [selectedSpeaker, setSelectedSpeaker] = useState<SpeakerProfile | null>(null);
  const [participateOpen, setParticipateOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Track global scroll progress & active navigation highlight
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(window.scrollY / max);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionIds = ['theme', 'experiment', 'speakers', 'schedule', 'gallery', 'team'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  // Refresh ScrollTrigger measurements after intro closes so pinned sections align perfectly
  useEffect(() => {
    if (!showIntro) {
      const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      return () => window.clearTimeout(t);
    }
  }, [showIntro]);

  return (
    <div className="relative min-h-screen bg-[#04040a] text-white overflow-x-clip">
      <div className="film-grain" aria-hidden="true" />

      {showIntro && <CinematicIntro onComplete={() => setShowIntro(false)} />}

      <Navbar
        onReplayIntro={() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setShowIntro(true);
        }}
        onOpenRegister={() => setParticipateOpen(true)}
        progress={scrollProgress}
        activeSection={activeSection}
      />

      <main>
        <HeroSection
          onOpenParticipate={() => setParticipateOpen(true)}
          reducedMotion={reducedMotion}
        />
        <AboutTedxSection reducedMotion={reducedMotion} />
        <ThemeSection reducedMotion={reducedMotion} />
        <PerspectiveExperimentSection reducedMotion={reducedMotion} />
        <SpeakersSection
          onSelectSpeaker={setSelectedSpeaker}
          onOpenParticipate={() => setParticipateOpen(true)}
          reducedMotion={reducedMotion}
        />
        <ExperienceSection reducedMotion={reducedMotion} />
        <ScheduleSection reducedMotion={reducedMotion} />
        <GallerySection reducedMotion={reducedMotion} />
        <SponsorsSection />
        <TeamSection />
        <FaqSection />
        <ClosingSection
          onOpenParticipate={() => setParticipateOpen(true)}
          reducedMotion={reducedMotion}
        />
      </main>

      <FooterSection
        onReplayIntro={() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setShowIntro(true);
        }}
      />

      <SpeakerModal
        speaker={selectedSpeaker}
        onClose={() => setSelectedSpeaker(null)}
        onOpenParticipate={() => setParticipateOpen(true)}
      />
      <RegisterModal open={participateOpen} onClose={() => setParticipateOpen(false)} />
    </div>
  );
}

export default App;
