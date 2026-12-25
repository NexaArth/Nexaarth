import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Link, usePageMeta } from '../components/RouterContext';
import { getInsightBySlug, INSIGHTS_ARTICLES } from '../config/insightsData';

interface InsightDetailPageProps {
  slug: string;
}

export function InsightDetailPage({ slug }: InsightDetailPageProps) {
  const article = getInsightBySlug(slug);

  usePageMeta(
    article ? `${article.title} — Insights` : 'Article Not Found',
    article
      ? article.summary
      : 'Plain-English guides on practical technology from NEXAARTH Editorial.'
  );

  if (!article) {
    return (
      <section className="py-28 bg-[#FFFFFF]">
        <div className="max-w-[780px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#3B82F6] mb-3">
            404 · Not Found
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0B1120]">
            We couldn&apos;t find that guide
          </h1>
          <p className="mt-4 text-base text-[#475569]">
            Explore all of our practical articles below.
          </p>
          <div className="mt-8">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Insights
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const related = INSIGHTS_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <div className="bg-[#FFFFFF] text-[#1E293B]">
      {/* Primary Navy Article Header */}
      <section className="relative navy-band bg-tech-grid text-white border-b border-[#172554] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[480px] h-[280px] rounded-full bg-[#3B82F6]/16 blur-[110px]"
        />
        <div className="relative max-w-[840px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <Link
            to="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:text-white transition-colors mb-7"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Insights
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#CBD5E1] mb-4">
            <span className="text-[#22D3EE]">{article.topic}</span>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span>{article.readTime}</span>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span>{article.attribution}</span>
          </div>

          <h1
            className="font-display font-bold text-white leading-[1.15] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.9rem)' }}
          >
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#CBD5E1]">
            {article.summary}
          </p>
        </div>
      </section>

      {/* Body (#FFFFFF Neutral) */}
      <article className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-[840px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="p-7 bg-[#F1F5F9] border border-[#CBD5E1] rounded-xl">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6] mb-4">
              Key takeaways
            </h2>
            <ul className="space-y-2.5">
              {article.takeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#1E293B]"
                >
                  <Check
                    className="w-4 h-4 text-[#3B82F6] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base sm:text-[17px] leading-[1.78] text-[#1E293B]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="p-7 rounded-xl navy-band text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="font-display text-lg font-bold text-white">
                Facing something similar in your organisation?
              </p>
              <p className="text-sm text-[#CBD5E1] mt-1">
                We are always glad to listen and share practical ideas tailored to your work.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Let&apos;s Talk
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Guides (#F1F5F9 Section Neutral) */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0B1120] mb-7">
            More helpful guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/insights/${item.slug}`}
                className="group p-6 surface-card hover:border-[#3B82F6]/50 rounded-xl transition-colors"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B] mb-2.5">
                  <span className="text-[#3B82F6] font-medium">{item.topic}</span> · {item.readTime}
                </p>
                <h3 className="font-display text-lg font-bold text-[#0B1120] group-hover:text-[#3B82F6] transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
