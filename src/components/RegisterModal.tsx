import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Mic, Music, Handshake, Ticket, ArrowUpRight, Mail } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventContent';

interface RegisterModalProps {
  open: boolean;
  onClose: () => void;
}

const PATHWAYS = [
  {
    title: 'Event Passes & Updates',
    subtitle: EVENT_CONFIG.status.ticketsLabel,
    note: EVENT_CONFIG.status.previousPriceReference,
    href: EVENT_CONFIG.status.ticketsUrl,
    icon: Ticket,
    accent: '#e62b1e',
  },
  {
    title: 'Call for Speakers',
    subtitle: 'Nominate yourself or a visionary voice',
    note: 'Official TEDxKKWIEER speaker submission form',
    href: EVENT_CONFIG.forms.callForSpeakers,
    icon: Mic,
    accent: '#8b5cf6',
  },
  {
    title: 'Showcase Your Talent',
    subtitle: 'Live performances, music & stage arts',
    note: 'Open for performers & campus artists',
    href: EVENT_CONFIG.forms.showcaseTalent,
    icon: Music,
    accent: '#3b82f6',
  },
  {
    title: 'Partner & Sponsor',
    subtitle: 'Collaborate with TEDxKKWIEER',
    note: 'Official sponsorship inquiry form',
    href: EVENT_CONFIG.forms.callForSponsors,
    icon: Handshake,
    accent: '#38bdf8',
  },
];

export function RegisterModal({ open, onClose }: RegisterModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/82 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="participate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel-strong rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              aria-label="Close participation modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="eyebrow-label">TEDxKKWIEER 2027</span>
            <h3 id="participate-modal-title" className="mt-3 text-2xl sm:text-3xl font-display font-bold text-white">
              Step Inside <span className="text-prism">Reframe Reality</span>
            </h3>
            <p className="mt-2 text-sm text-white/70 max-w-lg">
              Choose how you would like to engage with the upcoming 2027 edition at K. K. Wagh Institute, Nashik. Dates and finalized pass windows will be published via official channels.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PATHWAYS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative rounded-2xl border border-white/12 bg-white/[0.03] p-4 hover:bg-white/[0.07] hover:border-white/25 transition-all duration-300 flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center border"
                        style={{
                          borderColor: `${item.accent}55`,
                          background: `${item.accent}18`,
                          color: item.accent,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-base text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-white/75">{item.subtitle}</p>
                      <p className="mt-1.5 text-[11px] text-white/45">{item.note}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/60">
              <a
                href={`mailto:${EVENT_CONFIG.email}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#e62b1e]" />
                {EVENT_CONFIG.email}
              </a>
              <span>{EVENT_CONFIG.status.dateLabel}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
