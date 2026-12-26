import type { Metadata } from 'next';
import { AdminPreviewPage } from '@/views/AdminPreviewPage';

export const metadata: Metadata = {
  title: 'Admin Portal',
  description: 'Planned Phase 2 Administration Dashboard for Tsemex Business Group.',
};

export default function Page() {
  return <AdminPreviewPage />;
}
