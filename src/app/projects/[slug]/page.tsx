import type { Metadata } from 'next';
import { getProjectBySlug, PROJECTS } from '@/data/siteData';
import { ProjectDetailPage } from '@/views/ProjectDetailPage';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Details' };
  return {
    title: project.title.en,
    description: project.summary.en,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailPage slug={slug} />;
}
