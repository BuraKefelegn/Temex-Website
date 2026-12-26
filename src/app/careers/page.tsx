import type { Metadata } from 'next';
import { CareersPage } from '@/views/CareersPage';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Current vacancies and career opportunities across Tsemex Business Group.',
};

export default function Page() {
  return <CareersPage />;
}
