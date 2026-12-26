import type { Metadata } from 'next';
import { TeamPage } from '@/views/TeamPage';

export const metadata: Metadata = {
  title: 'Our Team & Leadership',
  description: 'Executive leadership structure of Tsemex Business Group.',
};

export default function Page() {
  return <TeamPage />;
}
