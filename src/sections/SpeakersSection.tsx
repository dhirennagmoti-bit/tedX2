import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { EVENT_CONFIG, VERIFIED_SPEAKERS, type SpeakerProfile } from '../data/eventContent';

gsap.registerPlugin(ScrollTrigger);

interface SpeakersSectionProps {
  onSelectSpeaker: (speaker: SpeakerProfile) => void;
  onOpenParticipate: () => void;
  reducedMotion: boolean;
}

type FilterKey = 'all' | '2026' | '2025';

function SpeakerCard({
  speaker,
  onSelect,
}: {
  speaker: SpeakerProfile;
  onSelect: (speaker: SpeakerProfile) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(speaker)}
      className="speaker-card group relative flex flex-col text-left rounded-3xl overflow-hidden border border-white/12 bg-[#080914] hover:border-white/28 transition-all duration-500 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e62b1e]"
    >
      {/* Portrait / Monogram Mask */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden"
        style={{
          background: `radial-gradient(circle at 28% 20%, ${speaker.accent}35, #0a0b1a 70%)`,
        }}
      >
        {speaker.image && !imgError ? (
          <img
            src={speaker.image}
            alt={speaker.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale-[25%] group-hover:grayscale-0"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Subtle refracted orbital lines behind monogram */}
            <div
              className="absolute w-44 h-44 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-125"
              style={{ boxShadow: `inset 0 0 40px ${speaker.accent}22` }}
            />
            <div
              className="absolute w-28 h-28 rotate-45 border transition-transform duration-700 group-hover:rotate-90"
              style={{ borderColor: `${speaker.accent}45` }}
            />
            <div
              className="relative z-10 w-20 h-20 rounded-full border flex items-center justify-center font-display font-bold text-3xl text-white tracking-wider"
              style={{
                borderColor: `${speaker.accent}75`,
                background: `${speaker.accent}1f`,
              }}
            >
              {speaker.initials}
            </div>
            <span className="relative z-10 mt-4 text-[10px] font-heading uppercase tracking-[0.22em] text-white/50">
              Verified Voice • ’{speaker.edition.slice(-2)}
            </span>
          </div>
        )}

        {/* Bottom gradient veil */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,4,10,0.05) 45%, rgba(8,9,20,0.96) 100%)',
          }}
        />

        {/* Edition badge */}
        <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[10px] font-heading uppercase tracking-[0.18em] bg-black/65 border border-white/20 text-white/90 backdrop-blur-md">
          {speaker.edition}
        </span>

        {/* Corner arrow */}
        <span
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center bg-black/55 border border-white/15 text-white/75 backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-black"
        >
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>

      {/* Card Copy */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <span
            className="text-[10px] font-heading uppercase tracking-[0.22em]"
            style={{ color: speaker.accent }}
          >
            {speaker.category}
          </span>
          <h3 className="mt-1 font-heading font-bold text-lg text-white leading-snug group-hover:text-prism transition-colors">
            {speaker.name}
          </h3>
          <p className="mt-1.5 text-xs text-white/62 leading-relaxed line-clamp-2">
            {speaker.role}
          </p>
        </div>
        <div className="pt-2 border-t border-white/10 text-[10px] font-heading uppercase tracking-[0.18em] text-white/45 flex items-center justify-between">
          <span>{speaker.spotlight}</span>
        </div>
      </div>
    </button>
  );
}

export function SpeakersSection({
  onSelectSpeaker,
  onOpenParticipate,
  reducedMotion,
}: SpeakersSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleSpeakers =
    filter === 'all'
      ? VERIFIED_SPEAKERS
      : VERIFIED_SPEAKERS.filter((s) => s.edition === filter);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.speaker-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.speakers-grid',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion, filter]);

  return (
    <section
      id="speakers"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#06060f] overflow-hidden border-t border-white/10"
    >
      <div
        className="pointer-events-none absolute right-0 top-12 w-[480px] h-[480px] rounded-full blur-[150px] opacity-20"
        style={{ background: 'radial-gradient(circle, #e62b1e, transparent 70%)' }}
      />

      <div className="container-editorial relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="eyebrow-label">Chapter 04 — Speakers</span>
            <h2 className="mt-3 font-display font-extrabold text-[clamp(2.1rem,5.4vw,4.6rem)] leading-[0.96] text-white">
              Voices That <span className="text-prism">Shift the Frame</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/68 leading-relaxed">
              {EVENT_CONFIG.status.speakerLineupNotice}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All Verified (${VERIFIED_SPEAKERS.length})` },
                { id: '2026', label: '2026 Edition' },
                { id: '2025', label: '2025 Edition' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-[11px] font-heading uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-[#04040a] border-white font-semibold'
                      : 'bg-white/[0.04] text-white/70 border-white/15 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2027 Lineup Announcement Banner */}
        <div className="mb-10 rounded-2xl border border-[#8b5cf6]/35 bg-gradient-to-r from-[#e62b1e]/10 via-[#8b5cf6]/10 to-[#1d4ed8]/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#c4b5fd] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-heading uppercase tracking-[0.2em] text-white">
                TEDxKKWIEER 2027 Speaker Lineup — Coming Soon
              </p>
              <p className="mt-0.5 text-xs text-white/68">
                Applications and nominations are open via the official Call for Speakers form.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenParticipate}
            className="btn-ghost-glass text-[11px] py-2.5 px-5 shrink-0"
          >
            Nominate a Speaker
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Responsive Grid (1 → 2 → 3 → 4 columns across breakpoints) */}
        <div className="speakers-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleSpeakers.map((speaker) => (
            <SpeakerCard
              key={speaker.id}
              speaker={speaker}
              onSelect={onSelectSpeaker}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
