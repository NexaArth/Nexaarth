import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { NexaarthLogo } from './NexaarthLogo';
import { Link, useRouter } from './RouterContext';
import { SITE_CONFIG } from '../config/siteConfig';
import { SERVICE_NEED_CATEGORIES } from '../config/servicesData';
import { PRODUCT_INITIATIVES } from '../config/productsData';

interface LayoutProps {
  children: ReactNode;
}

type OpenDropdown = 'services' | 'products' | null;

export function Layout({ children }: LayoutProps) {
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    if (!mobileMenuOpen) {
      return () => {
        document.body.style.overflow = '';
      };
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!openDropdown) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#1E293B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#3B82F6] focus:text-white focus:rounded-lg text-sm font-semibold"
      >
        Skip to main content
      </a>

      {/* Primary #0B1120 Navy Sticky Navigation Bar (3-Zone Contract) */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1120]/94 backdrop-blur-md">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            aria-label="NEXAARTH Home"
            className="whitespace-nowrap shrink-0 focus-visible:rounded-md"
          >
            <NexaarthLogo />
          </Link>

          {/* Zone 2: Clean single-line links */}
          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6"
          >
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                isActive('/about') ? 'text-[#22D3EE]' : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'services'}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
                }
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive('/services') || openDropdown === 'services'
                    ? 'text-[#22D3EE]'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'services' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'services' && (
                <div
                  role="menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[320px] p-2 bg-[#FFFFFF] rounded-xl shadow-[0_24px_60px_rgba(11,17,32,0.22)] border border-[#E2E8F0]"
                >
                  <div className="space-y-0.5">
                    {SERVICE_NEED_CATEGORIES.map((category) => (
                      <Link
                        key={category.id}
                        role="menuitem"
                        to={`/services/${category.primaryServiceSlug}`}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3.5 py-2.5 rounded-lg hover:bg-[#F1F5F9] transition-colors"
                      >
                        <p className="text-sm font-semibold text-[#0B1120] leading-snug">
                          {category.title}
                        </p>
                        <p className="text-xs text-[#475569] mt-0.5 line-clamp-1">
                          {category.subtitle}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-[#E2E8F0]">
                    <Link
                      role="menuitem"
                      to="/services"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold text-[#3B82F6] hover:bg-[#F1F5F9] transition-colors"
                    >
                      <span>View all services</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'products'}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'products' ? null : 'products'))
                }
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive('/products') || openDropdown === 'products'
                    ? 'text-[#22D3EE]'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'products' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'products' && (
                <div
                  role="menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[310px] p-2 bg-[#FFFFFF] rounded-xl shadow-[0_24px_60px_rgba(11,17,32,0.22)] border border-[#E2E8F0]"
                >
                  <div className="space-y-0.5">
                    {PRODUCT_INITIATIVES.slice(0, 4).map((product) => (
                      <Link
                        key={product.id}
                        role="menuitem"
                        to={`/products?focus=${encodeURIComponent(product.id)}`}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3.5 py-2.5 rounded-lg hover:bg-[#F1F5F9] transition-colors"
                      >
                        <p className="text-sm font-semibold text-[#0B1120] leading-snug">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#475569] mt-0.5">
                          {product.category} · {product.status}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-[#E2E8F0]">
                    <Link
                      role="menuitem"
                      to="/products"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold text-[#3B82F6] hover:bg-[#F1F5F9] transition-colors"
                    >
                      <span>Explore roadmap</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/approach"
              className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                isActive('/approach') ? 'text-[#22D3EE]' : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              Approach
            </Link>

            <Link
              to="/insights"
              className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                isActive('/insights') ? 'text-[#22D3EE]' : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              Insights
            </Link>
          </nav>

          {/* Zone 3: Single sharp accent action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-[0_4px_14px_rgba(59,130,246,0.32)]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-white hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden fixed inset-0 top-[68px] z-30 bg-[#0B1120] border-t border-white/10 overflow-y-auto"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-[1160px] mx-auto px-6 py-8 flex flex-col gap-1"
          >
            {SITE_CONFIG.fullNav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3.5 px-4 text-base font-display font-semibold rounded-lg transition-colors ${
                    active
                      ? 'text-[#22D3EE] bg-[#172554]'
                      : 'text-white hover:bg-white/6'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <div className="text-sm text-[#94A3B8] space-y-1.5">
                <p>
                  Email:{' '}
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="text-white font-medium hover:text-[#22D3EE]"
                  >
                    {SITE_CONFIG.contact.emailValue}
                  </a>
                </p>
                <p>
                  Phone:{' '}
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="text-white font-medium tabular-nums hover:text-[#22D3EE]"
                  >
                    {SITE_CONFIG.contact.phoneValue}
                  </a>
                </p>
              </div>
            </div>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Primary #0B1120 Navy Footer */}
      <footer className="bg-[#0B1120] text-[#F1F5F9] border-t border-[#172554]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" aria-label="NEXAARTH Home" className="inline-block">
                <NexaarthLogo />
              </Link>
              <p className="text-sm leading-relaxed text-[#CBD5E1] max-w-sm">
                {SITE_CONFIG.shortDescription}
              </p>
              <p className="font-mono text-xs text-[#22D3EE]">{SITE_CONFIG.marketFocus}</p>
            </div>

            <div className="lg:col-span-2 space-y-3.5">
              <h2 className="font-display text-sm font-semibold text-white">Navigation</h2>
              <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                {SITE_CONFIG.fullNav.map((item) => (
                  <li key={item.href}>
                    <Link to={item.href} className="hover:text-[#22D3EE] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3.5">
              <h2 className="font-display text-sm font-semibold text-white">Capabilities</h2>
              <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                {SERVICE_NEED_CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <Link
                      to={`/services/${category.primaryServiceSlug}`}
                      className="hover:text-[#22D3EE] transition-colors"
                    >
                      {category.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-5">
              <div className="space-y-2.5">
                <h2 className="font-display text-sm font-semibold text-white">Contact</h2>
                <p className="text-sm text-[#94A3B8]">
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="font-medium text-white hover:text-[#22D3EE] transition-colors break-all"
                  >
                    {SITE_CONFIG.contact.emailValue}
                  </a>
                </p>
                <p className="text-sm text-[#94A3B8]">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="font-medium text-white hover:text-[#22D3EE] transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.contact.phoneValue}
                  </a>
                </p>
                <p className="text-xs text-[#94A3B8]">{SITE_CONFIG.contact.locationValue}</p>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Explore the early-stage software platforms we are researching internally.
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#22D3EE] hover:text-white transition-colors"
                >
                  Product roadmap
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <p>
              &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. Engineering simple,
              dependable technology.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link to="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms and Conditions
              </Link>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
