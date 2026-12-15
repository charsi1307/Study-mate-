import { useEffect, useRef, useState } from "react";
import { useParams } from "wouter";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Sparkles, CheckCircle2, XCircle, BrainCircuit, RefreshCw, AlertCircle, Languages, BookOpen, ListChecks, FileText, Maximize2, Minimize2, ArrowLeft } from "lucide-react";
import { 
  useGetChapter, 
  getGetChapterQueryKey,
  useGetChapterSummary,
  getGetChapterSummaryQueryKey,
  useGetChapterMcqs,
  getGetChapterMcqsQueryKey,
  useGetChapterQuestions,
  getGetChapterQuestionsQueryKey,
  useGetChapterNotes,
  getGetChapterNotesQueryKey,
} from "@workspace/api-client-react";
import { getChapterSeo, getNotFoundSeo } from "@/lib/seo-data";
import { usePageSeo } from "@/lib/use-page-seo";

function getYouTubeVideoId(videoUrl: string): string {
  try {
    const url = new URL(videoUrl);
    const queryId = url.searchParams.get("v");
    if (queryId) return queryId;

    const pathParts = url.pathname.split("/").filter(Boolean);
    if (url.hostname === "youtu.be" || pathParts[0] === "embed") {
      return pathParts.at(-1) ?? "";
    }
  } catch {
    return "";
  }

  return "";
}

type DetailsPanel = "summary" | "notes" | "pyqs" | "mcqs";

function VideoSection({ videoUrl, chapterId }: { videoUrl: string; chapterId: string }) {
  const videoFrameRef = useRef<HTMLIFrameElement>(null);
  const videoStageRef = useRef<HTMLDivElement>(null);
  const preserveFallbackOnExitRef = useRef(false);
  const [stageFullscreen, setStageFullscreen] = useState(false);
  const [fallbackFullscreen, setFallbackFullscreen] = useState(false);
  const [rotatedFallback, setRotatedFallback] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedDetailsPanel, setSelectedDetailsPanel] = useState<DetailsPanel | null>(null);

  const isAppFullscreen = stageFullscreen || fallbackFullscreen;

  const lockLandscape = async () => {
    try {
      const orientation = window.screen?.orientation as
        | (ScreenOrientation & {
            lock?: (orientation: "landscape") => Promise<void>;
          })
        | undefined;
      if (!orientation?.lock) return false;
      await orientation.lock("landscape");
      return true;
    } catch {
      return false;
    }
  };

  const unlockOrientation = () => {
    try {
      const orientation = window.screen?.orientation as
        | (ScreenOrientation & { unlock?: () => void })
        | undefined;
      orientation?.unlock?.();
    } catch {
      // Ignore unsupported orientation APIs.
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      const fullscreenElement =
        document.fullscreenElement ??
        (document as Document & { webkitFullscreenElement?: Element | null })
          .webkitFullscreenElement;

      if (fullscreenElement === videoStageRef.current) {
        setStageFullscreen(true);
        setFallbackFullscreen(false);
        return;
      }

      if (fullscreenElement === videoFrameRef.current) {
        void lockLandscape().then((locked) => {
          if (!locked && window.matchMedia("(max-width: 767px) and (orientation: portrait)").matches) {
            setRotatedFallback(true);
          }
        });
        return;
      }

      if (preserveFallbackOnExitRef.current) {
        preserveFallbackOnExitRef.current = false;
        setStageFullscreen(false);
        setFallbackFullscreen(true);
        setRotatedFallback(true);
        unlockOrientation();
        return;
      }

      setStageFullscreen(false);
      setFallbackFullscreen(false);
      setRotatedFallback(false);
      setDetailsOpen(false);
      setSelectedDetailsPanel(null);
      unlockOrientation();
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);

    const handleFallbackOrientationChange = () => {
      if (!videoStageRef.current?.classList.contains("video-stage--fallback")) return;
      setRotatedFallback(
        window.matchMedia("(max-width: 767px) and (orientation: portrait)").matches,
      );
    };
    window.addEventListener("orientationchange", handleFallbackOrientationChange);
    window.addEventListener("resize", handleFallbackOrientationChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
      window.removeEventListener("orientationchange", handleFallbackOrientationChange);
      window.removeEventListener("resize", handleFallbackOrientationChange);
    };
  }, []);

  const enterFullscreen = async () => {
    const stage = videoStageRef.current;
    if (!stage) return;

    let nativeFullscreen = false;
    try {
      if (!stage.requestFullscreen) throw new Error("Fullscreen API unavailable");
      await stage.requestFullscreen();
      nativeFullscreen = true;
      setStageFullscreen(true);
      setFallbackFullscreen(false);
    } catch {
      // Keep a usable in-page fullscreen view when native fullscreen is unavailable.
      setStageFullscreen(false);
      setFallbackFullscreen(true);
    }

    const locked = await lockLandscape();
    const shouldRotateFallback =
      !locked &&
      window.matchMedia("(max-width: 767px) and (orientation: portrait)").matches;

    if (nativeFullscreen && shouldRotateFallback) {
      // Fullscreen top-layer styles can prevent a CSS rotation. Leave native
      // fullscreen before applying the rotated in-page fallback.
      preserveFallbackOnExitRef.current = true;
      try {
        await document.exitFullscreen?.();
      } catch {
        preserveFallbackOnExitRef.current = false;
      }

      if (document.fullscreenElement !== stage) {
        setStageFullscreen(false);
        setFallbackFullscreen(true);
        setRotatedFallback(true);
      } else {
        preserveFallbackOnExitRef.current = false;
        setStageFullscreen(true);
        setFallbackFullscreen(false);
        setRotatedFallback(false);
      }
      return;
    }

    setRotatedFallback(shouldRotateFallback);
  };

  const exitFullscreen = async () => {
    if (
      document.fullscreenElement === videoStageRef.current &&
      document.exitFullscreen
    ) {
      try {
        await document.exitFullscreen();
      } catch {
        // Fall back to closing the in-page fullscreen view.
      }
    }
    setStageFullscreen(false);
    setFallbackFullscreen(false);
    setRotatedFallback(false);
    setDetailsOpen(false);
    setSelectedDetailsPanel(null);
    unlockOrientation();
  };

  if (!videoUrl) {
    return (
      <div className="aspect-video w-full rounded-2xl border border-white/10 bg-black/40 flex items-center justify-center p-6 text-center text-muted-foreground">
        A verified full-chapter video is not available for this chapter yet.
      </div>
    );
  }

  const videoId = getYouTubeVideoId(videoUrl);

  return (
    <div>
      <style>{`
        .video-stage--fullscreen {
          position: fixed !important;
          inset: 0 !important;
          z-index: 9999 !important;
          display: flex !important;
          width: 100vw !important;
          height: 100dvh !important;
          max-width: none !important;
          max-height: none !important;
          align-items: center;
          justify-content: center;
          overflow: hidden !important;
          border: 0 !important;
          border-radius: 0 !important;
          background: #000 !important;
        }
        .video-stage--fallback.video-stage--fullscreen {
          position: fixed !important;
          inset: 0 !important;
        }
        .video-stage--fullscreen .video-stage-player {
          display: flex;
          width: 100%;
          height: 100%;
          min-width: 0;
          align-items: center;
          justify-content: center;
          background: #000;
        }
        .video-stage-player {
          display: flex;
          width: 100%;
          height: 100%;
          min-width: 0;
          align-items: center;
          justify-content: center;
          background: #000;
        }
        .video-stage--fullscreen .chapter-video-embed {
          display: block;
          width: min(100%, 177.7778dvh);
          height: auto;
          max-width: 100%;
          aspect-ratio: 16 / 9;
          flex: none;
          background: #000;
        }
        .video-stage--fullscreen.video-stage--details-open {
          display: grid !important;
          align-items: stretch;
          grid-template-columns: minmax(0, 1fr) minmax(220px, 30vw);
        }
        .video-stage--details-open .video-stage-player {
          grid-column: 1;
          grid-row: 1;
        }
        .video-stage--details-open .chapter-video-embed {
          width: min(100%, 177.7778dvh);
        }
        .video-stage--details {
          display: flex;
          min-width: 0;
          min-height: 0;
          flex-direction: column;
          grid-column: 2;
          grid-row: 1;
          z-index: 2;
          overflow: hidden;
          padding: 72px 16px 16px;
          border-left: 1px solid rgba(255,255,255,.1);
          background: #0c0c15;
        }
        .video-stage-details-header {
          flex: none;
          padding-bottom: 10px;
        }
        .video-stage-details-content {
          min-width: 0;
          min-height: 0;
          flex: 1;
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: 0 2px 12px 0;
        }
        .video-stage--fullscreen .video-stage-toolbar {
          position: absolute;
          z-index: 3;
          top: max(12px, env(safe-area-inset-top));
          right: max(12px, env(safe-area-inset-right));
          display: flex;
          gap: 8px;
        }
        .video-stage:fullscreen::backdrop,
        .video-stage:-webkit-full-screen::backdrop {
          background: #000;
        }
        .video-stage--rotated-fallback {
          transform: none;
        }
        @media (max-width: 767px) and (orientation: portrait) {
          .video-stage--rotated-fallback.video-stage--fullscreen {
            top: 50% !important;
            left: 50% !important;
            right: auto !important;
            bottom: auto !important;
            width: 100dvh !important;
            height: 100vw !important;
            transform: translate(-50%, -50%) rotate(90deg) !important;
          }
          .video-stage--rotated-fallback .chapter-video-embed {
            width: min(100%, 177.7778vw);
          }
          .video-stage--rotated-fallback.video-stage--details-open {
            grid-template-columns: minmax(0, 1fr) minmax(220px, 30dvh);
          }
        }
      `}</style>
      <div
        ref={videoStageRef}
        className={[
          "video-stage relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-xl",
          isAppFullscreen && "video-stage--fullscreen",
          fallbackFullscreen && "video-stage--fallback",
          rotatedFallback && "video-stage--rotated-fallback",
          detailsOpen && "video-stage--details-open",
        ].filter(Boolean).join(" ")}
      >
        <div className="video-stage-player">
          <iframe
            ref={videoFrameRef}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&fs=1&controls=1`}
            title="Chapter Video"
            className="chapter-video-embed h-full w-full"
            allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-presentation"
            referrerPolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>

        {isAppFullscreen && (
          <>
            <div className="video-stage-toolbar">
              <Button
                type="button"
                size="sm"
                className="bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
                aria-expanded={detailsOpen}
                onClick={() => {
                  setDetailsOpen((open) => !open);
                  setSelectedDetailsPanel(null);
                }}
              >
                {detailsOpen ? "Hide Details" : "More Details"}
              </Button>
              <Button
                type="button"
                size="icon"
                variant="secondary"
                className="bg-black/75 text-white hover:bg-black"
                aria-label="Exit fullscreen"
                onClick={() => void exitFullscreen()}
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
            </div>

            {detailsOpen && (
              <aside className="video-stage--details" aria-label="Chapter details">
                {selectedDetailsPanel ? (
                  <>
                    <div className="video-stage-details-header">
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="w-full justify-start gap-2 text-white hover:bg-white/10 hover:text-white"
                        onClick={() => setSelectedDetailsPanel(null)}
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back to More Details
                      </Button>
                    </div>
                    <div className="video-stage-details-content">
                      {selectedDetailsPanel === "summary" && <SummarySection chapterId={chapterId} />}
                      {selectedDetailsPanel === "notes" && <NotesSection chapterId={chapterId} />}
                      {selectedDetailsPanel === "pyqs" && <PracticeQuestionsSection chapterId={chapterId} />}
                      {selectedDetailsPanel === "mcqs" && <McqSection chapterId={chapterId} />}
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="mb-3 text-base font-semibold text-white">More Details</h2>
                    <div className="grid gap-2">
                      {[
                        { label: "AI Summary", icon: "🤖", panel: "summary" },
                        { label: "Notes", icon: "📝", panel: "notes" },
                        { label: "PYQs", icon: "📚", panel: "pyqs" },
                        { label: "MCQs", icon: "❓", panel: "mcqs" },
                      ].map((item) => (
                        <button
                          key={item.panel}
                          type="button"
                          className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 text-left text-sm font-medium text-white transition-colors hover:border-primary/60 hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          onClick={() => setSelectedDetailsPanel(item.panel as DetailsPanel)}
                        >
                          <span aria-hidden="true" className="text-lg">{item.icon}</span>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </aside>
            )}
          </>
        )}
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="video-stage-inline-control mt-2 gap-2 border-primary/40 text-primary hover:bg-primary/10"
        onClick={() => void enterFullscreen()}
      >
        <Maximize2 className="h-4 w-4" />
        Fullscreen
      </Button>
    </div>
  );
}

function SummarySection({ chapterId }: { chapterId: string }) {
  const { data: summary, isLoading, error } = useGetChapterSummary(chapterId, {
    query: {
      enabled: !!chapterId,
      queryKey: getGetChapterSummaryQueryKey(chapterId),
    }
  });
  const [activeTab, setActiveTab] = useState<'english' | 'hinglish'>('english');

  if (isLoading) {
    return (
      <Card className="border-white/5 bg-card/50">
        <CardHeader>
          <h2 className="flex items-center gap-2 text-primary text-2xl font-semibold leading-none tracking-tight">
            <Sparkles className="w-5 h-5" /> AI Summary
          </h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2 mb-4">
            <Skeleton className="h-9 w-28" />
            <Skeleton className="h-9 w-28" />
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/5" />
          <div className="pt-4 space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !summary) {
    return (
      <Card className="border-white/5 bg-card/50">
        <CardHeader>
          <h2 className="flex items-center gap-2 text-primary text-2xl font-semibold leading-none tracking-tight">
            <Sparkles className="w-5 h-5" /> AI Summary
          </h2>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-3 py-8 text-center text-muted-foreground">
          <AlertCircle className="w-8 h-8 text-destructive/60" />
          <p>Could not load the AI summary. The server may still be warming up.</p>
          <Button size="sm" variant="outline" onClick={() => window.location.reload()} className="gap-2">
            <RefreshCw className="w-4 h-4" /> Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  const isEnglish = activeTab === 'english';
  const currentSummary = isEnglish ? summary.summary : summary.hinglishSummary;
  const currentKeyPoints = isEnglish ? summary.keyPoints : summary.hinglishKeyPoints;

  return (
    <Card className="border-white/5 bg-primary/5 border-primary/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <CardHeader>
        <h2 className="flex items-center gap-2 text-primary text-2xl font-semibold leading-none tracking-tight">
          <Sparkles className="w-5 h-5" /> AI Summary
        </h2>
      </CardHeader>
      <CardContent className="space-y-6 relative z-10">
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={isEnglish ? 'default' : 'outline'}
            onClick={() => setActiveTab('english')}
            className="gap-1.5"
          >
            <BookOpen className="w-4 h-4" /> English
          </Button>
          <Button
            size="sm"
            variant={!isEnglish ? 'default' : 'outline'}
            onClick={() => setActiveTab('hinglish')}
            className="gap-1.5"
          >
            <Languages className="w-4 h-4" /> Hinglish
          </Button>
        </div>

        <p className="text-foreground/90 leading-relaxed">
          {currentSummary}
        </p>
        <div>
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-primary" /> {isEnglish ? 'Key Takeaways' : 'Main Points (Asaan Bhasha)'}
          </h3>
          <ul className="space-y-3">
            {currentKeyPoints?.map((point, i) => (
              <li key={i} className="flex gap-3 text-muted-foreground items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0 shadow-[0_0_8px_var(--primary)]" />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

function NotesSection({ chapterId }: { chapterId: string }) {
  const { data: notes, isLoading, error } = useGetChapterNotes(chapterId, {
    query: {
      enabled: !!chapterId,
      queryKey: getGetChapterNotesQueryKey(chapterId),
    }
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" /> Notes
        </h2>
        <Card className="border-white/5 bg-card/50">
          <CardContent className="space-y-4 p-6">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/4" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !notes) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" /> Notes
        </h2>
        <Card className="border-white/5 bg-card/50">
          <CardContent className="py-8 text-center text-muted-foreground">
            <AlertCircle className="w-6 h-6 text-destructive/60 mx-auto mb-2" />
            <p>Notes not available for this chapter.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold flex items-center gap-2">
        <FileText className="w-5 h-5 text-primary" /> Notes
      </h2>
      <Card className="border-white/5 bg-card/50">
        <CardContent className="space-y-6 p-6">
          {notes.definitions && notes.definitions.length > 0 && (
            <div>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2 text-sm uppercase tracking-wide text-primary/80">
                <BookOpen className="w-4 h-4" /> Definitions
              </h3>
              <ul className="space-y-2">
                {notes.definitions.map((def, i) => (
                  <li key={i} className="flex gap-3 text-muted-foreground items-start text-sm leading-relaxed">
                    <div className="w-1 h-1 rounded-full bg-primary/60 mt-2 flex-shrink-0" />
                    <span>{def}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {notes.formulas && notes.formulas.length > 0 && (
            <div>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2 text-sm uppercase tracking-wide text-primary/80">
                <ListChecks className="w-4 h-4" /> Formulas
              </h3>
              <ul className="space-y-2">
                {notes.formulas.map((f, i) => (
                  <li key={i} className="flex gap-3 text-muted-foreground items-start text-sm leading-relaxed">
                    <div className="w-1 h-1 rounded-full bg-primary/60 mt-2 flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {notes.keyPoints && notes.keyPoints.length > 0 && (
            <div>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2 text-sm uppercase tracking-wide text-primary/80">
                <Sparkles className="w-4 h-4" /> Key Points
              </h3>
              <ul className="space-y-2">
                {notes.keyPoints.map((k, i) => (
                  <li key={i} className="flex gap-3 text-muted-foreground items-start text-sm leading-relaxed">
                    <div className="w-1 h-1 rounded-full bg-primary/60 mt-2 flex-shrink-0" />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {notes.summary && (
            <div className="pt-2 border-t border-white/10">
              <p className="text-sm text-muted-foreground leading-relaxed">{notes.summary}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function PracticeQuestionsSection({ chapterId }: { chapterId: string }) {
  const { data: chapterQuestions, isLoading, error } = useGetChapterQuestions(chapterId, {
    query: {
      enabled: !!chapterId,
      queryKey: getGetChapterQuestionsQueryKey(chapterId),
    }
  });

  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggleAnswer = (index: number) => {
    setExpanded(prev => ({ ...prev, [index]: !prev[index] }));
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-xl font-bold">Previous Year Questions</h2>
        </div>
        {[1, 2, 3].map(i => (
          <Card key={i} className="border-white/5 bg-card/50">
            <CardContent className="p-6 space-y-4">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error || !chapterQuestions || !chapterQuestions.questions || chapterQuestions.questions.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-xl font-bold">Previous Year Questions</h2>
        </div>
        <Card className="border-white/5 bg-card/50">
          <CardContent className="flex flex-col items-center gap-3 py-8 text-center text-muted-foreground">
            <AlertCircle className="w-8 h-8 text-destructive/60" />
            <p>Could not load practice questions. The server may still be warming up.</p>
            <Button size="sm" variant="outline" onClick={() => window.location.reload()} className="gap-2">
              <RefreshCw className="w-4 h-4" /> Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const questions = chapterQuestions.questions;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <h2 className="text-xl font-bold">Previous Year Questions</h2>
        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
          {questions.length} questions
        </span>
      </div>
      
      {questions.map((q, index) => (
        <Card key={index} className="border-white/5 bg-card overflow-hidden">
          <div className="h-1 w-full bg-muted">
            <div className="h-full bg-primary/50" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
          </div>
          <CardContent className="p-6">
            <div className="flex items-start gap-3 mb-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                {index + 1}
              </span>
              <div className="flex-1">
                <p className="text-lg font-medium leading-relaxed">
                  {q.question}
                </p>
              </div>
              <span className={`flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold ${
                q.marks === 5 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                q.marks === 3 ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                'bg-green-500/10 text-green-400 border border-green-500/20'
              }`}>
                {q.marks} marks
              </span>
            </div>

            <div className="ml-11">
              <Button
                variant="outline"
                size="sm"
                onClick={() => toggleAnswer(index)}
                className={`w-full sm:w-auto transition-all ${
                  expanded[index] ? 'bg-primary/10 border-primary/30 text-primary' : ''
                }`}
              >
                {expanded[index] ? 'Hide Answer' : 'View Answer'}
              </Button>
              
              {expanded[index] && (
                <div className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/10 text-foreground/90 leading-relaxed whitespace-pre-line">
                  {q.answer}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function McqSection({ chapterId }: { chapterId: string }) {
  const { data: mcqs, isLoading } = useGetChapterMcqs(chapterId, {
    query: {
      enabled: !!chapterId,
      queryKey: getGetChapterMcqsQueryKey(chapterId),
    }
  });

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (revealed[questionId]) return;
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleCheck = (questionId: string) => {
    if (selectedAnswers[questionId] !== undefined) {
      setRevealed(prev => ({ ...prev, [questionId]: true }));
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-bold">MCQ Practice</h2>
        <p className="text-sm text-muted-foreground flex items-center gap-2 animate-pulse">
          <BrainCircuit className="w-4 h-4 text-primary" />
          Generating MCQ questions… this takes about 15–20 seconds
        </p>
        {[1, 2].map(i => (
          <Card key={i} className="border-white/5 bg-card/50">
            <CardContent className="p-6 space-y-4">
              <Skeleton className="h-6 w-3/4" />
              <div className="grid gap-3">
                {[1, 2, 3, 4].map(j => <Skeleton key={j} className="h-12 w-full" />)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!mcqs || mcqs.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-bold">MCQ Practice</h2>
        <Card className="border-white/5 bg-card/50">
          <CardContent className="flex flex-col items-center gap-3 py-8 text-center text-muted-foreground">
            <AlertCircle className="w-8 h-8 text-destructive/60" />
            <p>Could not load MCQ questions. The server may still be warming up.</p>
            <Button size="sm" variant="outline" onClick={() => window.location.reload()} className="gap-2">
              <RefreshCw className="w-4 h-4" /> Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <h2 className="text-xl font-bold">MCQ Practice</h2>
        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
          {mcqs.length} MCQs
        </span>
      </div>
      
      {mcqs.map((mcq, index) => {
        const isRevealed = revealed[mcq.id];
        const selectedIndex = selectedAnswers[mcq.id];
        
        return (
          <Card key={mcq.id} className="border-white/5 bg-card overflow-hidden">
            <div className="h-1 w-full bg-muted">
              <div className="h-full bg-primary/50" style={{ width: `${((index + 1) / mcqs.length) * 100}%` }} />
            </div>
            <CardContent className="p-6">
              <p className="text-lg font-medium mb-6">
                <span className="text-muted-foreground mr-2">{index + 1}.</span>
                {mcq.question}
              </p>

              <div className="grid gap-3 mb-6">
                {mcq.options.map((option, optIdx) => {
                  const isSelected = selectedIndex === optIdx;
                  const isCorrect = mcq.correctIndex === optIdx;
                  
                  let optionClass = "border-white/10 hover:border-primary/50 hover:bg-primary/5 cursor-pointer";
                  let icon = null;

                  if (isRevealed) {
                    optionClass = "cursor-default border-white/5 opacity-50";
                    if (isCorrect) {
                      optionClass = "border-green-500 bg-green-500/10 opacity-100 text-green-500 font-medium";
                      icon = <CheckCircle2 className="w-5 h-5 text-green-500" />;
                    } else if (isSelected && !isCorrect) {
                      optionClass = "border-destructive bg-destructive/10 opacity-100 text-destructive font-medium";
                      icon = <XCircle className="w-5 h-5 text-destructive" />;
                    }
                  } else if (isSelected) {
                    optionClass = "border-primary bg-primary/10 text-primary font-medium shadow-[0_0_15px_var(--primary)_inset] opacity-100";
                  }

                  return (
                    <div 
                      key={optIdx}
                      onClick={() => handleSelect(mcq.id, optIdx)}
                      className={`p-4 rounded-xl border transition-all flex items-center justify-between ${optionClass}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-md flex items-center justify-center text-sm font-semibold border ${isRevealed && isCorrect ? 'border-green-500 text-green-500 bg-green-500/10' : isRevealed && isSelected ? 'border-destructive text-destructive bg-destructive/10' : isSelected ? 'border-primary text-primary bg-primary/20' : 'border-white/20 text-muted-foreground'}`}>
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{option}</span>
                      </div>
                      {icon}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                {!isRevealed ? (
                  <Button 
                    onClick={() => handleCheck(mcq.id)}
                    disabled={selectedIndex === undefined}
                    className="w-full sm:w-auto font-semibold"
                  >
                    Check Answer
                  </Button>
                ) : (
                  <div className={`p-4 rounded-xl flex-1 text-sm ${selectedIndex === mcq.correctIndex ? 'bg-green-500/10 text-green-200 border border-green-500/20' : 'bg-destructive/10 text-red-200 border border-destructive/20'}`}>
                    <span className="font-bold block mb-1">Explanation:</span>
                    {mcq.explanation}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export default function ChapterDetail() {
  const { chapterId } = useParams();

  const { data: chapter, isLoading, error } = useGetChapter(chapterId || "", {
    query: {
      enabled: !!chapterId,
      queryKey: getGetChapterQueryKey(chapterId || ""),
    }
  });

  const chapterPath = `/chapters/${chapterId ?? ""}`;
  usePageSeo(
    chapter
      ? getChapterSeo(chapter)
      : error
        ? getNotFoundSeo(chapterPath)
        : {
            title: "CBSE Class 9 NCERT Chapter | StudyMate",
            description: "Explore CBSE Class 9 NCERT chapter notes, solutions, MCQs, PYQs and study videos.",
            path: chapterPath,
          },
  );

  return (
    <Layout 
      breadcrumbs={[
        ...(chapter ? [{ label: chapter.subjectName, href: `/subjects/${chapter.subjectId}` }] : []),
        { label: chapter ? `Chapter ${chapter.number}` : "Chapter" }
      ]}
    >
      <article className="container mx-auto px-4 py-8 max-w-4xl space-y-10">
        
        {/* Header */}
        <header>
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-5 w-1/2" />
            </div>
          ) : chapter ? (
            <div>
              <div className="text-primary font-semibold tracking-wide text-sm uppercase mb-2">
                Chapter {chapter.number}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
                {chapter.title}
              </h1>
              <p className="text-muted-foreground text-lg">
                {chapter.description}
              </p>
            </div>
          ) : null}
        </header>

        {/* Content */}
        {isLoading ? (
          <Skeleton className="aspect-video w-full rounded-2xl" />
        ) : error ? (
           <div className="p-8 text-center bg-destructive/10 text-destructive rounded-xl border border-destructive/20">
            Failed to load chapter content. Please try again later.
          </div>
        ) : chapter ? (
          <>
            <VideoSection videoUrl={chapter.videoUrl} chapterId={chapter.id} />
            <div id="chapter-ai-summary" className="scroll-mt-6">
              <SummarySection chapterId={chapter.id} />
            </div>
            <div id="chapter-notes" className="scroll-mt-6">
              <NotesSection chapterId={chapter.id} />
            </div>
            <div className="h-px bg-border/50 w-full" />
            <div id="chapter-pyqs" className="scroll-mt-6">
              <PracticeQuestionsSection chapterId={chapter.id} />
            </div>
            <div className="h-px bg-border/50 w-full" />
            <div id="chapter-mcqs" className="scroll-mt-6">
              <McqSection chapterId={chapter.id} />
            </div>
          </>
        ) : null}
      </article>
    </Layout>
  );
}
