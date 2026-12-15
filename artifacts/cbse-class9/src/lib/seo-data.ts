export const SITE_URL = "https://study-mate-9-th--Tauhidxtics7175.replit.app";
export const SITE_NAME = "StudyMate";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/logo-source.png`;

export interface SeoBreadcrumb {
  name: string;
  path: string;
}

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  robots?: string;
  breadcrumbs?: SeoBreadcrumb[];
}

interface SeoArticleChapter {
  id: string;
  title: string;
}

interface SeoArticleNotes {
  summary: string;
}

interface SeoSubject {
  id: string;
  name: string;
  description: string;
  chapters?: SeoChapter[];
  chapterCount?: number;
}

interface SeoSubjectWithChapters extends SeoSubject {
  chapters: SeoChapter[];
}

interface SeoChapter {
  id: string;
  subjectId: string;
  number: number;
  title: string;
  description: string;
}

const homeDescription =
  "StudyMate helps CBSE Class 9 students revise with NCERT-aligned chapter notes, solutions, MCQs, PYQs, summaries and selected study videos.";

function homeBreadcrumb(): SeoBreadcrumb {
  return { name: "Home", path: "/" };
}

export function canonicalUrl(path: string): string {
  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  const cleanPath =
    withLeadingSlash === "/" ? "/" : withLeadingSlash.replace(/\/+$/, "");
  return `${SITE_URL}${cleanPath}`;
}

export function getHomeSeo(): PageSeo {
  return {
    title: "CBSE Class 9 NCERT Notes, MCQs & PYQs | StudyMate",
    description: homeDescription,
    path: "/",
  };
}

export function getNotesSeo(): PageSeo {
  return {
    title: "CBSE Class 9 Chapter Notes & Formulas | StudyMate",
    description:
      "Browse CBSE Class 9 chapter notes with definitions, formulas, key points and summaries for Mathematics, Science, Social Science, English and Hindi.",
    path: "/notes",
    breadcrumbs: [homeBreadcrumb(), { name: "Chapter Notes", path: "/notes" }],
  };
}

export function getSubjectSeo(subject: SeoSubject): PageSeo {
  return {
    title: `${subject.name} | CBSE Class 9 NCERT | StudyMate`,
    description: `Explore ${subject.name} chapters for CBSE Class 9 with NCERT notes and solutions, practice MCQs, previous year questions and selected study videos.`,
    path: `/subjects/${subject.id}`,
    breadcrumbs: [
      homeBreadcrumb(),
      { name: subject.name, path: `/subjects/${subject.id}` },
    ],
  };
}

export function getChapterSeo(
  chapter: SeoChapter & { subjectName?: string },
  subjectName = chapter.subjectName ?? "Class 9",
): PageSeo {
  return {
    title: `${chapter.title} | Class 9 ${subjectName} NCERT | StudyMate`,
    description: `Read ${subjectName} chapter ${chapter.number}, ${chapter.title}, for CBSE Class 9. Find NCERT notes, solutions, MCQs, PYQs and a study video when available.`,
    path: `/chapters/${chapter.id}`,
    breadcrumbs: [
      homeBreadcrumb(),
      {
        name: subjectName,
        path: `/subjects/${chapter.subjectId}`,
      },
      {
        name: chapter.title,
        path: `/chapters/${chapter.id}`,
      },
    ],
  };
}

export function getNotFoundSeo(path: string): PageSeo {
  return {
    title: "Page Not Found | StudyMate",
    description: "The requested StudyMate Class 9 page could not be found.",
    path,
    robots: "noindex, nofollow",
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: SOCIAL_IMAGE_URL,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description: homeDescription,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function getChapterArticleSchema(
  chapter: SeoArticleChapter,
  notes: SeoArticleNotes,
) {
  const url = canonicalUrl(`/chapters/${chapter.id}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: chapter.title,
    description: notes.summary,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function getBreadcrumbSchema(breadcrumbs: SeoBreadcrumb[]) {
  if (breadcrumbs.length < 2) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((breadcrumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: breadcrumb.name,
      item: canonicalUrl(breadcrumb.path),
    })),
  };
}

export function getSubjectRoutes(subjects: SeoSubjectWithChapters[]) {
  return subjects.flatMap((subject) => [
    getSubjectSeo(subject),
    ...(subject.chapters ?? []).map((chapter) =>
      getChapterSeo(chapter, subject.name),
    ),
  ]);
}
