import type { Metadata } from 'next';
import { ClientsPage } from '@/views/ClientsPage';

export const metadata: Metadata = {
  title: 'Clients & Partners',
  description: 'Clients, institutional partners, and collaborators of Tsemex Business Group.',
};

export default function Page() {
  return <ClientsPage />;
}
