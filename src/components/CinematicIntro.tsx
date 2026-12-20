import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FastForward, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { EVENT_CONFIG } from '../data/eventContent';

interface CinematicIntroProps {
  onComplete: () => void;
}

const SCENES = [
  { id: 0, label: 'I · Nothing', duration: 2900 },
  { id: 1, label: 'II · Discovery', duration: 2300 },
  { id: 2, label: 'III · The Portal', duration: 2700 },
  { id: 3, label: 'IV · The Entry', duration: 1900 },
  { id: 4, label: 'V · Another Reality', duration: 2500 },
  { id: 5, label: 'VI · Reframe Reality', duration: 3200 },
];

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [scene, setScene] = useState(0);
  const [exiting, setExiting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timerRef = useRef<number | null>(null);

  const finishIntro = () => {
    if (exiting) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setExiting(true);
    window.setTimeout(onComplete, 700);
  };

  // Auto-advance through the 6 film scenes
  useEffect(() => {
    if (exiting) return;
    if (scene >= SCENES.length) {
      finishIntro();
      return;
    }

    timerRef.current = window.setTimeout(() => {
      if (scene === SCENES.length - 1) {
        finishIntro();
      } else {
        setScene((s) => s + 1);
      }
    }, SCENES[scene].duration);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [scene, exiting]);

  // Allow Escape key to skip instantly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishIntro();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, []);

  // Floating atmospheric dust motes canvas (lightweight, GPU-friendly)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 38 : 90;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.35,
      r: 0.7 + Math.random() * 1.9,
      alpha: 0.18 + Math.random() * 0.45,
      hue: i % 3 === 0 ? '230,43,30' : i % 3 === 1 ? '139,92,246' : '96,165,250',
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#030307] overflow-hidden select-none"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.04 : 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      role="region"
      aria-label="TEDxKKWIEER 2027 Cinematic Introduction"
    >
      {/* Preloaded Cinematic Plates Crossfading Smoothly */}
      {/* SCENE 1 & 2: A World of Nothing & The Discovery */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/scenes/scene1-void.jpg)' }}
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{
          opacity: scene === 0 ? 0.92 : scene === 1 ? 0.78 : 0,
          scale: scene === 0 ? 1.08 : scene === 1 ? 1.18 : 1.24,
          filter:
            scene === 1
              ? 'contrast(1.18) saturate(1.35) hue-rotate(-14deg)'
              : 'contrast(1.06) saturate(1)',
        }}
        transition={{ duration: scene === 0 ? 2.9 : 1.6, ease: 'easeInOut' }}
      />

      {/* SCENE 3 & 4: The Portal & The Entry */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/scenes/scene2-portal.jpg)' }}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{
          opacity: scene === 2 ? 0.98 : scene === 3 ? 0.95 : 0,
          scale: scene === 2 ? 1.12 : scene === 3 ? 1.95 : 1.05,
          filter: scene === 3 ? 'brightness(1.4) blur(6px)' : 'brightness(1) blur(0px)',
        }}
        transition={{ duration: scene === 3 ? 1.45 : 1.2, ease: [0.4, 0, 0.2, 1] }}
      />

      {/* SCENE 5 & 6: Another Reality & Main Title */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/scenes/scene3-dimension.jpg)' }}
        initial={{ opacity: 0, scale: 1.16 }}
        animate={{
          opacity: scene >= 4 ? (scene === 5 ? 0.42 : 0.95) : 0,
          scale: scene === 4 ? 1.06 : scene === 5 ? 1.0 : 1.16,
          x: scene === 4 ? ['-1.5%', '1.5%'] : '0%',
        }}
        transition={{
          opacity: { duration: 1.1, ease: 'easeOut' },
          scale: { duration: 2.6, ease: [0.22, 1, 0.36, 1] },
          x: { duration: 2.5, ease: 'easeInOut' },
        }}
      />

      {/* Ambient Atmospheric Dust Canvas */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10 opacity-85" />

      {/* Optical Vignette + Color Grading */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(4,4,10,0.08) 0%, rgba(4,4,10,0.52) 66%, rgba(3,3,7,0.94) 100%)',
        }}
      />

      {/* Scene 2: Optical Distortion & Floating Geometric Shards */}
      <AnimatePresence>
        {scene === 1 && (
          <motion.div
            key="discovery-fx"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="w-40 h-40 sm:w-64 sm:h-64 rounded-full border border-white/25"
              initial={{ scale: 0.25, opacity: 0, rotate: 0 }}
              animate={{ scale: 1.9, opacity: [0, 0.75, 0.15], rotate: 90 }}
              transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                boxShadow:
                  '0 0 80px rgba(139,92,246,0.45), inset 0 0 50px rgba(230,43,30,0.4)',
              }}
            />
            <motion.div
              className="absolute w-32 h-32 sm:w-48 sm:h-48 rotate-45 border border-[#e62b1e]/55"
              initial={{ scale: 0.4, opacity: 0, rotate: 15 }}
              animate={{ scale: 1.5, opacity: 0.75, rotate: 135 }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute w-24 h-24 sm:w-36 sm:h-36 border border-[#38bdf8]/50"
              initial={{ scale: 0.2, opacity: 0, rotate: 0 }}
              animate={{ scale: 2.1, opacity: 0.55, rotate: -65 }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene 3: Concentric Refracted Glass Portal Frame */}
      <AnimatePresence>
        {scene === 2 && (
          <motion.div
            key="portal-rings"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1.08 }}
            exit={{ opacity: 0, scale: 2.3 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="w-[240px] h-[340px] sm:w-[320px] sm:h-[440px] rounded-[999px] border border-white/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{
                boxShadow:
                  '0 0 90px rgba(230,43,30,0.35), inset 0 0 60px rgba(139,92,246,0.45)',
              }}
            />
            <motion.div
              className="absolute w-[180px] h-[270px] sm:w-[240px] sm:h-[360px] rounded-[999px] border border-[#8b5cf6]/55"
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene 4: Portal Light Expansion Burst */}
      <AnimatePresence>
        {scene === 3 && (
          <motion.div
            key="entry-flash"
            className="pointer-events-none absolute inset-0 z-30"
            initial={{ opacity: 0, scale: 0.15 }}
            animate={{ opacity: [0, 0.92, 0.08], scale: [0.2, 2.2, 3] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background:
                'radial-gradient(circle at 50% 50%, #ffffff 0%, rgba(167,139,250,0.85) 25%, rgba(230,43,30,0.55) 48%, rgba(29,78,216,0.3) 68%, transparent 82%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* SCENE TYPOGRAPHY OVERLAYS */}
      <div className="relative z-40 h-full w-full flex flex-col items-center justify-center px-6 text-center pointer-events-none">
        <AnimatePresence mode="wait">
          {scene === 0 && (
            <motion.div
              key="copy-0"
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <p className="font-heading text-[11px] sm:text-xs tracking-[0.34em] uppercase text-white/55 mb-5">
                Scene 01 — A World of Nothing
              </p>
              <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-wide text-white leading-tight drop-shadow-[0_4px_28px_rgba(0,0,0,0.9)]">
                “What if the world wasn’t what you thought?”
              </h2>
            </motion.div>
          )}

          {scene === 1 && (
            <motion.div
              key="copy-1"
              initial={{ opacity: 0, letterSpacing: '0.4em', filter: 'blur(6px)' }}
              animate={{ opacity: 1, letterSpacing: '0.18em', filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(6px)' }}
              transition={{ duration: 0.75 }}
              className="max-w-2xl"
            >
              <p className="font-heading text-xs sm:text-sm uppercase text-[#c4b5fd] mb-3">
                Light bends. Reality shifts.
              </p>
              <h2 className="font-display text-xl sm:text-3xl font-semibold text-white/95">
                A fracture in perception.
              </h2>
            </motion.div>
          )}

          {scene === 2 && (
            <motion.div
              key="copy-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.15 }}
              transition={{ duration: 0.75 }}
              className="mb-32 sm:mb-40"
            >
              <p className="font-heading text-[11px] sm:text-xs tracking-[0.34em] uppercase text-white/75 drop-shadow">
                Step closer to the threshold
              </p>
            </motion.div>
          )}

          {scene === 4 && (
            <motion.div
              key="copy-4"
              initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <p className="font-heading text-[11px] sm:text-xs tracking-[0.34em] uppercase text-white/75 mb-3">
                Another Reality
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white drop-shadow-[0_4px_26px_rgba(0,0,0,0.85)]">
                Same world. Infinite angles.
              </h2>
            </motion.div>
          )}

          {scene === 5 && (
            <motion.div
              key="copy-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center max-w-5xl"
            >
              {/* Signature split & mirrored perspective title alignment */}
              <div className="relative overflow-visible py-2">
                {/* Ghost mirrored refraction layers aligning into place */}
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 font-display font-extrabold text-[clamp(2.15rem,9.8vw,7.4rem)] leading-[0.9] tracking-[-0.03em] text-[#e62b1e]/45"
                  initial={{ x: -36, y: -10, opacity: 0.85, skewX: -14 }}
                  animate={{ x: 0, y: 0, opacity: 0, skewX: 0 }}
                  transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  REFRAME
                  <br />
                  REALITY
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 font-display font-extrabold text-[clamp(2.15rem,9.8vw,7.4rem)] leading-[0.9] tracking-[-0.03em] text-[#8b5cf6]/50"
                  initial={{ x: 36, y: 10, opacity: 0.85, skewX: 14 }}
                  animate={{ x: 0, y: 0, opacity: 0, skewX: 0 }}
                  transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  REFRAME
                  <br />
                  REALITY
                </motion.span>

                <h1 className="relative font-display font-extrabold text-[clamp(2.15rem,9.8vw,7.4rem)] leading-[0.9] tracking-[-0.03em] text-white">
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '105%', rotateX: 40 }}
                      animate={{ y: '0%', rotateX: 0 }}
                      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                    >
                      REFRAME
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block text-prism"
                      initial={{ y: '105%', rotateX: -40 }}
                      animate={{ y: '0%', rotateX: 0 }}
                      transition={{ duration: 0.95, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    >
                      REALITY
                    </motion.span>
                  </span>
                </h1>
              </div>

              <motion.p
                className="mt-6 font-heading text-xs sm:text-sm md:text-base uppercase tracking-[0.34em] text-white/90"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.7 }}
              >
                {EVENT_CONFIG.tagline}
              </motion.p>

              <motion.div
                className="mt-8 flex flex-col items-center gap-2"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.35, duration: 0.7 }}
              >
                <BrandLogo size="md" />
                <span className="inline-flex items-center gap-1.5 text-[10px] font-heading uppercase tracking-[0.26em] text-white/55">
                  <Sparkles className="w-3 h-3 text-[#e62b1e]" />
                  Edition {EVENT_CONFIG.editionYear} • Nashik
                </span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Persistent Interactive Intro Controls (Skippable at all times) */}
      <div className="absolute inset-x-0 bottom-0 z-50 px-5 sm:px-8 pb-6 sm:pb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Scene Step Progress Bars */}
        <div className="flex items-center gap-2 w-full sm:w-auto max-w-xs" aria-label="Introduction progress">
          {SCENES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setScene(s.id)}
              title={s.label}
              aria-label={`Jump to ${s.label}`}
              className="group flex-1 h-5 flex items-center cursor-pointer"
            >
              <span className="block w-full h-[2px] rounded-full bg-white/20 overflow-hidden">
                <motion.span
                  className="block h-full origin-left"
                  style={{
                    background: 'linear-gradient(90deg, #e62b1e, #8b5cf6, #38bdf8)',
                  }}
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: s.id < scene ? 1 : s.id === scene ? 1 : 0,
                  }}
                  transition={{
                    duration: s.id === scene ? s.duration / 1000 : 0.25,
                    ease: 'linear',
                  }}
                />
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-[10px] font-heading uppercase tracking-[0.22em] text-white/50">
            {SCENES[Math.min(scene, SCENES.length - 1)].label}
          </span>
          <button
            type="button"
            onClick={finishIntro}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 backdrop-blur-md px-5 py-2.5 text-[11px] font-heading uppercase tracking-[0.2em] text-white hover:bg-white/15 hover:border-white/50 transition-all cursor-pointer"
          >
            Skip Intro
            <FastForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
