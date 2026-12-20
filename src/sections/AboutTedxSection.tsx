import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, MapPin, CalendarClock } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventContent';

gsap.registerPlugin(ScrollTrigger);

interface AboutTedxSectionProps {
  reducedMotion: boolean;
}

export function AboutTedxSection({ reducedMotion }: AboutTedxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#04040a] overflow-hidden border-t border-white/10"
    >
      {/* Subtle architectural perspective grid */}
      <div className="pointer-events-none absolute inset-0 perspective-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]" />
      <div
        className="pointer-events-none absolute -left-32 top-24 w-96 h-96 rounded-full blur-[130px] opacity-25"
        style={{ background: 'radial-gradient(circle, #e62b1e, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-12 w-96 h-96 rounded-full blur-[130px] opacity-25"
        style={{ background: 'radial-gradient(circle, #1d4ed8, transparent 70%)' }}
      />

      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="eyebrow-label about-reveal">Chapter 01 — About TEDxKKWIEER</span>

            <h2 className="about-reveal font-display font-bold text-[clamp(2.1rem,4.8vw,4rem)] leading-[1.02] text-white">
              Ideas worth spreading, <span className="text-prism">reimagined in Nashik.</span>
            </h2>

            <p className="about-reveal text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              {EVENT_CONFIG.licenseDetail}
            </p>

            <p className="about-reveal text-sm sm:text-base text-white/62 leading-relaxed max-w-2xl">
              Hosted at K. K. Wagh Institute of Engineering Education and Research, TEDxKKWIEER brings together thinkers, builders, educators, public servants, and artists on one stage — inviting the community to look past the surface of familiar narratives.
            </p>

            {/* Quick Verified Event Facts */}
            <div className="about-reveal grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="glass-panel rounded-2xl p-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#e62b1e] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-heading uppercase tracking-[0.22em] text-white/50">
                    Venue
                  </span>
                  <span className="mt-1 block text-xs sm:text-sm text-white/88 leading-snug">
                    KKWIEER Campus, Panchavati, Nashik – 422003
                  </span>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-4 flex items-start gap-3">
                <CalendarClock className="w-5 h-5 text-[#8b5cf6] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-heading uppercase tracking-[0.22em] text-white/50">
                    2027 Edition Status
                  </span>
                  <span className="mt-1 block text-xs sm:text-sm text-white/88 leading-snug">
                    Date & Final Lineup To Be Announced
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right heritage archive cards */}
          <div className="lg:col-span-6 space-y-4">
            <div className="about-reveal flex items-center gap-2 text-xs font-heading uppercase tracking-[0.24em] text-white/50 mb-2">
              <Compass className="w-4 h-4 text-[#38bdf8]" />
              Edition Lineage
            </div>

            {EVENT_CONFIG.pastEditions.map((ed) => (
              <div
                key={ed.year}
                className="about-reveal glass-panel rounded-2xl p-5 sm:p-6 hover:border-white/25 transition-colors"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <span className="font-display font-bold text-2xl sm:text-3xl text-white">
                    {ed.year}
                  </span>
                  <span className="text-[11px] font-heading uppercase tracking-[0.2em] text-white/50">
                    {ed.date}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-white/92">
                  {ed.title}
                </h3>
                <p className="mt-1.5 text-sm text-white/62 leading-relaxed">
                  {ed.note}
                </p>
              </div>
            ))}

            {/* Current 2027 Highlight Card */}
            <div
              className="about-reveal relative rounded-2xl p-5 sm:p-6 overflow-hidden border border-[#8b5cf6]/45"
              style={{
                background:
                  'linear-gradient(135deg, rgba(230,43,30,0.14) 0%, rgba(139,92,246,0.14) 55%, rgba(29,78,216,0.16) 100%)',
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <span className="font-display font-bold text-2xl sm:text-3xl text-prism">
                  2027
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-heading uppercase tracking-[0.2em] bg-white/10 border border-white/20 text-white">
                  Upcoming Edition
                </span>
              </div>
              <h3 className="font-heading font-semibold text-base sm:text-lg text-white">
                {EVENT_CONFIG.themeTitle} — {EVENT_CONFIG.tagline}
              </h3>
              <p className="mt-1.5 text-sm text-white/75 leading-relaxed">
                A completely new visual universe exploring perception, optical illusions, and multiple perspectives — inviting audiences to step through the threshold.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
