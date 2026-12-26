import type { Metadata } from 'next';
import { NewsPage } from '@/views/NewsPage';

export const metadata: Metadata = {
  title: 'News & Insights',
  description: 'Latest news, announcements, and insights from Tsemex Business Group.',
};

export default function Page() {
  return <NewsPage />;
}
