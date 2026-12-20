import { ArrowUpRight } from 'lucide-react';
import { EVENT_CONFIG, SPONSORS, type SponsorItem } from '../data/eventContent';

const TIERS: Array<{ tier: SponsorItem['tier']; accent: string }> = [
  { tier: 'Powered By', accent: '#e62b1e' },
  { tier: 'Associate Sponsors', accent: '#8b5cf6' },
  { tier: 'Driven By', accent: '#3b82f6' },
  { tier: 'Partners', accent: '#38bdf8' },
];

function SponsorTile({ sponsor, accent }: { sponsor: SponsorItem; accent: string }) {
  return (
    <div
      className="group glass-panel rounded-2xl p-5 sm:p-6 flex flex-col items-center justify-between gap-4 min-h-[168px] hover:border-white/28 transition-all duration-300"
      style={{ boxShadow: `0 18px 40px -24px ${accent}55` }}
    >
      <div className="w-full h-20 flex items-center justify-center rounded-xl bg-white/[0.03] px-3 overflow-hidden">
        {sponsor.logo ? (
          <img
            src={sponsor.logo}
            alt={sponsor.name}
            loading="lazy"
            className="max-h-16 max-w-full w-auto h-auto object-contain rounded-sm transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-white/90 text-center">
            {sponsor.name}
          </span>
        )}
      </div>

      <div className="text-center">
        <p className="font-heading font-semibold text-sm text-white/92">
          {sponsor.name}
        </p>
        {sponsor.role && (
          <p
            className="mt-1 text-[10px] font-heading uppercase tracking-[0.2em]"
            style={{ color: accent }}
          >
            {sponsor.role}
          </p>
        )}
      </div>
    </div>
  );
}

export function SponsorsSection() {
  return (
    <section
      id="sponsors"
      className="relative py-24 sm:py-32 bg-[#06060f] overflow-hidden border-t border-white/10"
    >
      <div className="container-editorial relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="eyebrow-label">Chapter 08 — Sponsors & Partners</span>
            <h2 className="mt-3 font-display font-extrabold text-[clamp(2.1rem,5.2vw,4.3rem)] leading-[0.96] text-white">
              Backed by <span className="text-prism">Visionary Partners</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/65">
              Verified sponsors and partners from TEDxKKWIEER’s previous edition. Sponsorship opportunities for the 2027 edition are now open.
            </p>
          </div>
          <a
            href={EVENT_CONFIG.forms.callForSponsors}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-glass text-xs shrink-0"
          >
            Become a 2027 Sponsor
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="space-y-12">
          {TIERS.map(({ tier, accent }) => {
            const list = SPONSORS.filter((s) => s.tier === tier);
            if (!list.length) return null;
            return (
              <div key={tier}>
                <div className="flex items-center gap-4 mb-5">
                  <span
                    className="text-[11px] font-heading uppercase tracking-[0.28em]"
                    style={{ color: accent }}
                  >
                    {tier}
                  </span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <div
                  className={`grid gap-4 sm:gap-5 ${
                    list.length === 1
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : list.length === 2
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
                  }`}
                >
                  {list.map((sponsor) => (
                    <SponsorTile key={sponsor.name} sponsor={sponsor} accent={accent} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
