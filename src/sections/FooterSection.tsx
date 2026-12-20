import { ArrowUpRight, Instagram, Linkedin, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { EVENT_CONFIG } from '../data/eventContent';

interface FooterSectionProps {
  onReplayIntro: () => void;
}

export function FooterSection({ onReplayIntro }: FooterSectionProps) {
  return (
    <footer className="relative bg-[#030307] border-t border-white/10 pt-16 pb-10">
      <div className="container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo size="md" />
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-xs">
              {EVENT_CONFIG.licenseNotice} Fostering Ideas Worth Spreading at K. K. Wagh Institute, Nashik.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { href: EVENT_CONFIG.socials.instagram, label: 'Instagram', Icon: Instagram },
                { href: EVENT_CONFIG.socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
                { href: EVENT_CONFIG.socials.facebook, label: 'Facebook', Icon: Facebook },
                { href: EVENT_CONFIG.socials.twitter, label: 'X / Twitter', Icon: Twitter },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`TEDxKKWIEER on ${label}`}
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white/70 hover:text-white hover:bg-[#e62b1e] hover:border-[#e62b1e] transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-heading text-xs uppercase tracking-[0.26em] text-white/50 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/72">
              <li><a href="#theme" className="hover:text-white transition-colors">Reframe Reality</a></li>
              <li><a href="#experiment" className="hover:text-white transition-colors">Perspective Experiment</a></li>
              <li><a href="#speakers" className="hover:text-white transition-colors">Speakers Archive</a></li>
              <li><a href="#schedule" className="hover:text-white transition-colors">Schedule Blueprint</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#team" className="hover:text-white transition-colors">Organising Team</a></li>
              <li>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Replay Opening Film
                </button>
              </li>
            </ul>
          </div>

          {/* Official Calls */}
          <div>
            <h3 className="font-heading text-xs uppercase tracking-[0.26em] text-white/50 mb-4">
              Get Involved
            </h3>
            <ul className="space-y-2.5 text-sm text-white/72">
              {[
                { label: 'Call for Speakers', href: EVENT_CONFIG.forms.callForSpeakers },
                { label: 'Showcase Your Talent', href: EVENT_CONFIG.forms.showcaseTalent },
                { label: 'Call for Sponsors', href: EVENT_CONFIG.forms.callForSponsors },
                { label: 'KonfHub Event Page', href: EVENT_CONFIG.status.ticketsUrl },
                { label: 'KKWIEER Institute', href: EVENT_CONFIG.instituteUrl },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/40" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-xs uppercase tracking-[0.26em] text-white/50 mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-white/68">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e62b1e] shrink-0 mt-0.5" />
                <span>{EVENT_CONFIG.status.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8b5cf6] shrink-0" />
                <a href={`mailto:${EVENT_CONFIG.email}`} className="hover:text-white transition-colors break-all">
                  {EVENT_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {EVENT_CONFIG.contacts.map((c) => (
                    <div key={c.name}>
                      <span className="text-white/85">{c.name}:</span>{' '}
                      <a href={`tel:${c.phone.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">
                        {c.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/45 text-center sm:text-left">
          <p>
            © 2027 TEDxKKWIEER • {EVENT_CONFIG.licenseNotice}
          </p>
          <p className="font-heading uppercase tracking-[0.22em]">
            {EVENT_CONFIG.themeTitle} — {EVENT_CONFIG.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
