import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Expand } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/eventContent';

gsap.registerPlugin(ScrollTrigger);

interface GallerySectionProps {
  reducedMotion: boolean;
}

export function GallerySection({ reducedMotion }: GallerySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current!;
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-[#04040a] overflow-hidden border-t border-white/10 py-24 lg:py-0 lg:min-h-[100svh] flex flex-col justify-center"
    >
      <div className="container-editorial mb-10 lg:mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="eyebrow-label">Chapter 07 — Gallery Archive</span>
            <h2 className="mt-3 font-display font-extrabold text-[clamp(2.1rem,5.2vw,4.4rem)] leading-[0.96] text-white">
              Moments Through <span className="text-prism">the Lens</span>
            </h2>
          </div>
          <p className="text-xs font-heading uppercase tracking-[0.22em] text-white/55">
            <span className="hidden lg:inline">Scroll horizontally to explore →</span>
            <span className="lg:hidden">Swipe gallery to explore →</span>
          </p>
        </div>
      </div>

      {/* Desktop pinned horizontal strip / Mobile touch-friendly snap carousel */}
      <div className="w-full overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory lg:snap-none">
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6 px-4 sm:px-8 lg:px-14 w-max lg:w-max will-change-transform"
        >
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox(item)}
              className={`group relative snap-center shrink-0 rounded-3xl overflow-hidden border border-white/14 bg-[#090a16] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e62b1e] ${
                item.aspect === 'wide'
                  ? 'w-[82vw] sm:w-[62vw] lg:w-[46vw] xl:w-[540px] aspect-[16/10]'
                  : item.aspect === 'tall'
                  ? 'w-[72vw] sm:w-[44vw] lg:w-[30vw] xl:w-[360px] aspect-[4/5]'
                  : 'w-[78vw] sm:w-[50vw] lg:w-[34vw] xl:w-[420px] aspect-[5/4]'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 45%, rgba(4,4,10,0.88) 100%)',
                }}
              />
              <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/55 border border-white/20 backdrop-blur-md flex items-center justify-center text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </span>
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <span className="block text-[10px] font-heading uppercase tracking-[0.22em] text-[#c4b5fd]">
                    {item.year} • {item.subtitle}
                  </span>
                  <h3 className="mt-1 font-heading font-semibold text-lg text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[95] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full border border-white/20 bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Close image preview"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.figure
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full max-h-[78vh] object-contain rounded-2xl border border-white/15"
              />
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-white/80">
                <span className="font-heading font-semibold">{lightbox.title}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                  {lightbox.year} • {lightbox.subtitle}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
