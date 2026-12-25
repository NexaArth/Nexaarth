import { Layout } from './components/Layout';
import { Link, RouterProvider, useRouter } from './components/RouterContext';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { ApproachPage } from './pages/ApproachPage';
import { InsightsPage } from './pages/InsightsPage';
import { InsightDetailPage } from './pages/InsightDetailPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function RouteView() {
  const { pathname } = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/services') return <ServicesPage />;
  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '');
    return <ServiceDetailPage slug={slug} />;
  }
  if (pathname === '/products') return <ProductsPage />;
  if (pathname === '/approach') return <ApproachPage />;
  if (pathname === '/insights') return <InsightsPage />;
  if (pathname.startsWith('/insights/')) {
    const slug = pathname.replace('/insights/', '');
    return <InsightDetailPage slug={slug} />;
  }
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/privacy') return <LegalPage mode="privacy" />;
  if (pathname === '/terms') return <LegalPage mode="terms" />;

  return (
    <section className="py-28 bg-[#FFFFFF] bg-light-grid">
      <div className="max-w-[740px] mx-auto px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#3B82F6] mb-3">
          404 · Page not found
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] tracking-[-0.02em]">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-base text-[#475569]">
          The page you tried to open may have moved. You can head back home or see how we can help
          below.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Link
            to="/"
            className="px-6 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/services"
            className="px-6 py-3 text-sm font-semibold text-[#0B1120] bg-[#F1F5F9] border border-[#CBD5E1] hover:border-[#3B82F6] hover:text-[#3B82F6] rounded-lg transition-colors"
          >
            See How We Can Help
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Layout>
        <RouteView />
      </Layout>
    </RouterProvider>
  );
}
