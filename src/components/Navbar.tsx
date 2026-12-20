import { useEffect, useState } from 'react';
import { Menu, X, Play, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onReplayIntro: () => void;
  onOpenRegister: () => void;
  progress: number;
  activeSection: string;
}

const NAV_LINKS = [
  { href: '#theme', label: 'Theme', id: 'theme' },
  { href: '#experiment', label: 'Perspective', id: 'experiment' },
  { href: '#speakers', label: 'Speakers', id: 'speakers' },
  { href: '#schedule', label: 'Schedule', id: 'schedule' },
  { href: '#gallery', label: 'Gallery', id: 'gallery' },
  { href: '#team', label: 'Team', id: 'team' },
];

export function Navbar({ onReplayIntro, onOpenRegister, progress, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[45] transition-all duration-500 ${
        scrolled
          ? 'bg-[#04040a]/78 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-[#04040a]/80 to-transparent py-4 sm:py-5'
      }`}
    >
      {/* Top spectral scroll progress line */}
      <div
        className="pointer-events-none absolute top-0 left-0 h-[2px] w-full origin-left"
        style={{
          transform: `scaleX(${Math.max(0, Math.min(1, progress))})`,
          background: 'linear-gradient(90deg, #e62b1e 0%, #8b5cf6 55%, #38bdf8 100%)',
        }}
        aria-hidden="true"
      />

      <nav className="container-editorial flex items-center justify-between gap-4" aria-label="Primary Navigation">
        <a
          href="#hero"
          className="inline-flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e62b1e] rounded"
          aria-label="TEDxKKWIEER 2027 Home"
        >
          <BrandLogo size="sm" />
          <span className="hidden sm:inline-block h-4 w-px bg-white/20" aria-hidden="true" />
          <span className="hidden sm:inline-block font-heading text-[10px] tracking-[0.26em] uppercase text-white/60">
            2027
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 backdrop-blur-md">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-full text-[11px] font-heading uppercase tracking-[0.16em] transition-colors ${
                  isActive ? 'text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onReplayIntro}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 text-[10px] font-heading uppercase tracking-[0.18em] text-white/75 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
            title="Replay cinematic opening"
          >
            <Play className="w-3 h-3 fill-current" />
            Intro
          </button>

          <button
            type="button"
            onClick={onOpenRegister}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[10px] font-heading font-semibold uppercase tracking-[0.18em] text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
            style={{
              background: 'linear-gradient(125deg, #e62b1e 0%, #b91c3a 55%, #6d28d9 100%)',
              boxShadow: '0 8px 24px -8px rgba(230, 43, 30, 0.65)',
            }}
          >
            Participate
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.05] text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile full-screen glass drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-[64px] bottom-0 bg-[#04040a]/96 backdrop-blur-2xl border-t border-white/10 overflow-y-auto z-[44]"
          >
            <div className="container-editorial py-8 flex flex-col gap-6">
              <div className="flex flex-col divide-y divide-white/10">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 text-2xl font-heading font-semibold text-white/85 hover:text-white transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs tracking-[0.25em] text-white/40 font-mono">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
                <a
                  href="#sponsors"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 text-2xl font-heading font-semibold text-white/85 hover:text-white transition-colors"
                >
                  <span>Sponsors</span>
                  <span className="text-xs tracking-[0.25em] text-white/40 font-mono">07</span>
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 text-2xl font-heading font-semibold text-white/85 hover:text-white transition-colors"
                >
                  <span>FAQ</span>
                  <span className="text-xs tracking-[0.25em] text-white/40 font-mono">08</span>
                </a>
              </div>

              <div className="flex flex-col gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenRegister();
                  }}
                  className="btn-tedx w-full"
                >
                  Join / Nominate / Partner
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReplayIntro();
                  }}
                  className="btn-ghost-glass w-full"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Replay Opening Film
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
