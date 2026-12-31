import { Metadata } from "next";

// Dynamic SEO Function
export async function constructMetadata(locale: string): Promise<Metadata> {
  const isId = locale === 'id';
  
  const title = isId
    ? "Galang Ivandry — Pengembang Game & Perangkat Lunak"
    : "Galang Ivandry — Game & Software Developer";
  const description = isId 
    ? "Portofolio Galang Ivandry, mahasiswa Sistem Informasi yang membuat game, aplikasi mobile, dan proyek web dengan C#, C++, Dart, Flutter, dan Unity."
    : "Portfolio of Galang Ivandry, an Information Systems student who builds games, mobile applications, and web projects with C#, C++, Dart, Flutter, and Unity.";

  return {
    metadataBase: new URL("https://ivandrypage.vercel.app"),
    title: {
      default: title,
      template: `%s | Galang Ivandry`
    },
    description: description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        id: "/id",
      },
    },
    keywords: [
      "Galang Ivandry", 
      "Ivandry", 
      "Game Developer Yogyakarta",
      "Software Developer Yogyakarta",
      "Sistem Informasi UPNVYK", 
      "Information Systems Student", 
      "Web Developer Indonesia",
      "Unity Developer",
      "Flutter Developer",
      "C++ Developer",
      "C# Developer"
    ],
    authors: [{ name: "Galang Ivandry" }],
    creator: "Galang Ivandry",

    openGraph: {
      type: "website",
      locale: isId ? "id_ID" : "en_US",
      url: `https://ivandrypage.vercel.app/${locale}`,
      title: title,
      description: description,
      siteName: "Galang Ivandry's Portfolio",
      images: [
        {
          url: "/assets/og-image.jpg",
          width: 1902,
          height: 754,
          alt: "Galang Ivandry's Portfolio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      creator: "@ivandrypage",
      images: ["/assets/og-image.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}