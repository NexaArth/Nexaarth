import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Link, usePageMeta } from '../components/RouterContext';
import { ServiceIcon } from '../components/ServiceIcon';
import { getServiceBySlug, PUBLISHED_SERVICES } from '../config/servicesData';

interface ServiceDetailPageProps {
  slug: string;
}

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const service = getServiceBySlug(slug);

  usePageMeta(
    service ? `${service.title} — How We Can Help` : 'Service Not Found',
    service
      ? service.shortDescription
      : 'Explore how NEXAARTH helps organisations use technology in simple ways.'
  );

  if (!service) {
    return (
      <section className="py-28 bg-[#FFFFFF]">
        <div className="max-w-[780px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#3B82F6] mb-3">
            404 · Not Found
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0B1120]">
            We couldn&apos;t find that service guide
          </h1>
          <p className="mt-4 text-base text-[#475569]">
            Take a look at all the practical ways we can help your organisation below.
          </p>
          <div className="mt-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Services
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const otherServices = PUBLISHED_SERVICES.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-[#FFFFFF] text-[#1E293B]">
      {/* Primary Navy Header */}
      <section className="relative navy-band bg-tech-grid text-white border-b border-[#172554] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[340px] rounded-full bg-[#3B82F6]/16 blur-[110px]"
        />
        <div className="relative max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:text-white transition-colors mb-7"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Services
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.1em] text-[#22D3EE] mb-3.5">
            <span>{service.needCategoryLabel}</span>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span className="text-[#CBD5E1]">{service.availabilityLabel}</span>
          </div>

          <div className="flex items-start gap-5">
            <span className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#0B1120] border border-[#3B82F6]/40 text-[#22D3EE] shrink-0 mt-1">
              <ServiceIcon name={service.icon} className="w-6 h-6" />
            </span>
            <div>
              <h1
                className="font-display font-bold text-white leading-[1.12] tracking-[-0.02em] max-w-3xl"
                style={{ fontSize: 'clamp(1.95rem, 4vw, 3.1rem)' }}
              >
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#CBD5E1] max-w-[60ch]">
                {service.shortDescription}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Link
              to={`/contact?service=${service.slug}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors shadow-[0_8px_24px_rgba(59,130,246,0.35)] whitespace-nowrap"
            >
              Tell Us What You Need
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Plain-English 7-Part Guide (#FFFFFF Neutral) */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
                  01 · In simple words
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B1120] mb-3">
                  What this service is
                </h2>
                <p className="text-base leading-relaxed text-[#1E293B]">{service.whatItIs}</p>
              </div>

              <div className="pt-10 border-t border-[#E2E8F0]">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
                  02 · Why people ask for it
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B1120] mb-3">
                  What problem it helps solve
                </h2>
                <p className="text-base leading-relaxed text-[#475569]">{service.problemSolved}</p>
              </div>

              <div className="pt-10 border-t border-[#E2E8F0]">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
                  03 · Who it helps
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B1120] mb-4">
                  Who might need this
                </h2>
                <ul className="space-y-3">
                  {service.whoNeedsIt.map((audience) => (
                    <li
                      key={audience}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#1E293B]"
                    >
                      <Check
                        className="w-4 h-4 text-[#3B82F6] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{audience}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-10 border-t border-[#E2E8F0]">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
                  04 · What we can include
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B1120] mb-4">
                  Ways we can help
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.includedItems.map((item) => (
                    <div
                      key={item}
                      className="px-4 py-3 bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg text-sm font-medium text-[#0B1120]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-10 border-t border-[#E2E8F0]">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
                  05 · How we do it together
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B1120] mb-5">
                  Our step-by-step approach
                </h2>
                <ol className="space-y-3.5">
                  {service.approachSteps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-baseline gap-4 p-5 surface-card rounded-xl"
                    >
                      <span className="font-mono text-xs font-semibold text-[#3B82F6] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[15px] leading-relaxed text-[#1E293B]">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-10 border-t border-[#E2E8F0]">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-2">
                  06 · Everyday difference
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B1120] mb-4">
                  How this helps your team
                </h2>
                <ul className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#1E293B]"
                    >
                      <Check
                        className="w-4 h-4 text-[#3B82F6] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar: Navy Getting Started Panel */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 p-7 navy-panel text-white rounded-xl space-y-6 shadow-[0_20px_50px_-24px_rgba(11,17,32,0.45)]">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#22D3EE] mb-2">
                    07 · Getting started
                  </p>
                  <h2 className="font-display text-xl font-bold text-white">
                    How we can start together
                  </h2>
                </div>

                <ol className="space-y-4">
                  {service.startSteps.map((step, idx) => (
                    <li key={step} className="flex items-baseline gap-3 text-sm text-[#CBD5E1]">
                      <span className="font-mono text-xs font-semibold text-[#22D3EE] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="pt-5 border-t border-white/12 space-y-3">
                  <Link
                    to={`/contact?service=${service.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors"
                  >
                    Tell Us What You Need
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    You don&apos;t need any technical document—just share your situation in everyday
                    words.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Other Ways We Can Help (#F1F5F9 Section Neutral) */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0B1120] mb-7">
            Other ways we can help
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.slug}`}
                className="group p-6 surface-card hover:border-[#3B82F6]/50 rounded-xl transition-colors"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#3B82F6] mb-2.5">
                  {item.needCategoryLabel}
                </p>
                <h3 className="font-display text-lg font-bold text-[#0B1120] group-hover:text-[#3B82F6] transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
