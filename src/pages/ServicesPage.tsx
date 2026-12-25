import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link, usePageMeta } from '../components/RouterContext';
import { ServiceIcon } from '../components/ServiceIcon';
import { ProjectStage3D, Reveal, TiltCard3D } from '../components/Spatial3D';
import { SELECTED_PROJECTS } from '../config/siteConfig';
import {
  PUBLISHED_SERVICES,
  SERVICE_NEED_CATEGORIES,
  UPCOMING_SERVICES,
  type ServiceNeedCategoryId,
} from '../config/servicesData';

type FilterOption = 'all' | ServiceNeedCategoryId;

export function ServicesPage() {
  usePageMeta(
    'Services — Practical Technology & Software Engineering',
    'Explore how NEXAARTH builds modern websites, custom applications, clean data platforms, automation workflows, and dependable technical support.'
  );

  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('all');

  const filteredServices =
    selectedCategory === 'all'
      ? PUBLISHED_SERVICES
      : PUBLISHED_SERVICES.filter((service) => service.needCategory === selectedCategory);

  return (
    <div className="bg-[#FFFFFF] text-[#1E293B]">
      {/* Primary Navy Header */}
      <section className="navy-band bg-tech-grid text-white border-b border-[#172554]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#22D3EE] mb-3">
              Capabilities &amp; Services
            </p>
            <h1
              className="font-display font-bold text-white leading-[1.1] max-w-3xl"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)' }}
            >
              Practical technology services built around real operational needs.
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#CBD5E1] max-w-[62ch]">
              Browse by the outcome you need—and if you are unsure where to begin, share your
              workflow challenge and we will map the right technical path together.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filterable Active Services (#FFFFFF Neutral) */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col gap-4 mb-10">
            <div
              role="group"
              aria-label="Filter services by what you need"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  selectedCategory === 'all'
                    ? 'bg-[#3B82F6] text-white border-[#3B82F6] font-semibold'
                    : 'bg-[#F1F5F9] text-[#1E293B] border-[#E2E8F0] hover:border-[#3B82F6] hover:text-[#3B82F6]'
                }`}
              >
                All Services
              </button>
              {SERVICE_NEED_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#3B82F6] text-white border-[#3B82F6] font-semibold'
                        : 'bg-[#F1F5F9] text-[#1E293B] border-[#E2E8F0] hover:border-[#3B82F6] hover:text-[#3B82F6]'
                    }`}
                  >
                    {category.title}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-xs text-[#64748B] tabular-nums">
              Showing {filteredServices.length} of {PUBLISHED_SERVICES.length} available services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredServices.map((service, idx) => (
              <Reveal key={service.id} delay={(idx % 2) * 0.05} className="h-full">
                <TiltCard3D
                  maxTilt={3}
                  tone="light"
                  className="h-full p-7 sm:p-8 rounded-xl surface-card hover:border-[#3B82F6]/50 transition-colors group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#3B82F6]/25 text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white transition-colors">
                        <ServiceIcon name={service.icon} className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xs text-[#64748B]">
                        {service.needCategoryLabel} · {service.availabilityLabel}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-[#0B1120] mb-3">
                      {String(idx + 1).padStart(2, '0')}. {service.title}
                    </h2>

                    <p className="text-[15px] leading-relaxed text-[#475569] mb-5">
                      {service.whatItIs}
                    </p>

                    <div className="pt-4 border-t border-[#E2E8F0] mb-5">
                      <p className="text-xs font-semibold text-[#0B1120] mb-1">
                        Problem addressed
                      </p>
                      <p className="text-sm leading-relaxed text-[#475569]">
                        {service.problemSolved}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E2E8F0]">
                      <p className="text-xs font-semibold text-[#0B1120] mb-2.5">
                        Key deliverables
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-[#1E293B]">
                        {service.includedItems.slice(0, 6).map((item) => (
                          <li key={item} className="flex items-baseline gap-2">
                            <span className="text-[#3B82F6]" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1120] hover:text-[#3B82F6] transition-colors whitespace-nowrap"
                    >
                      Read specification
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/contact?service=${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors whitespace-nowrap"
                    >
                      Discuss project
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Standalone Services (#F1F5F9 Section Neutral) */}
      {UPCOMING_SERVICES.length > 0 && (
        <section className="py-14 sm:py-20 bg-[#F1F5F9] border-b border-[#E2E8F0]">
          <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
            <Reveal className="max-w-2xl mb-9">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
                Expanding capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
                Coming soon as standalone tracks
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
                Both areas below are already integrated inside the platforms we build today, and
                will launch as standalone tracks once fully standardised.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {UPCOMING_SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="p-7 rounded-xl surface-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#EFF6FF] border border-[#3B82F6]/20 text-[#3B82F6]">
                        <ServiceIcon name={service.icon} className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-xs text-[#64748B]">
                        {service.needCategoryLabel} · {service.availabilityLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B1120] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-sm font-semibold text-[#0B1120] hover:text-[#3B82F6] transition-colors"
                    >
                      View details
                    </Link>
                    <Link
                      to={`/contact?service=${service.slug}`}
                      className="text-sm font-medium text-[#3B82F6] hover:text-[#172554] transition-colors"
                    >
                      Enquire
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Real Examples of Our Work (#FFFFFF Neutral) */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-9">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
              Selected work
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
              Websites and applications built for real organisations
            </h2>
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
                    <p className="mt-5 font-mono text-xs text-[#64748B] mb-2">
                      <span className="text-[#3B82F6]">{project.category}</span> ·{' '}
                      {project.projectType}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0B1120] mb-2.5">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">{project.summary}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors"
                      >
                        {project.liveUrlLabel ?? 'Visit website'}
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
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Navy CTA */}
      <section className="py-14 sm:py-20 navy-band text-white">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Not sure which track fits your organisation?
            </h2>
            <p className="mt-2.5 text-base text-[#CBD5E1]">
              Share the everyday workflow slowing your team down, and we will outline the cleanest
              technical plan together.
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
