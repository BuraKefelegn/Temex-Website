import type { Metadata } from 'next';
import { CompaniesPage } from '@/views/CompaniesPage';

export const metadata: Metadata = {
  title: 'Our Companies',
  description: 'Group structure uniting Tsemex Global Enterprise Plc, Rezu Investment Group, Raycon Construction, and three specialized business units.',
};

export default function Page() {
  return <CompaniesPage />;
}
