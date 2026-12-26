import type { Metadata } from 'next';
import React from 'react';
import Script from 'next/script';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Tsemex Business Group – Diversified Enterprise & Construction',
    template: '%s | Tsemex Business Group',
  },
  description:
    'Explore Tsemex Business Group, a diversified Ethiopian business corporation integrating Tsemex Global Enterprise Plc, Rezu Investment Group, and Raycon Construction.',
  openGraph: {
    title: 'Tsemex Business Group – Diversified Enterprise & Construction',
    description:
      'Building opportunities and creating lasting value across electromechanical engineering, water works, construction, real estate, hospitality, trading, and investment.',
    type: 'website',
    siteName: 'Tsemex Business Group',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tsemex Business Group',
    description:
      'Diversified corporate group established in 2001 uniting Tsemex Global Enterprise Plc, Rezu Investment Group, and Raycon Construction.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Tsemex Business Group',
  url: 'https://www.tsemex.com',
  foundingDate: '2001',
  email: 'info@tsemex.com',
  telephone: '+251 11 557 5005',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Liberia Street, Next to Flintstone Building, A.I.A Business Center, 3rd Floor, Lideta',
    addressLocality: 'Addis Ababa',
    addressCountry: 'ET',
  },
  subOrganization: [
    {
      '@type': 'Organization',
      name: 'Tsemex Global Enterprise Plc',
      subOrganization: [
        { '@type': 'Organization', name: 'Tsemex Real Estate' },
        { '@type': 'Organization', name: 'Tsemex Grade-I ElectroMechanical' },
        { '@type': 'Organization', name: 'Tsemex Trading House' },
      ],
    },
    { '@type': 'Organization', name: 'Rezu Investment Group' },
    { '@type': 'Organization', name: 'Raycon Construction' },
  ],
};

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('tsemex-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
    var lang = localStorage.getItem('tsemex-lang');
    if (lang === 'am' || lang === 'en') {
      document.documentElement.lang = lang;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <Script
          id="organization-jsonld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 antialiased selection:bg-[#00AEEF]/25 selection:text-[#00529C] dark:selection:text-white transition-colors duration-200">
        <ThemeProvider>
          <LanguageProvider>
            <div className="min-h-screen flex flex-col bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
