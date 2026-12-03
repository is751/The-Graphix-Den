import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProcessPage } from './pages/ProcessPage';
import { PricingPage } from './pages/PricingPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';

function PageView() {
  const { pathname } = useRouter();
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (normalized === '/') return <HomePage />;
  if (normalized === '/about') return <AboutPage />;
  if (normalized === '/services') return <ServicesPage />;
  if (normalized.startsWith('/services/')) {
    return <ServiceDetailPage serviceId={normalized.replace('/services/', '')} />;
  }
  if (normalized === '/portfolio') return <PortfolioPage />;
  if (normalized.startsWith('/portfolio/')) {
    return <ProjectDetailPage slug={normalized.replace('/portfolio/', '')} />;
  }
  if (normalized === '/process') return <ProcessPage />;
  if (normalized === '/pricing') return <PricingPage />;
  if (normalized === '/blog') return <BlogPage />;
  if (normalized.startsWith('/blog/')) {
    return <BlogDetailPage slug={normalized.replace('/blog/', '')} />;
  }
  if (normalized === '/contact') return <ContactPage />;
  if (normalized === '/privacy-policy') return <PrivacyPolicyPage />;
  if (normalized === '/terms') return <TermsPage />;
  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#05070B] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#087BFF] focus:text-white focus:text-sm"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          <PageView />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
