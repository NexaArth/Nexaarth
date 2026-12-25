import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link, usePageMeta } from '../components/RouterContext';
import { ResilientImage } from '../components/ResilientImage';
import { TiltCard3D } from '../components/Spatial3D';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  INSIGHTS_ARTICLES,
  INSIGHT_TOPICS,
  type InsightTopic,
} from '../config/insightsData';

type TopicFilter = 'All' | InsightTopic;

export function InsightsPage() {
  usePageMeta(
    'Insights — Simple Guides on Everyday Technology',
    'Read plain-English guides from NEXAARTH Editorial on choosing practical tools, organising records, websites, and helpful automation.'
  );

  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<TopicFilter>('All');

  const availableTopics = useMemo(() => {
    const present = new Set(INSIGHTS_ARTICLES.map((a) => a.topic));
    return ['All', ...INSIGHT_TOPICS.filter((t) => present.has(t))] as TopicFilter[];
  }, []);

  const featuredArticle = INSIGHTS_ARTICLES.find((a) => a.featured) ?? INSIGHTS_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return INSIGHTS_ARTICLES.filter((article) => {
      const matchesTopic = selectedTopic === 'All' || article.topic === selectedTopic;
      if (!matchesTopic) return false;
      if (!normalizedQuery) return true;
      return (
        article.title.toLowerCase().includes(normalizedQuery) ||
        article.summary.toLowerCase().includes(normalizedQuery) ||
        article.topic.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query, selectedTopic]);

  const isFiltering = query.trim().length > 0 || selectedTopic !== 'All';

  const resetFilters = () => {
    setQuery('');
    setSelectedTopic('All');
  };

  return (
    <div className="bg-[#FFFFFF] text-[#1E293B]">
      {/* Primary Navy Header */}
      <section className="relative navy-band bg-tech-grid text-white border-b border-[#172554] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[300px] rounded-full bg-[#3B82F6]/16 blur-[110px]"
        />
        <div className="relative max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE] mb-3">
            Insights &amp; Guides
          </p>
          <h1
            className="font-display font-bold text-white leading-[1.12] tracking-[-0.02em] max-w-3xl"
            style={{ fontSize: 'clamp(2.05rem, 4vw, 3.2rem)' }}
          >
            Helpful, plain-English guides for everyday technology decisions.
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#CBD5E1] max-w-[62ch]">
            Short, practical articles written by NEXAARTH Editorial to help organisations, teams,
            and founders navigate websites, digital records, and automation without jargon.
          </p>
        </div>
      </section>

      {/* Featured Article (#FFFFFF Neutral) */}
      {!isFiltering && featuredArticle && (
        <section className="py-14 bg-[#FFFFFF] border-b border-[#E2E8F0]">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch surface-card-elevated rounded-2xl overflow-hidden">
              <div className="lg:col-span-5 min-h-[240px] relative bg-[#0B1120]">
                <ResilientImage
                  src={SITE_CONFIG.assets.insightsArt}
                  alt="Minimalist architectural engineering studio at dusk representing NEXAARTH practical guides"
                  fallbackTitle="NEXAARTH EDITORIAL"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between bg-[#FFFFFF]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B] mb-3.5">
                    <span className="text-[#3B82F6] font-semibold">Featured Guide</span>
                    <span aria-hidden="true">/</span>
                    <span>{featuredArticle.topic}</span>
                    <span aria-hidden="true">/</span>
                    <span>{featuredArticle.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120] leading-tight mb-3.5">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#475569]">
                    {featuredArticle.summary}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#64748B]">
                    {featuredArticle.attribution}
                  </span>
                  <Link
                    to={`/insights/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors whitespace-nowrap"
                  >
                    Read article
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Search, Filters & Articles (#F1F5F9 Section Neutral) */}
      <section className="py-14 sm:py-20 bg-[#F1F5F9] bg-light-dots">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides and topics..."
                aria-label="Search insights"
                className="w-full pl-10 pr-10 py-2.5 text-sm bg-[#FFFFFF] border border-[#CBD5E1] rounded-lg text-[#0B1120] placeholder:text-[#64748B] focus:border-[#3B82F6] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0B1120]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter articles by topic"
              className="flex flex-wrap items-center gap-1.5"
            >
              {availableTopics.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedTopic(topic)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#3B82F6] text-white border-[#3B82F6] font-semibold'
                        : 'bg-[#FFFFFF] text-[#1E293B] border-[#CBD5E1] hover:border-[#3B82F6] hover:text-[#3B82F6]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="p-12 surface-card rounded-xl text-center space-y-4">
              <p className="font-display text-lg font-bold text-[#0B1120]">
                No guides match that search right now.
              </p>
              <p className="text-sm text-[#475569]">
                Try another keyword or clear your filters to browse all articles.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors"
              >
                Show all guides
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <TiltCard3D
                  key={article.slug}
                  maxTilt={4}
                  tone="light"
                  className="group flex flex-col justify-between p-7 surface-card hover:border-[#3B82F6]/50 rounded-xl transition-colors duration-200 h-full"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B] mb-3.5">
                      <span className="text-[#3B82F6] font-medium">{article.topic}</span>
                      <span aria-hidden="true">/</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0B1120] group-hover:text-[#3B82F6] transition-colors leading-snug mb-3">
                      <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                    </h3>

                    <p className="text-sm leading-relaxed text-[#475569]">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                    <span className="text-xs text-[#64748B]">{article.attribution}</span>
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors whitespace-nowrap"
                    >
                      Read
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
