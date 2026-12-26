import type { Metadata } from 'next';
import { ProjectsPage } from '@/views/ProjectsPage';

export const metadata: Metadata = {
  title: 'Projects Portfolio',
  description: 'Completed and ongoing projects across Tsemex Business Group.',
};

export default function Page() {
  return <ProjectsPage mode="all" />;
}
