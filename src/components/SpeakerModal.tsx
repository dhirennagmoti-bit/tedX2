import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Sparkles, ArrowUpRight } from 'lucide-react';
import type { SpeakerProfile } from '../data/eventContent';

interface SpeakerModalProps {
  speaker: SpeakerProfile | null;
  onClose: () => void;
  onOpenParticipate: () => void;
}

export function SpeakerModal({ speaker, onClose, onOpenParticipate }: SpeakerModalProps) {
  useEffect(() => {
    if (!speaker) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [speaker, onClose]);

  return (
    <AnimatePresence>
      {speaker && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="speaker-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel-strong rounded-3xl p-6 sm:p-8"
            style={{
              borderColor: `${speaker.accent}55`,
              boxShadow: `0 30px 90px -20px rgba(0,0,0,0.85), 0 0 60px -20px ${speaker.accent}45`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              aria-label="Close speaker details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-6 sm:gap-8 items-start">
              <div
                className="relative aspect-[4/5] w-full max-w-[220px] mx-auto sm:mx-0 rounded-2xl overflow-hidden border border-white/15"
                style={{
                  background: `radial-gradient(circle at 30% 20%, ${speaker.accent}35, #090915 72%)`,
                }}
              >
                {speaker.image ? (
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-4">
                    <div
                      className="w-20 h-20 rounded-full border flex items-center justify-center text-3xl font-display font-bold tracking-wider"
                      style={{
                        borderColor: `${speaker.accent}70`,
                        background: `${speaker.accent}18`,
                        color: '#ffffff',
                      }}
                    >
                      {speaker.initials}
                    </div>
                    <span className="text-[10px] font-heading uppercase tracking-[0.22em] text-white/55 text-center">
                      TEDxKKWIEER ’{speaker.edition.slice(-2)}
                    </span>
                  </div>
                )}
                <span
                  className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-heading uppercase tracking-[0.18em] bg-black/75 border border-white/20 text-white backdrop-blur-md"
                >
                  {speaker.edition} Archive
                </span>
              </div>

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-heading uppercase tracking-[0.22em]" style={{ color: speaker.accent }}>
                  <Sparkles className="w-3.5 h-3.5" />
                  {speaker.category}
                </div>

                <div>
                  <h3 id="speaker-modal-title" className="text-2xl sm:text-3xl font-display font-bold text-white leading-tight">
                    {speaker.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-white/75 leading-relaxed">
                    {speaker.role}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs sm:text-sm text-white/85">
                  <span className="block text-[10px] font-heading uppercase tracking-[0.2em] text-white/50 mb-1">
                    Edition Appearance
                  </span>
                  {speaker.spotlight}
                </div>

                <p className="text-sm sm:text-[15px] text-white/72 leading-relaxed">
                  {speaker.bio}
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenParticipate();
                    }}
                    className="btn-tedx text-xs"
                  >
                    Nominate a 2027 Speaker
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
