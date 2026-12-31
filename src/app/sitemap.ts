import { MetadataRoute } from 'next';
import projectsEn from '@/contents/en/projects.json';
 
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ivandrypage.vercel.app';
  const locales = ['en', 'id'];
  return locales.flatMap((locale) => [
    {
      url: `${baseUrl}/${locale}`,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projectsEn.projects.map(({ id }) => ({
      url: `${baseUrl}/${locale}/projects/${id}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]);
}