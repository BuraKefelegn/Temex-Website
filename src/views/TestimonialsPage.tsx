'use client';

import { MEDIA_ASSETS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { TestimonialGallery } from '../components/TestimonialGallery';

export function TestimonialsPage() {
  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow="Testimonials & Certificates"
        title="Client Recognition & Partner Testimonials"
        subtitle="Supporting uploaded appreciation letters, certificates, and photo-based testimonials with lightbox previews alongside written endorsements."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About Us', to: '/about' },
          { label: 'Testimonials' },
        ]}
        image={MEDIA_ASSETS.globalEnterprise}
      />

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <TestimonialGallery />
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-12 pt-6 border-t border-slate-200 dark:border-white/10">
            Click any testimonial image to open the full-resolution lightbox preview. Official uploaded photographs, optional captions, and designations will be managed from the Phase 2 Admin Dashboard.
          </p>
        </div>
      </section>
    </div>
  );
}
