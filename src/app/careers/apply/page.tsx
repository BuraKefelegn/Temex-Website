import type { Metadata } from 'next';
import { JobApplicationPage } from '@/views/JobApplicationPage';

export const metadata: Metadata = {
  title: 'Apply Now',
  description: 'Submit your career application to Tsemex Business Group.',
};

export default function Page() {
  return <JobApplicationPage />;
}
