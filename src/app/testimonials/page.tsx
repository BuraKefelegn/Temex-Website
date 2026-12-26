import type { Metadata } from 'next';
import { TestimonialsPage } from '@/views/TestimonialsPage';

export const metadata: Metadata = {
  title: 'Testimonials',
  description: 'Client appreciation letters, certificates, and testimonials for Tsemex Business Group.',
};

export default function Page() {
  return <TestimonialsPage />;
}
