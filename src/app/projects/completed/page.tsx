import type { Metadata } from 'next';
import { ProjectsPage } from '@/views/ProjectsPage';

export const metadata: Metadata = {
  title: 'Completed Projects',
  description: 'Completed water works, electromechanical, construction, and real estate projects by Tsemex Business Group.',
};

export default function Page() {
  return <ProjectsPage mode="completed" />;
}
