'use client';

import { ArrowLeft, Database, Languages, Lock, Upload } from 'lucide-react';
import Link from 'next/link';

const ADMIN_MODULES = [
  'Official Logo & Theme Branding Settings',
  'Company Images, Logos & Descriptions',
  'Homepage 6-Company Slider Manager',
  'Homepage Client/Partner Logo Slider',
  'Team Member Portraits, Bios & Social Links',
  'Testimonial Photos (Lightbox) & Text Entries',
  'Client & Partner Logos (Upload / Reorder)',
  'English & Amharic (አማርኛ) Content Editor',
  'Website Contact Bar & Social Media URLs',
  'Projects, News, Vacancies & Applications',
  'Media Library (Preview / Replace / Delete)',
  'Publish / Unpublish & Admin RBAC Roles',
];

export function AdminPreviewPage() {
  return (
    <div className="min-h-[75vh] bg-[#F4F6F9] dark:bg-[#071525] py-20 lg:py-24 transition-colors">
      <div className="max-w-5xl mx-auto px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF] mb-8">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Website</span>
        </Link>

        <div className="bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-4">
            <Lock className="w-3.5 h-3.5" />
            <span>Phase 2 Scheduled</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
            Tsemex Business Group — Administration Dashboard Scope
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mt-4">
            The public frontend is ready for all newly added features. Phase 2 will connect the Node.js/Express backend, MySQL relational database, image upload storage, authentication, and the management screens below:
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-slate-200 dark:border-white/10">
            <div className="flex items-start gap-3">
              <Upload className="w-5 h-5 text-[#00AEEF] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#0B1F35] dark:text-white">Media Uploads</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Upload, preview, replace, delete &amp; reorder logos, team portraits, and testimonial photos.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Languages className="w-5 h-5 text-[#ED1C24] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#0B1F35] dark:text-white">EN / አማርኛ CMS</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Side-by-side English and Amharic fields for every company, project, news item, and page.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-[#00529C] dark:text-[#F8EF22] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#0B1F35] dark:text-white">MySQL + Express</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Structured APIs, role permissions, contact submissions, and CV attachments.</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 text-sm text-slate-700 dark:text-slate-200">
            {ADMIN_MODULES.map((mod) => (
              <div key={mod} className="flex items-start gap-2">
                <span className="text-[#00AEEF] font-bold">—</span>
                <span>{mod}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
