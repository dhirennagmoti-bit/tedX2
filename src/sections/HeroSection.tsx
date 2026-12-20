import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventContent';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenParticipate: () => void;
  reducedMotion: boolean;
}

export function HeroSection({ onOpenParticipate, reducedMotion }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const isDesktop = window.innerWidth >= 1024;
    const ctx = gsap.context(() => {
      // Camera push forward into the surreal dimension as user scrolls
      gsap.to(bgRef.current, {
        scale: 1.2,
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -70,
        opacity: 0.15,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '85% top',
          scrub: true,
        },
      });

      if (frameRef.current) {
        gsap.to(frameRef.current, {
          rotateZ: 18,
          scale: 1.32,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (!isDesktop) return;

      // Subtle pointer perspective shift on desktop only
      const onMove = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        gsap.to(bgRef.current, {
          x: nx * -26,
          y: ny * -16,
          duration: 1.1,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        if (frameRef.current) {
          gsap.to(frameRef.current, {
            rotateY: nx * 12,
            rotateX: ny * -10,
            duration: 1.1,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      };

      window.addEventListener('mousemove', onMove, { passive: true });
      return () => window.removeEventListener('mousemove', onMove);
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#04040a] pt-24 pb-10 sm:pt-28 sm:pb-12"
      style={{ perspective: '1200px' }}
    >
      {/* Dimensional Background Plate — The Boy in Another Reality */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute -inset-6 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: 'url(/scenes/scene3-dimension.jpg)',
          backgroundPosition: 'center 58%',
        }}
        aria-hidden="true"
      />

      {/* Atmospheric Depth & Typography Scrim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(4,4,10,0.72) 0%, rgba(4,4,10,0.28) 38%, rgba(4,4,10,0.34) 68%, rgba(4,4,10,0.96) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 35%, rgba(139,92,246,0.18), transparent 72%), radial-gradient(circle at 20% 80%, rgba(230,43,30,0.18), transparent 55%)',
        }}
        aria-hidden="true"
      />

      {/* Refracted Glass Geometric Portal Ring Overlay */}
      <div
        ref={frameRef}
        className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[min(78vw,560px)] h-[min(78vw,560px)] rounded-full border border-white/15 will-change-transform"
        style={{
          boxShadow:
            'inset 0 0 80px rgba(139,92,246,0.14), 0 0 110px rgba(230,43,30,0.14)',
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-8 sm:inset-12 rounded-full border border-dashed border-white/10" />
        <div className="absolute inset-16 sm:inset-24 rounded-full border border-[#e62b1e]/20" />
      </div>

      {/* Top Edition Metadata */}
      <div className="container-editorial relative z-10 flex flex-wrap items-center justify-between gap-3">
        <span className="eyebrow-label">
          TEDxKKWIEER {EVENT_CONFIG.editionYear} • Nashik
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-heading uppercase tracking-[0.2em] text-white/80">
          <Sparkles className="w-3 h-3 text-[#e62b1e]" />
          {EVENT_CONFIG.status.dateConfirmed ? EVENT_CONFIG.status.dateLabel : 'Date TBA • 2027'}
        </span>
      </div>

      {/* Center Hero Title */}
      <div
        ref={contentRef}
        className="container-editorial relative z-10 flex flex-col items-center text-center my-auto py-8 sm:py-12 will-change-transform"
      >
        <h1 className="font-display font-extrabold text-[clamp(2.25rem,10.6vw,8.4rem)] leading-[0.9] tracking-[-0.035em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.75)]">
          <span className="block">REFRAME</span>
          <span className="block text-prism">REALITY</span>
        </h1>

        <p className="mt-5 sm:mt-6 font-heading text-xs sm:text-sm md:text-base uppercase tracking-[0.32em] text-white/90 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
          {EVENT_CONFIG.tagline}
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
          <a href="#experiment" className="btn-tedx w-full sm:w-auto">
            Explore the Experience
            <ArrowDown className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onOpenParticipate}
            className="btn-ghost-glass w-full sm:w-auto"
          >
            Join the 2027 Edition
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Venue Note */}
      <div className="container-editorial relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-heading uppercase tracking-[0.22em] text-white/60">
        <span className="text-center sm:text-left">
          K. K. Wagh Institute • Hirabai Haridas Vidyanagari
        </span>
        <a
          href="#about"
          className="inline-flex items-center gap-3 text-white/75 hover:text-white transition-colors"
        >
          <span>Scroll to Travel</span>
          <span className="relative h-8 w-px bg-white/20 overflow-hidden">
            <span className="block h-3 w-full bg-gradient-to-b from-[#e62b1e] to-[#8b5cf6] animate-bounce" />
          </span>
        </a>
      </div>
    </section>
  );
}
