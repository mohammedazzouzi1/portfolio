import type { Metadata } from "next";
import { siteUrl } from "./site";
import { homePath, projectPath, type Locale } from "./i18n";
import type { Project } from "@/data/projects";
export function pageMetadata(locale: Locale, project?: Project): Metadata {
  const title = project
    ? `${project.title} — Mohammed Azzouzi`
    : locale === "fr"
      ? "Mohammed Azzouzi — Développeur Full Stack & Étudiant Ingénieur"
      : "Mohammed Azzouzi — Full Stack Developer & Computer Engineering Student";
  const description = project
    ? project.summary[locale]
    : locale === "fr"
      ? "Portfolio de Mohammed Azzouzi, étudiant ingénieur informatique à Fès, Maroc. Full Stack, cybersécurité, IA et automatisation. Stage PFE dès février 2027."
      : "Mohammed Azzouzi, computer engineering student in Fez, Morocco. Full Stack, cybersecurity, AI, and automation. Available for a final-year internship from February 2027.";
  const path = project ? projectPath(locale, project.slug) : homePath(locale);
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        fr: project ? projectPath("fr", project.slug) : "/",
        en: project ? projectPath("en", project.slug) : "/en",
        "x-default": project ? projectPath("fr", project.slug) : "/",
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${path}`,
      siteName: "Mohammed Azzouzi",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
