import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Link, usePageMeta, useRouter } from '../components/RouterContext';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal, TiltCard3D } from '../components/Spatial3D';
import { SITE_CONFIG } from '../config/siteConfig';
import { PRODUCT_INITIATIVES, type ProductStatus } from '../config/productsData';

type StatusFilter = 'All' | ProductStatus;

const STATUS_FILTERS: StatusFilter[] = ['All', 'In Development', 'Coming Soon', 'Exploring'];

export function ProductsPage() {
  usePageMeta(
    'Products & Roadmap — Building Software Platforms for Tomorrow',
    'NEXAARTH is gradually designing and developing focused software tools alongside client delivery. Explore our honest early-stage roadmap.'
  );

  const { searchParams } = useRouter();
  const focusId = searchParams.get('focus');

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    focusId && PRODUCT_INITIATIVES.some((p) => p.id === focusId)
      ? focusId
      : PRODUCT_INITIATIVES[0].id
  );

  useEffect(() => {
    if (!focusId) return;
    const match = PRODUCT_INITIATIVES.find((p) => p.id === focusId);
    if (!match) return;
    setStatusFilter('All');
    setExpandedId(match.id);
    window.requestAnimationFrame(() => {
      document
        .getElementById(`product-${match.id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }, [focusId]);

  const filteredProducts =
    statusFilter === 'All'
      ? PRODUCT_INITIATIVES
      : PRODUCT_INITIATIVES.filter((item) => item.status === statusFilter);

  return (
    <div className="bg-[#FFFFFF] text-[#1E293B]">
      {/* Primary Navy Header with 3D Product Matrix Render */}
      <section className="navy-band bg-tech-grid text-white border-b border-[#172554]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#22D3EE] mb-3">
                Products &amp; R&amp;D Roadmap
              </p>
              <h1
                className="font-display font-bold text-white leading-[1.1] max-w-2xl"
                style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)' }}
              >
                Building focused software tools for tomorrow.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#CBD5E1] max-w-[60ch]">
                Alongside hands-on engineering for organisations today, we are researching and
                prototyping modular software platforms internally. Shared openly with honest
                early-stage status.
              </p>
            </Reveal>

            <Reveal delay={0.07} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#3B82F6]/30 bg-[#0B1120] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.65)]">
                <ResilientImage
                  src={SITE_CONFIG.assets.futureTools}
                  alt="Isometric 3D layered glass software architecture planes above anodized metal base"
                  fallbackTitle="PRODUCT MATRIX"
                  className="w-full h-auto aspect-[4/3] object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Honest Future Tracks (#F1F5F9 Section Neutral) */}
      <section className="py-14 sm:py-20 bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div
              role="group"
              aria-label="Filter future tools by stage"
              className="inline-flex flex-wrap items-center gap-1.5"
            >
              {STATUS_FILTERS.map((status) => {
                const active = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#3B82F6] text-white border-[#3B82F6] font-semibold'
                        : 'bg-[#FFFFFF] text-[#1E293B] border-[#CBD5E1] hover:border-[#3B82F6] hover:text-[#3B82F6]'
                    }`}
                  >
                    {status === 'All' ? 'All Tracks' : status}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-xs text-[#64748B] tabular-nums">
              {filteredProducts.length} early-stage{' '}
              {filteredProducts.length === 1 ? 'track' : 'tracks'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProducts.map((product, idx) => {
              const isExpanded = expandedId === product.id;
              const isFocused = focusId === product.id;
              return (
                <Reveal key={product.id} delay={(idx % 2) * 0.05} className="h-full">
                  <div id={`product-${product.id}`} className="scroll-mt-24 h-full">
                    <TiltCard3D
                      maxTilt={3}
                      tone="light"
                      className={`h-full p-7 sm:p-8 rounded-xl surface-card transition-colors ${
                        isFocused
                          ? 'border-[#3B82F6] ring-2 ring-[#3B82F6]/20'
                          : 'hover:border-[#3B82F6]/50'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-4">
                          <span className="text-[#475569]">{product.category}</span>
                          <span
                            className={`font-mono font-medium ${
                              product.status === 'In Development'
                                ? 'text-[#3B82F6]'
                                : product.status === 'Coming Soon'
                                  ? 'text-[#0891B2]'
                                  : 'text-[#64748B]'
                            }`}
                          >
                            {product.status}
                          </span>
                        </div>

                        <h2 className="font-display text-2xl font-bold text-[#0B1120] mb-3">
                          {product.name}
                        </h2>

                        <p className="text-[15px] leading-relaxed text-[#475569] mb-5">
                          {product.shortDescription}
                        </p>

                        <div className="pt-4 border-t border-[#E2E8F0]">
                          <p className="text-xs font-semibold text-[#0B1120] mb-1">
                            Problem targeted
                          </p>
                          <p className="text-sm leading-relaxed text-[#475569]">
                            {product.problemItSolves}
                          </p>
                        </div>

                        {isExpanded && (
                          <div className="mt-5 pt-5 border-t border-[#E2E8F0] space-y-4">
                            <div>
                              <p className="text-xs font-semibold text-[#0B1120] mb-2">
                                Planned architecture focus
                              </p>
                              <ul className="space-y-1.5 text-sm text-[#1E293B]">
                                {product.plannedFocus.map((point) => (
                                  <li key={point} className="flex items-baseline gap-2">
                                    <span className="text-[#3B82F6]" aria-hidden="true">
                                      —
                                    </span>
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <p className="text-xs leading-relaxed text-[#475569] bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg p-3.5">
                              {product.honestNote}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="mt-7 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : product.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors whitespace-nowrap"
                        >
                          {isExpanded ? 'Show Less' : 'View Details'}
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>

                        <Link
                          to={`/contact?service=product-collaboration&topic=${encodeURIComponent(product.name)}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#3B82F6] transition-colors whitespace-nowrap"
                        >
                          Share input
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </TiltCard3D>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Navy Collaboration CTA */}
      <section className="py-14 sm:py-20 navy-band text-white">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#22D3EE] mb-2">
              Co-build an idea
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
              Have a real workflow problem worth solving with software?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
              Share your challenge or early concept—we love shaping practical tools grounded in
              real operational needs.
            </p>
          </div>
          <Link
            to="/contact?service=product-collaboration"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-[0_8px_20px_rgba(59,130,246,0.32)]"
          >
            Start a Conversation
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
