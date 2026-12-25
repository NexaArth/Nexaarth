import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Check, Globe, Layers, Smartphone } from 'lucide-react';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  tone?: 'light' | 'dark';
}

/**
 * Hardware-accelerated 3D perspective tilt card with subtle cursor specular sheen.
 * Automatically degrades cleanly on touch devices and prefers-reduced-motion.
 */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 4,
  tone = 'light',
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)'
  );
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(pointer: coarse)').matches)
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;

    setTransform(
      `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0,-3px,0)`
    );
    setGlow({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)');
    setGlow((prev) => ({ ...prev, opacity: 0 }));
  };

  const glowColor =
    tone === 'dark' ? 'rgba(34,211,238,0.13)' : 'rgba(59,130,246,0.085)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(360px circle at ${glow.x}% ${glow.y}%, ${glowColor}, transparent 62%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ProjectStage3DProps {
  variant: 'website' | 'app';
  label: string;
}

/**
 * High-contrast #0B1120 / #172554 navy 3D isometric device showcase with #3B82F6 & #22D3EE highlights.
 */
export function ProjectStage3D({ variant, label }: ProjectStage3DProps) {
  if (variant === 'website') {
    return (
      <div
        aria-hidden="true"
        className="relative h-[230px] sm:h-[250px] rounded-xl overflow-hidden bg-gradient-to-br from-[#0B1120] via-[#101C3D] to-[#172554] border border-[#1E3A8A]/40 p-5 flex items-center justify-center"
      >
        <div
          className="absolute inset-0 opacity-28"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(34,211,238,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.16) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(59,130,246,0.28), transparent 65%)',
          }}
        />

        {/* Tilted Navy Glass Browser Frame */}
        <div
          className="relative w-[88%] max-w-[360px] rounded-xl bg-[#0B1120]/95 border border-white/15 shadow-[0_28px_56px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:-translate-y-1.5"
          style={{
            transform: 'perspective(960px) rotateX(10deg) rotateY(-10deg) rotateZ(0.8deg)',
          }}
        >
          <div className="px-3.5 py-2 border-b border-white/10 flex items-center justify-between gap-2 bg-[#111B33] rounded-t-xl">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/25" />
              <span className="w-2 h-2 rounded-full bg-white/25" />
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#0B1120] border border-[#3B82F6]/30 font-mono text-[10px] text-[#CBD5E1] truncate">
              <Globe className="w-2.5 h-2.5 text-[#22D3EE] shrink-0" />
              <span className="truncate">{label}</span>
            </div>
            <span className="w-4" />
          </div>

          <div className="p-4 space-y-3">
            <div className="p-3 rounded-lg bg-[#172554]/65 border border-[#3B82F6]/35">
              <div className="h-1.5 w-16 rounded-full bg-[#22D3EE] mb-2" />
              <div className="h-2.5 w-48 rounded-full bg-white/85 mb-1.5" />
              <div className="h-1.5 w-32 rounded-full bg-white/35" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-12 rounded-lg bg-[#111B33] border border-white/10 p-2">
                <div className="h-1.5 w-8 rounded-full bg-[#3B82F6] mb-2" />
                <div className="h-1.5 w-12 rounded-full bg-white/25" />
              </div>
              <div className="h-12 rounded-lg bg-[#111B33] border border-white/10 p-2">
                <div className="h-1.5 w-8 rounded-full bg-[#22D3EE] mb-2" />
                <div className="h-1.5 w-12 rounded-full bg-white/25" />
              </div>
              <div className="h-12 rounded-lg bg-[#111B33] border border-white/10 p-2">
                <div className="h-1.5 w-8 rounded-full bg-white/60 mb-2" />
                <div className="h-1.5 w-12 rounded-full bg-white/25" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Companion Frame */}
        <div
          className="hidden sm:block absolute right-5 bottom-4 w-[82px] rounded-xl bg-[#0B1120] border border-[#3B82F6]/35 shadow-[0_20px_40px_rgba(0,0,0,0.62)] p-2 transition-transform duration-300 group-hover:-translate-y-2"
          style={{
            transform: 'perspective(900px) rotateX(6deg) rotateY(-12deg)',
          }}
        >
          <div className="w-6 h-1 rounded-full bg-white/25 mx-auto mb-2" />
          <div className="h-9 rounded-md bg-[#3B82F6]/25 border border-[#22D3EE]/40 mb-1.5" />
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-full bg-white/30" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#22D3EE]/70" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative h-[230px] sm:h-[250px] rounded-xl overflow-hidden bg-gradient-to-br from-[#0B1120] via-[#132048] to-[#172554] border border-[#1E3A8A]/40 p-5 flex items-center justify-center"
    >
      <div
        className="absolute inset-0 opacity-28"
        style={{
          backgroundImage: 'radial-gradient(rgba(34,211,238,0.42) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 55% 48%, rgba(34,211,238,0.18), transparent 60%)',
        }}
      />

      <div
        className="relative flex items-center gap-4"
        style={{
          transform: 'perspective(950px) rotateX(8deg) rotateY(10deg)',
        }}
      >
        {/* Sleek Navy App Frame */}
        <div className="w-[130px] rounded-[18px] bg-[#0B1120] border border-white/15 shadow-[0_28px_52px_rgba(0,0,0,0.58)] p-2.5 transition-transform duration-300 group-hover:-translate-y-2">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1 font-mono text-[9px] text-[#22D3EE]">
              <Smartphone className="w-2.5 h-2.5" />
              APP
            </span>
            <span className="w-5 h-1 rounded-full bg-white/25" />
          </div>
          <div className="space-y-1.5">
            <div className="p-2 rounded-lg bg-[#3B82F6]/22 border border-[#3B82F6]/45">
              <div className="h-1.5 w-12 rounded-full bg-[#22D3EE] mb-1.5" />
              <div className="h-1.5 w-16 rounded-full bg-white/40" />
            </div>
            {[0, 1].map((row) => (
              <div
                key={row}
                className="p-1.5 rounded-lg bg-[#111B33] border border-white/10 flex items-center gap-1.5"
              >
                <span className="w-3.5 h-3.5 rounded bg-[#3B82F6]/25 text-[#22D3EE] inline-flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5" />
                </span>
                <div className="flex-1 space-y-1">
                  <div className="h-1.5 w-14 rounded-full bg-white/65" />
                  <div className="h-1 w-10 rounded-full bg-white/25" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Synced Navy Operations Card */}
        <div className="hidden sm:block w-[166px] rounded-xl bg-[#0B1120]/95 border border-[#3B82F6]/30 shadow-[0_22px_44px_rgba(0,0,0,0.55)] p-3.5 space-y-3 transition-transform duration-300 group-hover:-translate-y-1">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-white">
            <Layers className="w-3 h-3 text-[#22D3EE]" />
            <span>{label}</span>
          </div>
          <div className="space-y-2">
            <div className="h-1.5 w-full rounded-full bg-white/12 overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-[#3B82F6]" />
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/12 overflow-hidden">
              <div className="h-full w-3/5 rounded-full bg-[#22D3EE]" />
            </div>
          </div>
          <div className="pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[9px] text-[#94A3B8]">
            <span>Workflow sync</span>
            <span className="text-[#22D3EE]">Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}
