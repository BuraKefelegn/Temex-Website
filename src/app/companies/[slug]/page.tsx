import type { Metadata } from 'next';
import { COMPANIES, getCompanyBySlug } from '@/data/siteData';
import { CompanyProfilePage } from '@/views/CompanyProfilePage';

export function generateStaticParams() {
  return COMPANIES.map((company) => ({ slug: company.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return { title: 'Company Profile' };
  return {
    title: company.name.en,
    description: company.summary.en,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CompanyProfilePage slug={slug} />;
}
