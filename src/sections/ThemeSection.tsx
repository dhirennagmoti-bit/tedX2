import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ThemeSectionProps {
  reducedMotion: boolean;
}

const LENSES = [
  {
    index: '01',
    title: 'Perception',
    accent: '#e62b1e',
    body: 'Two people can stand in the exact same room, witness the exact same moment, and walk away with completely different truths.',
  },
  {
    index: '02',
    title: 'Refraction',
    accent: '#8b5cf6',
    body: 'When a single idea passes through a different discipline, lived experience, or question, it splits into unseen colors.',
  },
  {
    index: '03',
    title: 'Inversion',
    accent: '#3b82f6',
    body: 'Breakthroughs rarely begin with louder answers. They begin when someone turns the familiar frame upside down.',
  },
  {
    index: '04',
    title: 'Alignment',
    accent: '#38bdf8',
    body: 'One reality does not vanish when we widen our view — it deepens. Infinite perspectives reveal the fuller architecture.',
  },
];

export function ThemeSection({ reducedMotion }: ThemeSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Smooth continuous scale & rotation on the prism art tied to scroll
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { scale: 0.9, rotate: -3, opacity: 0.65 },
          {
            scale: 1.06,
            rotate: 2,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'bottom 20%',
              scrub: 0.9,
            },
          }
        );
      }

      gsap.fromTo(
        '.lens-card',
        { x: 36, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.lens-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.theme-word-split',
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="theme"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#06060f] overflow-hidden border-t border-white/10"
    >
      {/* Background Spectral Beam */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[420px] opacity-30 blur-[100px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 5%, rgba(230,43,30,0.45) 35%, rgba(139,92,246,0.5) 60%, rgba(29,78,216,0.45) 85%, transparent 98%)',
        }}
      />

      <div className="container-editorial relative z-10">
        <div className="max-w-4xl mb-14 sm:mb-20">
          <span className="eyebrow-label">Chapter 02 — The Theme</span>
          <h2 className="mt-4 font-display font-extrabold text-[clamp(1.65rem,6.4vw,5.6rem)] leading-[0.95] tracking-[-0.03em] text-white break-words">
            <span className="block overflow-hidden">
              <span className="theme-word-split block">ONE REALITY.</span>
            </span>
            <span className="block overflow-hidden">
              <span className="theme-word-split block text-outline-prism">
                INFINITE PERSPECTIVES.
              </span>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Bespoke Penrose Optical Prism Artwork */}
          <div className="lg:col-span-6">
            <div
              ref={imageWrapRef}
              className="relative aspect-[16/11] w-full rounded-3xl overflow-hidden border border-white/15 glass-panel will-change-transform"
            >
              <img
                src="/scenes/scene5-theme-prism.jpg"
                alt="An impossible optical glass prism splitting white light into crimson, violet, and blue beams"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 50%, rgba(4,4,10,0.75) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-heading uppercase tracking-[0.22em] text-white/75">
                <span>Refraction Study 01</span>
                <span className="text-[#c4b5fd]">TEDxKKWIEER ’27</span>
              </div>
            </div>
          </div>

          {/* Right: 4 Refracted Lenses */}
          <div className="lens-grid lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LENSES.map((lens) => (
              <article
                key={lens.index}
                className="lens-card glass-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-white/25 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-xs tracking-widest"
                    style={{ color: lens.accent }}
                  >
                    {lens.index}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-150"
                    style={{
                      backgroundColor: lens.accent,
                      boxShadow: `0 0 14px ${lens.accent}`,
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-white">
                    {lens.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/68 leading-relaxed">
                    {lens.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
