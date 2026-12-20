import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { EVENT_CONFIG } from '../data/eventContent';

gsap.registerPlugin(ScrollTrigger);

interface ClosingSectionProps {
  onOpenParticipate: () => void;
  reducedMotion: boolean;
}

export function ClosingSection({ onOpenParticipate, reducedMotion }: ClosingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Camera slowly pulls back revealing all 7 doorways merging together
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.24 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.9,
            },
          }
        );
      }

      gsap.fromTo(
        '.closing-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="closing"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#030307] border-t border-white/10 py-24 sm:py-28"
    >
      {/* Closing Plate — The Boy Standing Before Multiple Merging Doorways */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute -inset-6 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: 'url(/scenes/scene4-closing.jpg)',
          backgroundPosition: 'center 62%',
        }}
        aria-hidden="true"
      />

      {/* Cinematic Atmospheric Scrim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(4,4,10,0.88) 0%, rgba(4,4,10,0.38) 38%, rgba(4,4,10,0.42) 68%, rgba(3,3,7,0.96) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Soft merging spectral haze */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/3 h-64 blur-[110px] opacity-35"
        style={{
          background:
            'linear-gradient(90deg, rgba(230,43,30,0.5), rgba(139,92,246,0.5), rgba(29,78,216,0.5))',
        }}
        aria-hidden="true"
      />

      <div className="container-editorial relative z-10 text-center flex flex-col items-center">
        <span className="eyebrow-label closing-reveal justify-center">
          Final Chapter — The Return
        </span>

        <div className="mt-8 space-y-2 max-w-4xl">
          <p className="closing-reveal font-heading text-lg sm:text-2xl md:text-3xl font-light text-white/88 tracking-wide">
            “THE WORLD DOESN’T HAVE TO CHANGE.”
          </p>
          <p className="closing-reveal font-heading text-xl sm:text-3xl md:text-4xl font-bold text-white tracking-wide">
            “THE WAY YOU SEE IT CAN.”
          </p>
        </div>

        <div className="mt-10 sm:mt-12 closing-reveal">
          <h2 className="font-display font-extrabold text-[clamp(2.1rem,8.4vw,7rem)] leading-[0.92] tracking-[-0.035em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.75)]">
            REFRAME <span className="text-prism">REALITY</span>
          </h2>
          <p className="mt-4 font-heading text-xs sm:text-sm md:text-base uppercase tracking-[0.34em] text-white/85">
            {EVENT_CONFIG.tagline}
          </p>
        </div>

        <div className="mt-8 closing-reveal">
          <button type="button" onClick={onOpenParticipate} className="btn-tedx">
            Step Into TEDxKKWIEER 2027
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Official Identity */}
      <div className="container-editorial relative z-10 flex flex-col items-center text-center gap-3 mt-16 closing-reveal">
        <BrandLogo size="md" />
        <p className="text-xs text-white/60 max-w-md">
          {EVENT_CONFIG.licenseNotice}
        </p>
      </div>
    </section>
  );
}
