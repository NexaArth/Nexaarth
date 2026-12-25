import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Handshake,
  HeartHandshake,
  Layers,
  Leaf,
  Lightbulb,
  MessageCircle,
  SearchCheck,
  ShieldCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { Link, usePageMeta } from '../components/RouterContext';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { Hero3DScene } from '../components/Hero3DScene';
import { ProjectStage3D, Reveal, TiltCard3D } from '../components/Spatial3D';
import {
  FOUR_STEP_WORKING_STYLE,
  ORGANISATION_SUPPORT_EXAMPLES,
  SELECTED_PROJECTS,
  SITE_CONFIG,
} from '../config/siteConfig';
import {
  PROBLEMS_WE_SOLVE,
  SERVICE_NEED_CATEGORIES,
} from '../config/servicesData';
import { PRODUCT_INITIATIVES } from '../config/productsData';

const STEP_ICONS = [MessageCircle, SearchCheck, Wrench, HeartHandshake] as const;

const HERO_VALUE_PILLARS = [
  { icon: Handshake, label: 'Collaborative Approach' },
  { icon: ShieldCheck, label: 'Reliable Support' },
  { icon: Lightbulb, label: 'Practical Solutions' },
  { icon: Users, label: 'Inclusive for All' },
  { icon: Leaf, label: 'Built to Last' },
] as const;

const WHY_COMPARE_ROWS = [
  {
    typical: 'Technical jargon that leaves teams unsure what they are approving',
    nexaarth: 'Plain, honest language—every architecture choice explained clearly first',
  },
  {
    typical: 'Oversized all-at-once scopes designed only for enterprise budgets',
    nexaarth: 'Phased engineering—solve the biggest bottleneck first and scale calmly',
  },
  {
    typical: 'Disappearing after launch with confusing handover files',
    nexaarth: 'Guided walkthroughs, full ownership, and reliable ongoing support',
  },
  {
    typical: 'Generic templates forced onto completely different organisations',
    nexaarth: 'We understand your real daily workflow first, then build what fits',
  },
] as const;

const FEATURED_PRODUCT_IDS = [
  'business-operations-suite',
  'project-delivery-tracker',
  'structured-data-collection',
] as const;

export function HomePage() {
  usePageMeta(
    'NEXAARTH — Modern Technology & Practical Engineering for Organisations',
    'Whether you run an organisation, manage an institution, or have an idea to bring to life, NEXAARTH builds clean websites, custom software, and reliable digital systems.'
  );

  const [selectedProblemId, setSelectedProblemId] = useState(PROBLEMS_WE_SOLVE[0].id);
  const activeProblem =
    PROBLEMS_WE_SOLVE.find((item) => item.id === selectedProblemId) ?? PROBLEMS_WE_SOLVE[0];

  const featuredProducts = FEATURED_PRODUCT_IDS.map((id) =>
    PRODUCT_INITIATIVES.find((item) => item.id === id)
  ).filter((item): item is (typeof PRODUCT_INITIATIVES)[number] => Boolean(item));

  return (
    <div className="bg-[#FFFFFF] text-[#1E293B]">
      {/* 1. PRIMARY NAVY 3D HERO (30% Primary Anchor) */}
      <section className="relative overflow-hidden navy-band bg-tech-grid text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 55% at 72% 40%, rgba(59,130,246,0.2), transparent 68%), radial-gradient(ellipse 42% 38% at 15% 16%, rgba(34,211,238,0.12), transparent 65%)',
          }}
        />

        <div className="relative max-w-[1220px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 lg:pr-2"
            >
              <p className="font-mono text-xs tracking-[0.14em] text-[#22D3EE] mb-5">
                Technology Partner · Services &amp; Software Products
              </p>

              <h1
                className="font-display font-bold text-white leading-[1.06] tracking-[-0.03em]"
                style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4rem)' }}
              >
                Technology that makes your work{' '}
                <span className="text-[#22D3EE]">easier</span>.
              </h1>

              <p className="mt-6 text-base sm:text-[17.5px] leading-[1.68] text-[#CBD5E1] max-w-[50ch]">
                Whether you run an organisation, manage a growing institution, or have an idea you
                want to bring to life, we design and build clean websites, software, and practical
                digital systems.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-all duration-150 hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(59,130,246,0.35)] whitespace-nowrap shrink-0"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/#how-we-can-help"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/8 hover:bg-white/14 border border-white/18 rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <span>See How We Can Help</span>
                  <ArrowUpRight className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                </Link>
              </div>

              {/* Dual-Track Strategic Line */}
              <div className="mt-9 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-[13px] text-[#CBD5E1]">
                <span className="inline-flex items-center gap-2 font-medium text-white">
                  <Compass className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                  Practical Technology Services Today
                </span>
                <span className="inline-flex items-center gap-2 font-medium text-white">
                  <Layers className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                  Focused Software Products Ahead
                </span>
              </div>
            </motion.div>

            {/* Right Interactive Three.js Precision Tech Sculpture */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <Hero3DScene />
            </motion.div>
          </div>

          {/* Crisp Hairline 5-Pillar Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 rounded-xl bg-[#0B1120]/85 border border-white/12 px-5 py-4"
          >
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-4 gap-x-4 lg:gap-x-0 lg:divide-x lg:divide-white/12">
              {HERO_VALUE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li
                    key={pillar.label}
                    className="flex items-center justify-start lg:justify-center gap-2.5 lg:px-4"
                  >
                    <Icon
                      className="w-4 h-4 text-[#22D3EE] shrink-0 stroke-[1.8]"
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-[13px] font-medium text-white whitespace-nowrap">
                      {pillar.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 2. EVERYDAY CHALLENGES INTERACTIVE EXPLORER (60% Neutral #FFFFFF) */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl mb-12">
            <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#3B82F6] mb-3">
              01 · Problems we solve
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
              Technology can feel complicated. It doesn&apos;t have to be.
            </h2>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#475569]">
              Many organisations manage critical work with limited technical bandwidth. Records stay
              scattered, reports take hours, and manual tasks slow teams down. Select a challenge
              below to see the direct technical path forward.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div
              role="tablist"
              aria-label="Everyday organisational challenges"
              aria-orientation="vertical"
              className="lg:col-span-5 flex flex-col divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl bg-[#F1F5F9] overflow-hidden"
            >
              {PROBLEMS_WE_SOLVE.map((item, idx) => {
                const isSelected = item.id === activeProblem.id;
                return (
                  <button
                    key={item.id}
                    id={`challenge-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`challenge-panel-${item.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedProblemId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        const next = PROBLEMS_WE_SOLVE[(idx + 1) % PROBLEMS_WE_SOLVE.length];
                        setSelectedProblemId(next.id);
                        document.getElementById(`challenge-tab-${next.id}`)?.focus();
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        const prev =
                          PROBLEMS_WE_SOLVE[
                            (idx - 1 + PROBLEMS_WE_SOLVE.length) % PROBLEMS_WE_SOLVE.length
                          ];
                        setSelectedProblemId(prev.id);
                        document.getElementById(`challenge-tab-${prev.id}`)?.focus();
                      }
                    }}
                    className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#0B1120] text-white'
                        : 'bg-transparent text-[#1E293B] hover:bg-white/80'
                    }`}
                  >
                    <span className="flex items-baseline gap-3 text-sm font-medium">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isSelected ? 'text-[#22D3EE]' : 'text-[#64748B]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.challenge}</span>
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        isSelected ? 'text-[#22D3EE] translate-x-0.5' : 'text-[#94A3B8]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div
              id={`challenge-panel-${activeProblem.id}`}
              role="tabpanel"
              aria-labelledby={`challenge-tab-${activeProblem.id}`}
              className="lg:col-span-7 flex flex-col justify-between p-7 sm:p-10 rounded-xl surface-card-elevated"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProblem.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#64748B] mb-2">
                      Challenge context
                    </p>
                    <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#0B1120]">
                      {activeProblem.challenge}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#475569]">
                      {activeProblem.everydayReality}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[#E2E8F0] space-y-2.5">
                    <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3B82F6]">
                      Practical solution
                    </p>
                    <h4 className="font-display text-xl font-bold text-[#0B1120]">
                      {activeProblem.simpleSolutionTitle}
                    </h4>
                    <p className="text-base leading-relaxed text-[#1E293B]">
                      {activeProblem.simpleSolution}
                    </p>
                  </div>

                  <div className="p-5 rounded-lg bg-[#F1F5F9] border border-[#3B82F6]/25">
                    <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3B82F6] mb-1">
                      Operational impact
                    </p>
                    <p className="text-sm sm:text-[15px] font-semibold text-[#0B1120]">
                      {activeProblem.howItFeels}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#475569]">
                  Track:{' '}
                  <strong className="font-semibold text-[#0B1120]">
                    {activeProblem.serviceLabel}
                  </strong>
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to={`/services/${activeProblem.serviceSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors whitespace-nowrap"
                  >
                    See guide
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/contact?service=${activeProblem.serviceSlug}`}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Discuss this
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. CORE CAPABILITIES (60% Section Neutral #F1F5F9) */}
      <section
        id="how-we-can-help"
        className="scroll-mt-20 py-16 sm:py-24 bg-[#F1F5F9] bg-light-grid border-b border-[#E2E8F0]"
      >
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-3">
                02 · Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
                Practical engineering organised around what you actually need.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors whitespace-nowrap shrink-0"
            >
              View all services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {SERVICE_NEED_CATEGORIES.map((category, idx) => {
              const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <Reveal key={category.id} delay={idx * 0.04} className={`${spanClass} h-full`}>
                  <TiltCard3D
                    tone="light"
                    className="h-full p-7 rounded-xl surface-card hover:border-[#3B82F6]/50 transition-colors group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#3B82F6]/25 text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white transition-colors duration-200">
                          <ServiceIcon name={category.icon} className="w-5 h-5" />
                        </span>
                        <span className="font-mono text-xs text-[#64748B] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1120] mb-2">
                        {category.title}
                      </h3>
                      <p className="text-sm text-[#475569] mb-5">{category.subtitle}</p>

                      <div className="space-y-3.5 text-sm leading-relaxed text-[#475569]">
                        <div>
                          <p className="text-xs font-semibold text-[#0B1120] mb-0.5">
                            What it solves
                          </p>
                          <p>{category.problemSolved}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#0B1120] mb-0.5">
                            How we build it
                          </p>
                          <p>{category.howItHelps}</p>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                        <p className="text-xs text-[#64748B] leading-relaxed">
                          {category.items.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                      <Link
                        to={`/services/${category.primaryServiceSlug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors"
                      >
                        Explore capability
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </TiltCard3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. REAL PROJECTS WITH NAVY 3D DEVICE STAGES (60% Neutral #FFFFFF) */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-3">
                03 · Selected work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
                Real systems built with precision and clarity.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Live public websites and tailored organisational applications—verified work with
                zero inflated claims.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors whitespace-nowrap shrink-0"
            >
              Start a project
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SELECTED_PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.06} className="h-full">
                <TiltCard3D
                  maxTilt={3.5}
                  tone="light"
                  className="h-full p-6 sm:p-7 rounded-2xl surface-card-elevated hover:border-[#3B82F6]/50 transition-colors group"
                >
                  <div>
                    <ProjectStage3D
                      variant={project.liveUrl ? 'website' : 'app'}
                      label={project.liveUrl ? 'justicehubsociety.org' : 'Daily Workflows'}
                    />

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] mb-3">
                      <span className="font-mono text-[#3B82F6]">
                        {String(idx + 1).padStart(2, '0')} · {project.category}
                      </span>
                      <span>{project.projectType}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#0B1120] mb-3">
                      {project.title}
                    </h3>

                    <p className="text-[15px] leading-relaxed text-[#475569] mb-6">
                      {project.summary}
                    </p>

                    <div className="pt-5 border-t border-[#E2E8F0]">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#64748B] mb-2.5">
                        Deliverables
                      </p>
                      <ul className="space-y-2 text-sm text-[#1E293B]">
                        {project.whatWeBuilt.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors"
                      >
                        {project.liveUrlLabel ?? 'Visit live website'}
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        to={`/contact?service=mobile-application-development&topic=${encodeURIComponent(project.demoRequestTopic ?? project.title)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors"
                      >
                        Request app walkthrough
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    )}

                    <Link
                      to="/contact"
                      className="text-xs font-medium text-[#64748B] hover:text-[#0B1120] transition-colors"
                    >
                      Need something similar?
                    </Link>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ARCHITECTURAL 3D SYSTEM SHOWCASE (30% Primary Navy Spotlight Band) */}
      <section className="py-16 sm:py-24 navy-band bg-tech-grid text-white">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#3B82F6]/30 bg-[#0B1120] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.65)]">
                <ResilientImage
                  src={SITE_CONFIG.assets.orgSupport}
                  alt="Precision 3D architectural glass and dark titanium modular system core with optical fibers"
                  fallbackTitle="SYSTEMS ARCHITECTURE"
                  className="w-full h-auto aspect-[4/3] object-cover"
                />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                Every organisation has distinct workflows. We architect modular, maintainable
                systems built cleanly around how your people work.
              </p>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#22D3EE] mb-3">
                04 · Built for real operations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Engineered for teams without massive IT departments.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                Whether you run a non-profit, an educational institution, a social enterprise, or a
                growing business, your software should stay fast, clear, and easy to manage.
              </p>

              <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ORGANISATION_SUPPORT_EXAMPLES.map((item) => (
                  <li
                    key={item.title}
                    className="p-4 rounded-xl bg-[#0B1120]/70 border border-white/12 hover:border-[#22D3EE]/45 transition-colors"
                  >
                    <div className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#22D3EE] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-sm font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#CBD5E1]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. WHY NEXAARTH — GROUNDED COMPARISON (60% Section Neutral #F1F5F9) */}
      <section className="py-16 sm:py-24 bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-3">
                05 · Why NEXAARTH
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
                You don&apos;t need to be a technical expert to build modern software.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                Tell us what takes too long or what you want to launch. We translate operational
                goals into clear architecture, realistic milestones, and dependable code.
              </p>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shadow-[0_8px_20px_rgba(59,130,246,0.28)]"
                >
                  Let&apos;s Talk About Your Idea
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.07} className="lg:col-span-7">
              <div className="rounded-2xl surface-card-elevated overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-[#E2E8F0] bg-[#0B1120]">
                  <div className="px-6 py-3.5 font-mono text-xs text-[#94A3B8]">
                    Common friction elsewhere
                  </div>
                  <div className="px-6 py-3.5 font-mono text-xs text-[#22D3EE] sm:border-l border-white/12">
                    The NEXAARTH standard
                  </div>
                </div>
                <div className="divide-y divide-[#E2E8F0] bg-[#FFFFFF]">
                  {WHY_COMPARE_ROWS.map((row) => (
                    <div key={row.nexaarth} className="grid grid-cols-1 sm:grid-cols-2">
                      <div className="px-6 py-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#64748B]">
                        <X
                          className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{row.typical}</span>
                      </div>
                      <div className="px-6 py-4 sm:border-l border-[#E2E8F0] bg-[#EFF6FF]/65 flex items-start gap-2.5 text-sm font-medium leading-relaxed text-[#0B1120]">
                        <Check
                          className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{row.nexaarth}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. PRODUCT R&D TRACK (60% Neutral #FFFFFF) */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] bg-light-dots border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-3">
                06 · Product innovation
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
                Hands-on services today. Focused software products for tomorrow.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Alongside client delivery, we actively research reusable software platforms built
                around real recurring challenges—shared openly with honest development status.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1120] bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Explore roadmap
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.06} className="h-full">
                <TiltCard3D
                  maxTilt={3.5}
                  tone="light"
                  className="h-full p-6 sm:p-7 rounded-xl surface-card hover:border-[#3B82F6]/50 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs mb-4">
                      <span className="text-[#475569]">{product.category}</span>
                      <span className="font-mono text-[#3B82F6] font-medium">
                        {product.status}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0B1120] mb-3">
                      {product.name}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#475569] mb-5">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0]">
                    <Link
                      to={`/products?focus=${product.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors"
                    >
                      View specification
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FOUR-STEP PROCESS (60% Section Neutral #F1F5F9) */}
      <section className="py-16 sm:py-24 bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-3">
                07 · Process
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
                Four structured steps, from first call to launch.
              </h2>
            </div>
            <Link
              to="/approach"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors whitespace-nowrap shrink-0"
            >
              Read full process
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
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
                      <div className="flex items-center justify-between mb-5">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#3B82F6]/25 text-[#3B82F6]">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-medium text-[#64748B] tabular-nums">
                          {step.step}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0B1120] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm font-medium text-[#1E293B] mb-2">{step.summary}</p>
                      <p className="text-xs leading-relaxed text-[#475569]">{step.detail}</p>
                    </div>
                  </TiltCard3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL CONVERSION CTA (30% Primary Navy Card on #FFFFFF) */}
      <section className="bg-[#FFFFFF]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <Reveal className="relative overflow-hidden p-8 sm:p-12 lg:p-14 rounded-2xl navy-band bg-tech-grid text-white shadow-[0_30px_70px_-28px_rgba(11,17,32,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(34,211,238,0.2), rgba(59,130,246,0) 70%)',
              }}
            />
            <div className="relative max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#22D3EE] mb-4">
                Start a conversation
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
                You bring the idea or the challenge. We will build the technology.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#CBD5E1] max-w-[58ch]">
                Tell us what you are trying to launch, streamline, or fix. Even without a technical
                specification, we will help you map the cleanest way forward.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shadow-[0_8px_24px_rgba(59,130,246,0.35)]"
                >
                  Start Something Together
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/8 border border-white/18 hover:bg-white/14 rounded-lg transition-colors whitespace-nowrap"
                >
                  About NEXAARTH
                </Link>
              </div>

              <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#CBD5E1]">
                <span>Direct contact:</span>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="font-medium text-white hover:text-[#22D3EE] transition-colors"
                >
                  {SITE_CONFIG.contact.emailValue}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="font-medium text-white hover:text-[#22D3EE] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.contact.phoneValue}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
