import { ArrowRight } from 'lucide-react';
import { Link, usePageMeta } from '../components/RouterContext';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal, TiltCard3D } from '../components/Spatial3D';
import {
  CORE_BELIEFS,
  FOUR_STEP_WORKING_STYLE,
  SITE_CONFIG,
} from '../config/siteConfig';

export function AboutPage() {
  usePageMeta(
    'About NEXAARTH — Modern, Practical Technology Partner',
    'Learn why NEXAARTH exists, how we engineer practical solutions for organisations and growing teams, and the focused software products we are shaping.'
  );

  return (
    <div className="bg-[#FFFFFF] text-[#1E293B]">
      {/* Primary Navy Header */}
      <section className="navy-band bg-tech-grid text-white border-b border-[#172554]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#22D3EE] mb-3">
              About NEXAARTH
            </p>
            <h1
              className="font-display font-bold text-white leading-[1.1] max-w-3xl"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.3rem)' }}
            >
              Engineering clear, dependable technology without unnecessary complexity.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#CBD5E1] max-w-[62ch]">
              NEXAARTH is built around a straightforward principle: technology should solve real
              operational problems cleanly—not overwhelm the people who rely on it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why We Started (#FFFFFF Neutral) */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6]">
                Why we started
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
                Modern engineering standards, accessible to ambitious teams.
              </h2>
              <p className="text-base leading-relaxed text-[#1E293B]">
                We partner with organisations, institutions, businesses, and founders who have
                ideas to build or operational bottlenecks to remove.
              </p>
              <p className="text-base leading-relaxed text-[#475569]">
                Many growing teams do vital work yet get stuck between generic templates that
                never fit and oversized IT consultancies built only for enterprise budgets.
              </p>
              <p className="text-base leading-relaxed text-[#475569]">
                Our approach starts with listening carefully, understanding daily workflows, and
                choosing the right technology stack so the final product feels fast, intuitive, and
                maintainable long term.
              </p>
            </Reveal>

            <Reveal delay={0.07} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#0B1120] shadow-[0_24px_60px_-24px_rgba(11,17,32,0.28)]">
                <ResilientImage
                  src={SITE_CONFIG.assets.heroTeam}
                  alt="Minimalist architectural technology studio workspace with concrete walls and glass facade"
                  fallbackTitle="NEXAARTH STUDIO"
                  className="w-full h-auto aspect-[4/3] object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Beliefs (#F1F5F9 Section Neutral) */}
      <section className="py-16 sm:py-24 bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-3">
                Core principles
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
                Standards that guide every build.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Honest communication, clean architecture, and practical decisions at every stage.
              </p>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-8 divide-y divide-[#CBD5E1] border-t border-b border-[#CBD5E1]">
              {CORE_BELIEFS.map((belief) => (
                <div
                  key={belief.index}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono text-sm font-medium text-[#3B82F6] tabular-nums">
                      {belief.index}.
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#0B1120]">
                      {belief.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-[15px] leading-relaxed text-[#475569]">
                    {belief.description}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Execution Steps (#FFFFFF Neutral) */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
              Execution
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
              Structured, transparent, step by step
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FOUR_STEP_WORKING_STYLE.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.05} className="h-full">
                <TiltCard3D
                  maxTilt={3.5}
                  tone="light"
                  className="h-full p-6 rounded-xl surface-card-muted hover:border-[#3B82F6]/50 transition-colors"
                >
                  <div>
                    <span className="block font-mono text-xs font-medium text-[#3B82F6] tabular-nums mb-2">
                      {step.step}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#0B1120] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">{step.summary}</p>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Long-Term Direction (#F1F5F9 Section Neutral) */}
      <section className="py-16 sm:py-20 bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6]">
              Long-term direction
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120] leading-tight">
              Delivering practical services today while developing independent software products.
            </h2>
            <p className="text-base leading-relaxed text-[#475569]">
              Client partnerships keep us grounded in real-world problems—shaping the SaaS, data,
              and workflow tools we are quietly building on our internal product roadmap.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1120] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#3B82F6] hover:text-[#3B82F6] rounded-lg transition-colors whitespace-nowrap"
            >
              View roadmap
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Navy CTA */}
      <section className="py-16 navy-band text-white">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Have a project or idea to discuss?
            </h2>
            <p className="mt-2.5 text-base text-[#CBD5E1]">
              Reach out anytime to map out practical next steps.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-[0_8px_20px_rgba(59,130,246,0.32)]"
          >
            Start Something Together
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
