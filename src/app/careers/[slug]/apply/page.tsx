import type { Metadata } from 'next';
import { CAREER_VACANCIES, getVacancyBySlug } from '@/data/siteData';
import { JobApplicationPage } from '@/views/JobApplicationPage';

export function generateStaticParams() {
  return CAREER_VACANCIES.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getVacancyBySlug(slug);
  if (!role) return { title: 'Job Application' };
  return {
    title: `Apply – ${role.title.en}`,
    description: role.summary.en,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <JobApplicationPage slug={slug} />;
}
