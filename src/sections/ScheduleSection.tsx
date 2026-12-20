import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Info } from 'lucide-react';
import { REFERENCE_SCHEDULE } from '../data/eventContent';

gsap.registerPlugin(ScrollTrigger);

interface ScheduleSectionProps {
  reducedMotion: boolean;
}

export function ScheduleSection({ reducedMotion }: ScheduleSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Animate timeline spine filling as the visitor scrolls
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.schedule-track',
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.schedule-node').forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="schedule"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#06060f] overflow-hidden border-t border-white/10"
    >
      <div className="container-editorial relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <span className="eyebrow-label">Chapter 06 — Event Schedule</span>
            <h2 className="mt-3 font-display font-extrabold text-[clamp(2.1rem,5.4vw,4.5rem)] leading-[0.96] text-white">
              The Arc of <span className="text-prism">a Single Day</span>
            </h2>
          </div>

          <div className="inline-flex items-start gap-2.5 rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3 text-xs text-white/70 max-w-md">
            <Info className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" />
            <span>
              Reference timeline from the verified TEDxKKWIEER ’26 edition (10:00 AM – 05:10 PM IST). The finalized 2027 schedule will be updated once announced.
            </span>
          </div>
        </div>

        {/* Scroll-Animated Vertical Timeline */}
        <div className="schedule-track relative max-w-4xl mx-auto pl-7 sm:pl-10">
          {/* Background Spine */}
          <div
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-white/12 rounded-full"
            aria-hidden="true"
          />
          {/* Animated Spectral Fill Spine */}
          <div
            ref={progressLineRef}
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] origin-top rounded-full"
            style={{
              background: 'linear-gradient(180deg, #e62b1e 0%, #8b5cf6 52%, #38bdf8 100%)',
              transform: reducedMotion ? 'scaleY(1)' : 'scaleY(0)',
            }}
            aria-hidden="true"
          />

          <div className="space-y-5 sm:space-y-6">
            {REFERENCE_SCHEDULE.map((slot) => (
              <div key={slot.time + slot.title} className="schedule-node relative">
                {/* Timeline Dot */}
                <span
                  className="absolute -left-7 sm:-left-10 top-6 w-6 h-6 rounded-full bg-[#06060f] border-2 flex items-center justify-center"
                  style={{
                    borderColor: slot.accent,
                    boxShadow: `0 0 16px ${slot.accent}66`,
                  }}
                  aria-hidden="true"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: slot.accent }}
                  />
                </span>

                <article className="glass-panel rounded-2xl p-5 sm:p-6 hover:border-white/25 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-semibold"
                        style={{ color: slot.accent }}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        {slot.time}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-heading uppercase tracking-[0.18em] bg-white/[0.06] border border-white/10 text-white/70">
                        {slot.type}
                      </span>
                      {slot.duration && (
                        <span className="text-[11px] text-white/45 font-mono">
                          {slot.duration}
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                      {slot.title}
                    </h3>
                    <p className="text-sm text-white/65 leading-relaxed max-w-2xl">
                      {slot.description}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
