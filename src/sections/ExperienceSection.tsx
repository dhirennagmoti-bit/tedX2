import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Radio, Sparkles } from 'lucide-react';
import { EVENT_CONFIG, EXPERIENCE_HIGHLIGHTS } from '../data/eventContent';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceSectionProps {
  reducedMotion: boolean;
}

export function ExperienceSection({ reducedMotion }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.exp-item').forEach((el, i) => {
        gsap.fromTo(
          el,
          { x: i % 2 === 0 ? -38 : 38, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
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
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#04040a] overflow-hidden border-t border-white/10"
    >
      <div
        className="pointer-events-none absolute -left-24 bottom-1/3 w-96 h-96 rounded-full blur-[140px] opacity-25"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }}
      />

      <div className="container-editorial relative z-10">
        <div className="max-w-3xl mb-14 sm:mb-20">
          <span className="eyebrow-label">Chapter 05 — Event Experience</span>
          <h2 className="mt-3 font-display font-extrabold text-[clamp(2.1rem,5.4vw,4.6rem)] leading-[0.96] text-white">
            More Than Talks. <span className="text-prism">A Living Stage.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/68 leading-relaxed">
            Past editions of TEDxKKWIEER weave together classical invocation, thought-provoking talks, contemporary fusion, indie acoustic sessions, and unscripted campus dialogue.
          </p>
        </div>

        {/* Editorial Rows */}
        <div className="space-y-6 sm:space-y-8">
          {EXPERIENCE_HIGHLIGHTS.map((item, idx) => (
            <article
              key={item.id}
              className="exp-item glass-panel rounded-3xl overflow-hidden border border-white/12 hover:border-white/25 transition-colors"
            >
              <div
                className={`grid grid-cols-1 ${
                  item.image ? 'lg:grid-cols-12' : ''
                } items-stretch`}
              >
                <div
                  className={`${
                    item.image
                      ? idx % 2 === 1
                        ? 'lg:col-span-7 lg:order-2'
                        : 'lg:col-span-7'
                      : ''
                  } p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="font-mono text-xs tracking-[0.26em] uppercase"
                      style={{ color: item.accent }}
                    >
                      {item.number} / {item.genre}
                    </span>
                    <Sparkles className="w-4 h-4 text-white/30" />
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                      {item.title}
                    </h3>
                    <p
                      className="mt-1 text-xs sm:text-sm font-heading uppercase tracking-[0.18em]"
                      style={{ color: item.accent }}
                    >
                      {item.act}
                    </p>
                    <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                </div>

                {item.image && (
                  <div
                    className={`relative min-h-[220px] sm:min-h-[260px] lg:col-span-5 overflow-hidden ${
                      idx % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, transparent 40%, rgba(4,4,10,0.65) 100%)',
                      }}
                    />
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Official Past Edition Video Highlights Strip */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2.5 text-xs font-heading uppercase tracking-[0.24em] text-white/75">
              <Radio className="w-4 h-4 text-[#e62b1e]" />
              Past Edition Films
            </div>
            <a
              href={EVENT_CONFIG.socials.youtubeSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-heading uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors"
            >
              Watch on YouTube →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EVENT_CONFIG.youtubeVideos.map((vid) => (
              <div
                key={vid.id}
                className="glass-panel rounded-2xl overflow-hidden border border-white/12"
              >
                <div className="aspect-video w-full bg-black">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${vid.id}?rel=0&modestbranding=1`}
                    title={vid.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="px-4 py-3 text-xs sm:text-sm font-heading text-white/85">
                  {vid.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
