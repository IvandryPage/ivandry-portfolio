import { MetadataRoute } from 'next';
 
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ivandrypage.vercel.app';
  const locales = ['en', 'id'];
  const projects = [
    'lab-jif',
    'verdict',
    'chronicle-log',
    'pixelated-journal',
    'recrafted',
    'raivfy',
    'terahub',
    'nadi-bumi',
    'senapath',
    'mizanaa',
  ];
 
  return locales.flatMap((locale) => [
    {
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projects.map((id) => ({
      url: `${baseUrl}/${locale}/projects/${id}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]);
}