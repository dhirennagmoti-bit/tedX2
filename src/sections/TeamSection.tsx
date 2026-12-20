import { useState } from 'react';
import { Linkedin, Instagram, Mail, Users } from 'lucide-react';
import {
  CORE_TEAM,
  LEADERSHIP_TEAM,
  TEAM_DEPARTMENTS,
  type TeamMember,
} from '../data/eventContent';

function getInitials(name: string): string {
  return name
    .replace(/^(Dr\.|Mr\.|Ms\.|Hon\.)\s*/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || '')
    .join('');
}

function MemberCard({ member, highlight = false }: { member: TeamMember; highlight?: boolean }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article
      className={`group rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all duration-300 ${
        highlight
          ? 'border-[#8b5cf6]/35 bg-gradient-to-b from-white/[0.06] to-white/[0.02] hover:border-[#8b5cf6]/65'
          : 'border-white/10 bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.045]'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden shrink-0 border border-white/15 bg-gradient-to-br from-[#e62b1e]/20 via-[#8b5cf6]/20 to-[#1d4ed8]/25 flex items-center justify-center">
          {member.image && !imgErr ? (
            <img
              src={member.image}
              alt={member.name}
              loading="lazy"
              onError={() => setImgErr(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <span className="font-display font-bold text-lg text-white/90">
              {getInitials(member.name)}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="font-heading font-semibold text-sm sm:text-base text-white truncate">
            {member.name}
          </h3>
          <p className="text-xs text-white/65 leading-snug">{member.role}</p>
          <span className="mt-1 inline-block text-[10px] font-heading uppercase tracking-[0.18em] text-[#c4b5fd]">
            {member.department}
          </span>
        </div>
      </div>

      {(member.linkedin || member.instagram || member.mail) && (
        <div className="flex items-center gap-2 pt-3 border-t border-white/8">
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} LinkedIn`}
              className="w-8 h-8 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          )}
          {member.instagram && member.instagram.startsWith('http') && (
            <a
              href={member.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} Instagram`}
              className="w-8 h-8 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
          )}
          {member.mail && (
            <a
              href={`mailto:${member.mail}`}
              aria-label={`Email ${member.name}`}
              className="w-8 h-8 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export function TeamSection() {
  const totalMembers = TEAM_DEPARTMENTS.reduce((sum, d) => sum + d.count, 0);

  return (
    <section
      id="team"
      className="relative py-24 sm:py-32 bg-[#04040a] overflow-hidden border-t border-white/10"
    >
      <div className="container-editorial relative z-10">
        <div className="max-w-3xl mb-12">
          <span className="eyebrow-label">Chapter 09 — Organising Team</span>
          <h2 className="mt-3 font-display font-extrabold text-[clamp(2.1rem,5.2vw,4.3rem)] leading-[0.96] text-white">
            The Minds Behind <span className="text-prism">the Lens</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed">
            Verified leadership and core committee heads from TEDxKKWIEER, uniting {totalMembers} student organizers across 10 specialized departments.
          </p>
        </div>

        {/* Guiding Leadership & Organizers */}
        <div className="mb-10">
          <p className="text-[11px] font-heading uppercase tracking-[0.26em] text-white/50 mb-4">
            Guiding Leadership & Organizers
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LEADERSHIP_TEAM.map((m) => (
              <MemberCard key={m.name} member={m} highlight />
            ))}
          </div>
        </div>

        {/* Department Heads */}
        <div className="mb-12">
          <p className="text-[11px] font-heading uppercase tracking-[0.26em] text-white/50 mb-4">
            Core Department Heads
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_TEAM.map((m) => (
              <MemberCard key={m.name} member={m} />
            ))}
          </div>
        </div>

        {/* Full Archive Department Directory Bar */}
        <div className="glass-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-heading uppercase tracking-[0.22em] text-white/75 mb-4">
            <Users className="w-4 h-4 text-[#8b5cf6]" />
            Verified Committee Structure ({totalMembers} Members)
          </div>
          <div className="flex flex-wrap gap-2">
            {TEAM_DEPARTMENTS.map((dept) => (
              <span
                key={dept.name}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 text-xs text-white/80"
              >
                <span>{dept.name}</span>
                <span className="font-mono text-[10px] text-[#c4b5fd]">{dept.count}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
