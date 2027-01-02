// Cloudflare Worker: serves the website files AND the /api data itself (no Render needed for normal pages).
// Anything it does not know (e.g. AI summaries for chapters without saved content) is forwarded to Render as before.
import { subjects, getSubjectById, getChapterById } from "./artifacts/api-server/src/data/content";
import { allNotes, getNotesByChapterId, getNotesBySubjectId } from "./artifacts/api-server/src/data/notes";
import { allQuestions, getQuestionsByChapterId, getQuestionsBySubjectId } from "./artifacts/api-server/src/data/questions";
import { staticSummaries, staticMcqs } from "./artifacts/api-server/src/data/static-ai";

const RENDER = "https://study-mate-9th.onrender.com";

const HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "public, max-age=300",
};

const memo = new Map();

function reply(key, build) {
  let body = memo.get(key);
  if (body === undefined) {
    body = JSON.stringify(build());
    if (memo.size < 300) memo.set(key, body);
  }
  return new Response(body, { status: 200, headers: HEADERS });
}

function notFound(message) {
  return new Response(JSON.stringify({ error: message }), {
    status: 404,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function param(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

// Returns a Response, or null when this route should be forwarded to Render.
function handleApi(url) {
  const path = url.pathname.replace(/\/+$/, "");
  const key = path + url.search;
  let m;

  if (path === "/api/healthz") return reply(key, () => ({ status: "ok" }));

  if (path === "/api/subjects") {
    return reply(key, () =>
      subjects.map((s) => ({
        id: s.id,
        name: s.name,
        description: s.description,
        icon: s.icon,
        color: s.color,
        chapterCount: s.chapters.length,
      })),
    );
  }

  if ((m = path.match(/^\/api\/subjects\/([^/]+)\/chapters$/))) {
    const subject = getSubjectById(param(m[1]));
    if (!subject) return notFound("Subject not found");
    return reply(key, () =>
      subject.chapters.map((c) => ({
        id: c.id,
        subjectId: c.subjectId,
        number: c.number,
        title: c.title,
        description: c.description,
        videoUrl: c.videoUrl,
        youtubeVideoId: c.youtubeVideoId,
        duration: c.duration,
      })),
    );
  }

  if ((m = path.match(/^\/api\/chapters\/([^/]+)\/summary$/))) {
    const chapter = getChapterById(param(m[1]));
    if (!chapter) return notFound("Chapter not found");
    const saved = staticSummaries[chapter.id];
    if (!saved) return null;
    return reply(key, () => ({ chapterId: chapter.id, ...saved }));
  }

  if ((m = path.match(/^\/api\/chapters\/([^/]+)\/mcqs$/))) {
    const chapter = getChapterById(param(m[1]));
    if (!chapter) return notFound("Chapter not found");
    const saved = staticMcqs[chapter.id];
    if (!saved) return null;
    return reply(key, () => saved);
  }

  if ((m = path.match(/^\/api\/chapters\/([^/]+)$/))) {
    const chapter = getChapterById(param(m[1]));
    if (!chapter) return notFound("Chapter not found");
    const subject = getSubjectById(chapter.subjectId);
    return reply(key, () => ({ ...chapter, subjectName: subject?.name ?? "" }));
  }

  if (path === "/api/notes") {
    const subjectId = url.searchParams.get("subjectId");
    return reply(key, () => (subjectId ? getNotesBySubjectId(subjectId) : allNotes));
  }
  if ((m = path.match(/^\/api\/notes\/([^/]+)$/))) {
    const notes = getNotesByChapterId(param(m[1]));
    if (!notes) return notFound("Notes not found");
    return reply(key, () => notes);
  }

  if (path === "/api/questions") {
    const subjectId = url.searchParams.get("subjectId");
    return reply(key, () => (subjectId ? getQuestionsBySubjectId(subjectId) : allQuestions));
  }
  if ((m = path.match(/^\/api\/questions\/([^/]+)$/))) {
    const questions = getQuestionsByChapterId(param(m[1]));
    if (!questions) return notFound("Questions not found");
    return reply(key, () => questions);
  }

  return null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      if (request.method === "GET" || request.method === "HEAD") {
        const local = handleApi(url);
        if (local) return local;
      }
      // Not handled here: forward to the old Render backend.
      return fetch(new Request(RENDER + url.pathname + url.search, request));
    }

    return env.ASSETS.fetch(request);
  },
};
