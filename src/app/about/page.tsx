import type { Metadata } from 'next';
import { AboutPage } from '@/views/AboutPage';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'History, Mission & Vision, and corporate governance of Tsemex Business Group since 2001.',
};

export default function Page() {
  return <AboutPage />;
}
