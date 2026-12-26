import type { Metadata } from 'next';
import { ProjectsPage } from '@/views/ProjectsPage';

export const metadata: Metadata = {
  title: 'Ongoing Projects',
  description: 'Ongoing hospitality, civil construction, and water infrastructure projects by Tsemex Business Group.',
};

export default function Page() {
  return <ProjectsPage mode="ongoing" />;
}
