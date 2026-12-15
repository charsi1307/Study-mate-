import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicRoot = path.join(packageRoot, "public");
const distRoot = path.join(packageRoot, "dist", "public");
const frontendRequire = createRequire(path.join(packageRoot, "package.json"));
const vitePath = frontendRequire.resolve("vite");
const { build } = createRequire(vitePath)("esbuild");

async function loadBundledModule(entryPoint) {
  const result = await build({
    entryPoints: [entryPoint],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    target: "node24",
  });
  const source = Buffer.from(result.outputFiles[0].contents).toString("utf8");
  const url = `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
  return import(url);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function replaceMeta(html, attribute, key, content) {
  const pattern = new RegExp(
    `<meta\\s+${attribute}=["']${escapeRegex(key)}["'][^>]*>`,
    "i",
  );
  const replacement = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  return pattern.test(html)
    ? html.replace(pattern, replacement)
    : html.replace("</head>", `  ${replacement}\n  </head>`);
}

function replaceCanonical(html, url) {
  const pattern = /<link\s+rel=["']canonical["'][^>]*>/i;
  const replacement = `<link rel="canonical" href="${escapeHtml(url)}" />`;
  return pattern.test(html)
    ? html.replace(pattern, replacement)
    : html.replace("</head>", `  ${replacement}\n  </head>`);
}

function schemaScript(id, schema) {
  const json = JSON.stringify(schema).replaceAll("<", "\\u003c");
  return `<script id="${id}" type="application/ld+json">${json}</script>`;
}

function replaceSchema(html, id, schema) {
  const pattern = new RegExp(
    `<script\\s+id=["']${escapeRegex(id)}["'][^>]*>[\\s\\S]*?<\\/script>`,
    "i",
  );
  const replacement = schema ? schemaScript(id, schema) : "";
  return pattern.test(html)
    ? html.replace(pattern, replacement)
    : schema
      ? html.replace("</head>", `  ${replacement}\n  </head>`)
      : html;
}

function addPageMetadata(template, page, seo) {
  const canonical = seo.canonicalUrl(page.path);
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(page.title)}</title>`,
  );
  html = replaceMeta(html, "name", "description", page.description);
  html = replaceMeta(html, "name", "robots", page.robots ?? "index, follow");
  html = replaceCanonical(html, canonical);
  html = replaceMeta(html, "property", "og:title", page.title);
  html = replaceMeta(html, "property", "og:description", page.description);
  html = replaceMeta(html, "property", "og:url", canonical);
  html = replaceMeta(html, "property", "og:type", "website");
  html = replaceMeta(html, "property", "og:site_name", seo.SITE_NAME);
  html = replaceMeta(html, "property", "og:locale", "en_IN");
  html = replaceMeta(html, "property", "og:image", seo.SOCIAL_IMAGE_URL);
  html = replaceMeta(html, "property", "og:image:alt", "StudyMate Class 9");
  html = replaceMeta(html, "name", "twitter:card", "summary");
  html = replaceMeta(html, "name", "twitter:title", page.title);
  html = replaceMeta(html, "name", "twitter:description", page.description);
  html = replaceMeta(html, "name", "twitter:image", seo.SOCIAL_IMAGE_URL);
  html = replaceMeta(html, "name", "twitter:image:alt", "StudyMate Class 9");

  const breadcrumbSchema = seo.getBreadcrumbSchema(page.breadcrumbs ?? []);
  html = replaceSchema(html, "page-breadcrumb-schema", breadcrumbSchema);
  return html;
}

function escapeIdentifier(value) {
  return String(value).replaceAll("--", "—").replaceAll(/[^a-zA-Z0-9_-]/g, "-");
}

function listLinks(items) {
  return `<ul>${items
    .map(
      (item) =>
        `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`,
    )
    .join("")}</ul>`;
}

function renderDefinitionQuestions(definitions) {
  if (!definitions?.length) return "";

  const questions = [];
  const unparsedDefinitions = [];
  for (const rawDefinition of definitions) {
    const separator = rawDefinition.indexOf(":");
    if (separator > 0 && separator < 100) {
      questions.push({
        term: rawDefinition.slice(0, separator).trim(),
        answer: rawDefinition.slice(separator + 1).trim(),
      });
    } else {
      unparsedDefinitions.push(rawDefinition);
    }
  }

  const questionContent = questions.length
    ? `<dl>${questions
        .map(
          ({ term, answer }) =>
            `<div><dt>What does ${escapeHtml(term)} mean?</dt><dd>${escapeHtml(answer)}</dd></div>`,
        )
        .join("")}</dl>`
    : "";
  const remainingContent = unparsedDefinitions.length
    ? `<ul>${unparsedDefinitions.map((definition) => `<li>${escapeHtml(definition)}</li>`).join("")}</ul>`
    : "";

  return `<section aria-labelledby="chapter-definitions"><h2 id="chapter-definitions">Key definitions and quick answers</h2>${questionContent}${remainingContent}</section>`;
}

function makeChapterArticleContent(subject, chapter, notes) {
  const intro = `<header><p>CBSE Class 9 ${escapeHtml(subject.name)} · Chapter ${chapter.number}</p><h1>${escapeHtml(chapter.title)}</h1><p>${escapeHtml(chapter.description)}</p></header>`;
  const summary = notes?.summary
    ? `<section aria-labelledby="chapter-overview"><h2 id="chapter-overview">Chapter overview</h2><p>${escapeHtml(notes.summary)}</p></section>`
    : "";
  const definitions = renderDefinitionQuestions(notes?.definitions);
  const formulas =
    notes?.formulas?.length > 0
      ? `<section aria-labelledby="chapter-formulas"><h2 id="chapter-formulas">Formulas</h2><ul>${notes.formulas.map((formula) => `<li>${escapeHtml(formula)}</li>`).join("")}</ul></section>`
      : "";
  const keyFacts =
    notes?.keyPoints?.length > 0
      ? `<section aria-labelledby="chapter-key-facts"><h2 id="chapter-key-facts">Key facts</h2><ul>${notes.keyPoints.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul></section>`
      : "";
  const relatedLinks = listLinks([
    {
      href: `/subjects/${subject.id}`,
      label: `All CBSE Class 9 ${subject.name} chapters`,
    },
    { href: "/notes", label: "Browse all Class 9 chapter notes" },
  ]);
  const related = `<nav aria-label="Related study pages"><h2>Related study pages</h2>${relatedLinks}</nav>`;

  return `<noscript><main><article>${intro}${summary}${definitions}${formulas}${keyFacts}${related}<p>Enable JavaScript to use the interactive study tools.</p></article></main></noscript>`;
}

function makeNoScriptContent(page, subjects, notesByChapterId) {
  let heading = page.title;
  let content = `<p>${escapeHtml(page.description)}</p>`;

  if (page.path === "/") {
    heading = "CBSE Class 9 Study Dashboard";
    const links = subjects.map((subject) => ({
      href: `/subjects/${subject.id}`,
      label: `CBSE Class 9 ${subject.name}`,
    }));
    links.push({ href: "/notes", label: "CBSE Class 9 Chapter Notes" });
    content += `<nav aria-label="Study subjects">${listLinks(links)}</nav>`;
  } else if (page.path === "/notes") {
    const sections = subjects.map((subject) => {
      const sectionId = `notes-${escapeIdentifier(subject.id)}`;
      const chapters = subject.chapters
        .map((chapter) => {
          const notes = notesByChapterId.get(chapter.id);
          const summary = notes?.summary || chapter.description;
          return `<li><a href="/chapters/${escapeHtml(chapter.id)}">Chapter ${chapter.number}: ${escapeHtml(chapter.title)}</a><p>${escapeHtml(summary)}</p></li>`;
        })
        .join("");
      return `<section aria-labelledby="${sectionId}"><h2 id="${sectionId}">${escapeHtml(subject.name)} chapter notes</h2><ul>${chapters}</ul></section>`;
    });
    content += sections.join("");
  } else if (page.path.startsWith("/subjects/")) {
    const subjectId = page.path.slice("/subjects/".length);
    const subject = subjects.find((entry) => entry.id === subjectId);
    if (subject) {
      heading = `CBSE Class 9 ${subject.name}`;
      const chapterItems = subject.chapters
        .map(
          (chapter) =>
            `<li><a href="/chapters/${escapeHtml(chapter.id)}">Chapter ${chapter.number}: ${escapeHtml(chapter.title)}</a><p>${escapeHtml(chapter.description)}</p></li>`,
        )
        .join("");
      content += `<nav aria-label="${escapeHtml(subject.name)} chapters"><ul>${chapterItems}</ul></nav>`;
    }
  } else if (page.path.startsWith("/chapters/")) {
    const chapterId = page.path.slice("/chapters/".length);
    const subject = subjects.find((entry) =>
      entry.chapters.some((chapter) => chapter.id === chapterId),
    );
    const chapter = subject?.chapters.find((entry) => entry.id === chapterId);
    if (subject && chapter) {
      return makeChapterArticleContent(
        subject,
        chapter,
        notesByChapterId.get(chapter.id),
      );
    }
  }

  return `<noscript><main><h1>${escapeHtml(heading)}</h1>${content}<p>Enable JavaScript to use the interactive study tools.</p></main></noscript>`;
}

function createSitemap(pages, seo) {
  const urls = pages
    .map(
      (page) =>
        `  <url><loc>${escapeHtml(seo.canonicalUrl(page.path))}</loc></url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

const apiDataPath = path.resolve(
  packageRoot,
  "../api-server/src/data/content.ts",
);
const notesDataPath = path.resolve(
  packageRoot,
  "../api-server/src/data/notes.ts",
);
const seoDataPath = path.join(packageRoot, "src", "lib", "seo-data.ts");
const [content, notesData, seo] = await Promise.all([
  loadBundledModule(apiDataPath),
  loadBundledModule(notesDataPath),
  loadBundledModule(seoDataPath),
]);
const subjects = content.subjects;
const notesByChapterId = new Map(
  notesData.allNotes.map((notes) => [notes.chapterId, notes]),
);
if (!Array.isArray(subjects) || subjects.length === 0) {
  throw new Error("SEO generation stopped: no public subject data was found.");
}

const pages = [
  seo.getHomeSeo(),
  seo.getNotesSeo(),
  ...seo.getSubjectRoutes(subjects),
];
const sitemap = createSitemap(pages, seo);
const robots = [
  "User-agent: *",
  "Allow: /",
  `Sitemap: ${seo.SITE_URL}/sitemap.xml`,
  "",
].join("\n");

await mkdir(publicRoot, { recursive: true });
await writeFile(path.join(publicRoot, "robots.txt"), robots, "utf8");
await writeFile(path.join(publicRoot, "sitemap.xml"), sitemap, "utf8");

const template = await readFile(path.join(distRoot, "index.html"), "utf8");
const websiteHtml = replaceSchema(
  template,
  "website-schema",
  seo.getWebsiteSchema(),
);
const homePage = pages[0];
let homeHtml = addPageMetadata(websiteHtml, homePage, seo);
homeHtml = homeHtml.replace(
  '<div id="root"></div>',
  `<div id="root">${makeNoScriptContent(homePage, subjects, notesByChapterId)}</div>`,
);
await writeFile(path.join(distRoot, "index.html"), homeHtml, "utf8");

for (const page of pages.slice(1)) {
  let pageTemplate = websiteHtml;
  let articleSchema = null;
  if (page.path.startsWith("/chapters/")) {
    const chapterId = page.path.slice("/chapters/".length);
    const chapter = subjects
      .flatMap((subject) => subject.chapters)
      .find((entry) => entry.id === chapterId);
    const notes = notesByChapterId.get(chapterId);
    if (chapter && notes) {
      articleSchema = seo.getChapterArticleSchema(chapter, notes);
    }
  }
  pageTemplate = replaceSchema(pageTemplate, "page-article-schema", articleSchema);
  const routeDirectory = path.join(
    distRoot,
    ...page.path.split("/").filter(Boolean),
  );
  await mkdir(routeDirectory, { recursive: true });
  let html = addPageMetadata(pageTemplate, page, seo);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${makeNoScriptContent(page, subjects, notesByChapterId)}</div>`,
  );
  await writeFile(path.join(routeDirectory, "index.html"), html, "utf8");
}

await Promise.all([
  writeFile(path.join(distRoot, "robots.txt"), robots, "utf8"),
  writeFile(path.join(distRoot, "sitemap.xml"), sitemap, "utf8"),
]);

console.log(
  `Generated robots.txt, sitemap.xml, and route-specific metadata for ${pages.length} public pages.`,
);
