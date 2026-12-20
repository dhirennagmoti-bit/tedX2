import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Hand, Layers, Orbit, Sparkles } from 'lucide-react';
import type { PerspectiveControlState } from '../components/PerspectiveCanvas';

gsap.registerPlugin(ScrollTrigger);

// Dynamic import keeps Three.js chunk lazy-loaded for fast initial paint
const PerspectiveCanvas = lazy(() =>
  import('../components/PerspectiveCanvas').then((m) => ({ default: m.PerspectiveCanvas }))
);

interface PerspectiveExperimentSectionProps {
  reducedMotion: boolean;
}

const MODES: Array<{
  id: PerspectiveControlState['mode'];
  label: string;
  caption: string;
  icon: typeof Sparkles;
}> = [
  {
    id: 'prism',
    label: 'Refracted Core',
    caption: 'Drag or move your pointer to shift light across the core facets.',
    icon: Sparkles,
  },
  {
    id: 'lattice',
    label: 'Dual Lattice',
    caption: 'Nested geometry alters its apparent silhouette from every viewing angle.',
    icon: Orbit,
  },
  {
    id: 'echo',
    label: 'Infinite Echoes',
    caption: 'One singular object splits into parallel perspectives across space.',
    icon: Layers,
  },
];

function getInsightForAngle(angle: number): string {
  if (angle < 90) return 'Front Elevation — Order appears fixed from a single point of view.';
  if (angle < 180) return 'Oblique Shift — Hidden planes emerge the moment you move sideways.';
  if (angle < 270) return 'Inverted Plane — What looked solid reveals empty space inside.';
  return 'Reflected Horizon — Every angle returns a different version of the same form.';
}

export function PerspectiveExperimentSection({
  reducedMotion,
}: PerspectiveExperimentSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const controlRef = useRef<PerspectiveControlState>({
    mode: 'prism',
    scrollSplit: 0,
    rotationX: 0.25,
    rotationY: 0.45,
  });

  const [mode, setMode] = useState<PerspectiveControlState['mode']>('prism');
  const [angle, setAngle] = useState(26);
  const [splitPct, setSplitPct] = useState(0);

  const handleModeChange = (nextMode: PerspectiveControlState['mode']) => {
    setMode(nextMode);
    controlRef.current.mode = nextMode;
  };

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 65%',
        end: 'bottom 20%',
        scrub: true,
        onUpdate: (self) => {
          // Object gently splits as you travel past it toward Speakers
          const splitValue = Math.max(0, (self.progress - 0.35) / 0.65);
          controlRef.current.scrollSplit = splitValue;
          setSplitPct(Math.round(splitValue * 100));
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experiment"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#04040a] overflow-hidden border-t border-white/10"
    >
      {/* Dimensional Backdrop Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,760px)] h-[min(92vw,760px)] rounded-full blur-[130px] opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.55) 0%, rgba(230,43,30,0.32) 45%, rgba(29,78,216,0.22) 72%, transparent 85%)',
        }}
      />

      <div className="container-editorial relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="eyebrow-label">Chapter 03 — Interactive 3D Lab</span>
            <h2 className="mt-3 font-display font-extrabold text-[clamp(1.75rem,5vw,4.4rem)] leading-[0.98] text-white">
              The Perspective <span className="text-prism">Experiment</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/68 max-w-md leading-relaxed">
            A single 3D geometric form rendered in real time. Move your cursor, drag with your finger, or scroll deeper to watch one reality split into multiple perspectives.
          </p>
        </div>

        {/* Interactive Stage */}
        <div className="relative rounded-[28px] overflow-hidden border border-white/15 bg-gradient-to-b from-[#08091a]/85 via-[#05050d]/95 to-[#04040a]">
          {/* Subtle HUD Header */}
          <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-heading uppercase tracking-[0.2em] text-white/80">
              <Hand className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span className="hidden sm:inline">Move pointer or drag to rotate</span>
              <span className="sm:hidden">Swipe to rotate</span>
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px] text-white/75 rounded-full border border-white/12 bg-black/55 backdrop-blur-md px-3.5 py-1.5">
              <span>AZIMUTH {String(angle).padStart(3, '0')}°</span>
              <span className="text-white/30">•</span>
              <span className="text-[#c4b5fd]">SPLIT {String(splitPct).padStart(2, '0')}%</span>
            </div>
          </div>

          {/* 3D WebGL Canvas */}
          <div className="relative h-[380px] sm:h-[480px] lg:h-[560px] w-full">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center text-xs font-heading uppercase tracking-[0.26em] text-white/50">
                  Initializing 3D Refractive Engine…
                </div>
              }
            >
              <PerspectiveCanvas
                controlRef={controlRef}
                reducedMotion={reducedMotion}
                onAngleChange={setAngle}
              />
            </Suspense>
          </div>

          {/* Bottom Interactive Controls & Dynamic Angle Insight */}
          <div className="relative z-20 border-t border-white/10 bg-black/45 backdrop-blur-xl px-4 sm:px-6 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {MODES.map((m) => {
                const Icon = m.icon;
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleModeChange(m.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-heading uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                      active
                        ? 'bg-white text-[#04040a] border-white font-semibold shadow-[0_0_24px_rgba(139,92,246,0.45)]'
                        : 'bg-white/[0.04] text-white/75 border-white/15 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {m.label}
                  </button>
                );
              })}
            </div>

            <div className="lg:text-right max-w-md">
              <p className="text-xs sm:text-sm text-white/88 font-medium">
                {getInsightForAngle(angle)}
              </p>
              <p className="mt-0.5 text-[11px] text-white/50">
                {MODES.find((m) => m.id === mode)?.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
