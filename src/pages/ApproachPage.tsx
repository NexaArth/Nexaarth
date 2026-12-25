import {
  ArrowRight,
  HeartHandshake,
  MessageCircle,
  SearchCheck,
  Wrench,
} from 'lucide-react';
import { Link, usePageMeta } from '../components/RouterContext';
import { Reveal, TiltCard3D } from '../components/Spatial3D';
import {
  FOUR_STEP_WORKING_STYLE,
  SEVEN_STEP_APPROACH,
} from '../config/siteConfig';

const STEP_ICONS = [MessageCircle, SearchCheck, Wrench, HeartHandshake] as const;

export function ApproachPage() {
  usePageMeta(
    'Our Approach — Clear, Structured & Step by Step',
    'See how NEXAARTH works with organisations, institutions, and founders from initial discovery through build, deployment, and ongoing support.'
  );

  return (
    <div className="bg-[#FFFFFF] text-[#1E293B]">
      {/* Primary Navy Header */}
      <section className="navy-band bg-tech-grid text-white border-b border-[#172554]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#22D3EE] mb-3">
              Our Approach
            </p>
            <h1
              className="font-display font-bold text-white leading-[1.1] max-w-3xl"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)' }}
            >
              Clear engineering steps, honest trade-offs, zero technical pressure.
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#CBD5E1] max-w-[62ch]">
              We understand the problem before we write code, explain every option clearly, and
              deliver in calm, verifiable milestones.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Four-Phase Overview (#F1F5F9 Section Neutral) */}
      <section className="py-14 sm:py-20 bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
              Overview
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
              Four-phase working model
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FOUR_STEP_WORKING_STYLE.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <Reveal key={step.step} delay={idx * 0.05} className="h-full">
                  <TiltCard3D
                    maxTilt={3.5}
                    tone="light"
                    className="h-full p-6 rounded-xl surface-card hover:border-[#3B82F6]/50 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#3B82F6]/25 text-[#3B82F6]">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs text-[#64748B] tabular-nums">
                          {step.step}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0B1120] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">{step.summary}</p>
                    </div>
                  </TiltCard3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Seven-Step Lifecycle (#FFFFFF Neutral) */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
              Project lifecycle
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
              What building together looks like from day one.
            </h2>
          </Reveal>

          <ol className="space-y-4">
            {SEVEN_STEP_APPROACH.map((stage, idx) => (
              <li key={stage.step}>
                <Reveal delay={Math.min(idx * 0.03, 0.18)}>
                  <div className="p-6 sm:p-8 rounded-xl surface-card hover:border-[#3B82F6]/45 transition-colors grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8">
                    <div className="lg:col-span-4">
                      <div className="flex items-baseline gap-3 mb-1.5">
                        <span className="font-mono text-base font-medium text-[#3B82F6] tabular-nums">
                          {stage.step}.
                        </span>
                        <h3 className="font-display text-xl font-bold text-[#0B1120]">
                          {stage.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#64748B]">{stage.focus}</p>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="text-[15px] leading-relaxed text-[#1E293B]">
                        {stage.description}
                      </p>
                    </div>

                    <div className="lg:col-span-3 pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-[#E2E8F0]">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#3B82F6] mb-1">
                        Sync checkpoint
                      </p>
                      <p className="text-sm leading-relaxed text-[#475569]">
                        {stage.feedbackLoop}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Navy CTA */}
      <section className="py-16 navy-band text-white">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Ready to map your first phase?
            </h2>
            <p className="mt-2.5 text-base text-[#CBD5E1]">
              No technical brief required—start with the problem you want solved.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-[0_8px_20px_rgba(59,130,246,0.32)]"
          >
            Let&apos;s Talk
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
