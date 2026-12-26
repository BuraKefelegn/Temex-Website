import { useEffect } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPreviewPage } from './pages/AdminPreviewPage';
import { CareersPage } from './pages/CareersPage';
import { ClientsPage } from './pages/ClientsPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { CompanyProfilePage } from './pages/CompanyProfilePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { JobApplicationPage } from './pages/JobApplicationPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { NewsPage } from './pages/NewsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { TeamPage } from './pages/TeamPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { RouterProvider, useRouter } from './router';

function AppRoutes() {
  const { pathname, hash } = useRouter();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [pathname, hash]);

  let content = <HomePage />;

  if (pathname === '/') {
    content = <HomePage />;
  } else if (pathname === '/about') {
    content = <AboutPage />;
  } else if (pathname === '/team') {
    content = <TeamPage />;
  } else if (pathname === '/testimonials') {
    content = <TestimonialsPage />;
  } else if (pathname === '/companies') {
    content = <CompaniesPage />;
  } else if (pathname.startsWith('/companies/')) {
    const slug = pathname.slice('/companies/'.length);
    content = <CompanyProfilePage slug={slug} />;
  } else if (pathname === '/projects') {
    content = <ProjectsPage mode="all" />;
  } else if (pathname === '/projects/completed') {
    content = <ProjectsPage mode="completed" />;
  } else if (pathname === '/projects/ongoing') {
    content = <ProjectsPage mode="ongoing" />;
  } else if (pathname.startsWith('/projects/')) {
    const slug = pathname.slice('/projects/'.length);
    content = <ProjectDetailPage slug={slug} />;
  } else if (pathname === '/clients') {
    content = <ClientsPage />;
  } else if (pathname === '/news') {
    content = <NewsPage />;
  } else if (pathname.startsWith('/news/')) {
    const slug = pathname.slice('/news/'.length);
    content = <NewsDetailPage slug={slug} />;
  } else if (pathname === '/careers') {
    content = <CareersPage />;
  } else if (pathname === '/careers/apply') {
    content = <JobApplicationPage />;
  } else if (pathname.startsWith('/careers/') && pathname.endsWith('/apply')) {
    const slug = pathname.slice('/careers/'.length, -'/apply'.length);
    content = <JobApplicationPage slug={slug} />;
  } else if (pathname === '/contact') {
    content = <ContactPage />;
  } else if (pathname === '/admin') {
    content = <AdminPreviewPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <Navbar />
      <main className="flex-1">{content}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <RouterProvider>
          <AppRoutes />
        </RouterProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
