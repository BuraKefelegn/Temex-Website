import type { Metadata } from 'next';
import { getNewsBySlug, NEWS_ARTICLES } from '@/data/siteData';
import { NewsDetailPage } from '@/views/NewsDetailPage';

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) return { title: 'News Article' };
  return {
    title: article.title.en,
    description: article.excerpt.en,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <NewsDetailPage slug={slug} />;
}
