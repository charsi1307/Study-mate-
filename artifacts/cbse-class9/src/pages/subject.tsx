import { useListChapters, getListChaptersQueryKey, useListSubjects, getListSubjectsQueryKey } from "@workspace/api-client-react";
import { Layout } from "@/components/layout";
import { Link, useParams } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { Clock, PlayCircle, FileText, ChevronDown } from "lucide-react";
import type { Chapter } from "@workspace/api-client-react";
import { getNotFoundSeo, getSubjectSeo } from "@/lib/seo-data";
import { usePageSeo } from "@/lib/use-page-seo";

// ---------------------------------------------------------------------------
// Practice papers shown on a subject page.
// To add a paper: upload the PDF to  public/pdfs/<subject>/  and add one line here.
// ---------------------------------------------------------------------------
const PRACTICE_PAPERS: Record<string, { label: string; papers: { title: string; file: string }[] }> = {
  maths: {
    label: "Maths Practice Papers",
    papers: [
      { title: "Practice Paper 1", file: "/pdfs/maths/maths-practice-paper-1.pdf" },
      // { title: "Practice Paper 2", file: "/pdfs/maths/maths-practice-paper-2.pdf" },
      // { title: "Practice Paper 3", file: "/pdfs/maths/maths-practice-paper-3.pdf" },
    ],
  },
  science: {
    label: "Science Practice Papers",
    papers: [
      { title: "Practice Paper 1", file: "/pdfs/science/science-practice-paper-1.pdf" },
      // { title: "Practice Paper 2", file: "/pdfs/science/science-practice-paper-2.pdf" },
      // { title: "Practice Paper 3", file: "/pdfs/science/science-practice-paper-3.pdf" },
    ],
  },
  english: {
    label: "English Practice Papers",
    papers: [
      { title: "Practice Paper 1", file: "/pdfs/english/english-practice-paper-1.pdf" },
      // { title: "Practice Paper 2", file: "/pdfs/english/english-practice-paper-2.pdf" },
      // { title: "Practice Paper 3", file: "/pdfs/english/english-practice-paper-3.pdf" },
    ],
  },
  "social-science": {
    label: "Social Science Practice Papers",
    papers: [
      { title: "Practice Paper 1", file: "/pdfs/social-science/social-science-practice-paper-1.pdf" },
      // { title: "Practice Paper 2", file: "/pdfs/social-science/social-science-practice-paper-2.pdf" },
      // { title: "Practice Paper 3", file: "/pdfs/social-science/social-science-practice-paper-3.pdf" },
    ],
  },
  hindi: {
    label: "Hindi Practice Papers",
    papers: [
      { title: "Practice Paper 1", file: "/pdfs/hindi/hindi-practice-paper-1.pdf" },
      // { title: "Practice Paper 2", file: "/pdfs/hindi/hindi-practice-paper-2.pdf" },
      // { title: "Practice Paper 3", file: "/pdfs/hindi/hindi-practice-paper-3.pdf" },
    ],
  },
};

// Opens a PDF without going through the page router / service worker.
async function openPaper(file: string) {
  try {
    const res = await fetch(file, { cache: "no-store" });
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.includes("pdf")) {
      alert("This PDF is not available yet. Please try again later.");
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank");
    if (!win) window.location.href = url;
  } catch {
    alert("Could not open the PDF. Please check your internet and try again.");
  }
}

function PracticePapers({ subjectId }: { subjectId?: string }) {
  const [open, setOpen] = useState(false);
  const group = subjectId ? PRACTICE_PAPERS[subjectId] : undefined;
  if (!group || group.papers.length === 0) return null;

  return (
    <div className="mb-8">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-center gap-2 rounded-xl border border-primary/70 bg-primary/5 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
        style={{ boxShadow: "0 0 14px hsl(var(--primary) / 0.45), inset 0 0 8px hsl(var(--primary) / 0.12)" }}
      >
        <FileText className="w-4 h-4" />
        {group.label}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="mt-3 grid gap-2">
          {group.papers.map((paper) => (
            <a
              key={paper.file}
              href={paper.file}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                void openPaper(paper.file);
              }}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-card/50 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-card"
            >
              <FileText className="w-4 h-4 text-primary flex-shrink-0" />
              {paper.title}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SubjectDetail() {
  const { subjectId } = useParams();

  const {
    data: subjects,
    isLoading: subjectsLoading,
    error: subjectsError,
  } = useListSubjects({
    query: {
      queryKey: getListSubjectsQueryKey(),
    }
  });

  const subject = subjects?.find(s => s.id === subjectId);
  const subjectSeo =
    subject
      ? getSubjectSeo(subject)
      : !subjectsLoading && (!!subjects || !!subjectsError)
        ? getNotFoundSeo(`/subjects/${subjectId ?? ""}`)
        : {
            title: "CBSE Class 9 Subject Chapters | StudyMate",
            description: "Browse CBSE Class 9 subject chapters, NCERT notes and study resources.",
            path: `/subjects/${subjectId ?? ""}`,
          };
  usePageSeo(subjectSeo);

  const { data: chapters, isLoading, error } = useListChapters(subjectId || "", {
    query: {
      enabled: !!subjectId,
      queryKey: getListChaptersQueryKey(subjectId || ""),
    }
  });

  return (
    <Layout breadcrumbs={[{ label: subject?.name || "Subject" }]}>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
            {subject ? subject.name : <Skeleton className="h-10 w-48" />}
          </h1>
          {subject ? (
            <p className="text-muted-foreground text-lg max-w-2xl">
              {subject.description}
            </p>
          ) : (
            <Skeleton className="h-6 w-96" />
          )}
        </div>

        <PracticePapers subjectId={subjectId} />

        {isLoading ? (
          <div className="grid gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Card key={i} className="border-white/5 bg-card/50">
                <CardContent className="p-4 sm:p-6 flex items-center gap-4 sm:gap-6">
                  <Skeleton className="h-12 w-12 rounded-xl flex-shrink-0" />
                  <div className="flex-grow space-y-2">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-4 w-2/3 hidden sm:block" />
                  </div>
                  <Skeleton className="h-10 w-24 flex-shrink-0" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : error ? (
          <div className="p-8 text-center bg-destructive/10 text-destructive rounded-xl border border-destructive/20">
            Failed to load chapters. Please try again later.
          </div>
        ) : chapters?.length === 0 ? (
          <div className="p-12 text-center bg-card/50 border border-white/5 rounded-xl">
            <h3 className="text-lg font-medium text-foreground mb-2">No chapters available yet</h3>
            <p className="text-muted-foreground">Check back later for new content.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {chapters?.map((chapter: Chapter) => (
              <Link key={chapter.id} href={`/chapters/${chapter.id}`}>
                <Card className="group border-white/5 bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                      {chapter.number}
                    </div>
                    
                    <div className="flex-grow">
                      <h2 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                        {chapter.title}
                      </h2>
                      <p className="text-muted-foreground text-sm line-clamp-2 sm:line-clamp-1 mb-3 sm:mb-0">
                        {chapter.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0 mt-2 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-white/5">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-1.5 opacity-70" />
                        {chapter.duration}
                      </div>
                      <div className="flex items-center text-sm font-medium text-primary">
                        <PlayCircle className="w-5 h-5 mr-1.5" />
                        Start
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
