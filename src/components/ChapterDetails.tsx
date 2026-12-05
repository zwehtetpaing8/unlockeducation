import React from "react";
import { useState, useEffect } from "react";
import { Chapter } from "../types";
import Latex from "./Latex";
import Visualizer from "./Visualizers";
import PracticeQuiz from "./PracticeQuiz";
import VideoLessons from "./VideoLessons";
import { useYoutubeVideos, getChapterPlaylist } from "../data/youtubeVideos";
import { pdfResources } from "../data/pdfResources";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Award,
  Compass,
  Calculator,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  List,
  Check,
  GraduationCap,
  PlayCircle,
  X,
  Maximize,
  Minimize,
  Menu,
  FileText,
  Download,
  Eye,
  Clock,
} from "lucide-react";

interface ChapterDetailsProps {
  chapter: Chapter;
  onNavigateHome?: () => void;
  onSelectChapter?: (id: number) => void;
  isCompleted?: boolean;
  onToggleComplete?: (id: number, completed: boolean) => void;
  isReadingMode?: boolean;
  onToggleReadingMode?: () => void;
  onOpenChapterMenu?: () => void;
  onNavigateToVideos?: () => void;
  onOpenPdf?: (pdfId: string) => void;
}

interface ContentSection {
  title: string;
  content: string;
}


function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

interface InnerHeader {
  level: number;
  text: string;
  id: string;
}

function extractInnerHeaders(content: string): InnerHeader[] {
  const lines = content.split('\n');
  const headers: InnerHeader[] = [];
  for (const line of lines) {
    const match = line.match(/^(#{1,6})\s+(.+)$/);
    if (match) {
      headers.push({
        level: match[1].length,
        text: match[2].replace(/\*/g, '').trim(),
        id: slugify(match[2].trim())
      });
    }
  }
  return headers;
}

function parseMarkdownSections(markdown: string): ContentSection[] {
  const lines = markdown.split("\n");
  const sections: ContentSection[] = [];
  let currentTitle = "Welcome";
  let currentLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^(###|##)\s+(.+)$/);
    if (match) {
      if (currentLines.join("").trim().length > 0) {
        sections.push({
          title: currentTitle,
          content: currentLines.join("\n").trim(),
        });
        currentLines = [];
      }
      currentTitle = match[2].replace(/\*/g, "").trim();
    } else {
      if (line.trim() === "---" && currentLines.join("").trim().length === 0) {
        continue;
      }
      currentLines.push(line);
    }
  }

  if (currentLines.length > 0 || sections.length === 0) {
    sections.push({
      title: currentTitle,
      content: currentLines.join("\n").trim(),
    });
  }

  return sections;
}

export default function ChapterDetails({
  chapter,
  onNavigateHome,
  onSelectChapter,
  isCompleted = false,
  onToggleComplete,
  isReadingMode,
  onToggleReadingMode,
  onOpenChapterMenu,
  onNavigateToVideos,
  onOpenPdf,
}: ChapterDetailsProps) {
  const [activeTab, setActiveTab] = useState<
    "study" | "formulas" | "visualizer" | "quiz" | "videos"
  >("study");
  const { library: youtubeLibrary } = useYoutubeVideos();
  const chapterPlaylist = getChapterPlaylist(youtubeLibrary, chapter.id);
  const chapterVideoCount = chapterPlaylist?.videos.length || 0;
  const chapterPdfs = pdfResources.filter(
    (p) => p.chapterId === chapter.id && p.available
  );
  const [activeSectionIndex, setActiveSectionIndex] = useState<number>(0);
  const [isMobileOutlineOpen, setIsMobileOutlineOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"sections" | "full">("sections");
  const [readProgress, setReadProgress] = useState(0);

  // Track vertical reading progress on study tab
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
      } else {
        setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, [chapter.id, activeTab, activeSectionIndex, viewMode]);

  // Reset active section and tab whenever the chapter selection changes
  useEffect(() => {
    setActiveSectionIndex(0);
    setActiveTab("study");
    setIsMobileOutlineOpen(false);
    setViewMode("sections");
  }, [chapter.id]);

  // Scroll to top of the content container on section, tab, or viewMode changes
  useEffect(() => {
    if (viewMode === "sections") {
      const mainEl = document.querySelector("main");
      if (mainEl) {
        mainEl.scrollTo({ top: 0, behavior: "instant" });
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [activeSectionIndex, activeTab, viewMode]);

  useEffect(() => {
    if (!isMobileOutlineOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileOutlineOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOutlineOpen]);


  const handleSubheaderClick = (e: React.MouseEvent, idx: number, id: string) => {
    e.stopPropagation();
    setActiveSectionIndex(idx);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  const handleSectionClick
 = (idx: number) => {
    setActiveSectionIndex(idx);
    if (viewMode === "full") {
      const element = document.getElementById(`section-${idx}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const sections = parseMarkdownSections(chapter.content);
  const activeSection = sections[activeSectionIndex] || sections[0];

  const isPublished = [1, 2, 3, 4, 5].includes(chapter.id);

  if (!isPublished) {
    return (
      <div className="space-y-6">
        {/* Open-Canvas Editorial Chapter Header (Upcoming / Resources Live) */}
        <header className="pt-1 pb-6 md:pb-7 border-b border-slate-200/90 dark:border-slate-800/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                  Chapter {String(chapter.id).padStart(2, "0")}
                </span>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                <span>Unlock Education</span>
                {(chapterPdfs.length > 0 || chapterVideoCount > 0) && (
                  <>
                    <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                    <span className="text-emerald-600 dark:text-emerald-400">Resources Available</span>
                  </>
                )}
              </div>

              <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl text-slate-950 dark:text-white tracking-[-0.02em] leading-[1.12] text-balance">
                {chapter.title}
              </h2>

              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                <Latex text={chapter.tagline} />
              </div>
            </div>
            {onOpenChapterMenu && (
              <div className="flex shrink-0">
                <button
                  type="button"
                  onClick={onOpenChapterMenu}
                  className="inline-flex items-center gap-2 px-4 min-h-[40px] bg-white dark:bg-slate-900/80 hover:bg-slate-100/80 dark:hover:bg-slate-800 border border-slate-300/80 dark:border-slate-700/80 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                >
                  <Menu className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                  <span>All Chapters</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Connected PDF Notes & Study Files for this Chapter (e.g. Chapter 9 Extreme Values) */}
        {chapterPdfs.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display font-semibold text-base md:text-lg text-slate-950 dark:text-white tracking-[-0.015em]">
                Chapter {chapter.id} Study PDFs
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {chapterPdfs.length} {chapterPdfs.length === 1 ? "file" : "files"} available
              </span>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden">
              {chapterPdfs.map((pdf) => {
                const catLabel =
                  pdf.category === "notes"
                    ? "Lesson Notes"
                    : pdf.category === "questions"
                    ? "Questions Only"
                    : "Worked Solutions";
                return (
                  <div
                    key={pdf.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div className="w-12 h-16 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shrink-0 flex items-center justify-center">
                        {pdf.pages[0] ? (
                          <img
                            src={`${pdf.pages[0]}?v=hd2`}
                            alt={`${pdf.fileName} cover`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <FileText className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <h4 className="font-display font-semibold text-sm text-slate-950 dark:text-white leading-snug">
                          {pdf.fileName}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {catLabel} · {pdf.pageCount} Pages
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-end gap-2 shrink-0">
                      {onOpenPdf && (
                        <button
                          type="button"
                          onClick={() => onOpenPdf(pdf.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Read Online</span>
                        </button>
                      )}
                      <a
                        href={pdf.pdfUrl}
                        download={pdf.downloadName}
                        className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* If this upcoming chapter already has YouTube videos (e.g. Chapter 9), show them right away */}
        {chapterVideoCount > 0 && (
          <section className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display font-semibold text-base md:text-lg text-slate-950 dark:text-white tracking-[-0.015em]">
                Chapter {chapter.id} Video Lessons
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {chapterVideoCount} {chapterVideoCount === 1 ? "video" : "videos"}
              </span>
            </div>
            <VideoLessons
              chapterId={chapter.id}
              chapterTitle={chapter.title}
              onOpenAllVideos={onNavigateToVideos}
            />
          </section>
        )}

        {/* Clean Editorial Status Card for Upcoming Interactive Notes */}
        <div className="bg-white dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Interactive Syllabus Notes · In Progress
              </p>
              <h3 className="font-display font-semibold text-base md:text-lg text-slate-950 dark:text-white tracking-[-0.015em]">
                Chapter {chapter.id} သင်ခန်းစာအပြည့်အစုံ မကြာမီထွက်ရှိပါမည်
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                ဤအခန်းအတွက် interactive notes၊ visualizers နှင့် practice quiz များကို ပြင်ဆင်နေပါသည်။ ဖော်ပြထားသော PDF နှင့် Video သင်ခန်းစာများ (သို့မဟုတ်) Chapter 1–5 ကို ဦးစွာ လေ့လာနိုင်ပါသည်။
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onSelectChapter?.(1)}
              className="flex items-center justify-center gap-2 px-4 min-h-[42px] bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Chapter 1 လေ့လာရန်</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome?.()}
              className="flex items-center justify-center gap-2 px-4 min-h-[42px] bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>Home</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Subtle Top Reading Progress Bar (visible while reading study notes) */}
      {activeTab === "study" && readProgress > 1 && (
        <div
          aria-hidden="true"
          className="print:hidden fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none"
        >
          <div
            className="h-full bg-indigo-500 transition-[width] duration-100 ease-out"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      )}

      {/* Open-Canvas Editorial Chapter Header */}
      <header className="pt-1 pb-6 md:pb-7 border-b border-slate-200/90 dark:border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                Chapter {String(chapter.id).padStart(2, "0")}
              </span>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
              <span>Unlock Education</span>
              {chapterPdfs.length > 0 && (
                <>
                  <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                  <span className="text-slate-600 dark:text-slate-300 tabular-nums">
                    {chapterPdfs.length} {chapterPdfs.length === 1 ? "PDF" : "PDFs"}
                  </span>
                </>
              )}
            </div>

            <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl text-slate-950 dark:text-white tracking-[-0.02em] leading-[1.12] text-balance">
              {chapter.title}
            </h2>

            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              <Latex text={chapter.tagline} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {chapterPdfs.length > 0 && onOpenPdf && (
              <button
                type="button"
                onClick={() => onOpenPdf(chapterPdfs[0].id)}
                className="inline-flex items-center gap-2 px-4 min-h-[40px] bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              >
                <FileText className="w-4 h-4" />
                <span>Chapter PDFs ({chapterPdfs.length})</span>
              </button>
            )}
            {onOpenChapterMenu && (
              <button
                type="button"
                onClick={onOpenChapterMenu}
                className="inline-flex items-center gap-2 px-3.5 min-h-[40px] bg-white dark:bg-slate-900/80 hover:bg-slate-100/80 dark:hover:bg-slate-800 border border-slate-300/80 dark:border-slate-700/80 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              >
                <Menu className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span>All Chapters</span>
              </button>
            )}
            {onToggleReadingMode && (
              <button
                type="button"
                onClick={onToggleReadingMode}
                className="inline-flex items-center gap-2 px-3.5 min-h-[40px] bg-white dark:bg-slate-900/80 hover:bg-slate-100/80 dark:hover:bg-slate-800 border border-slate-300/80 dark:border-slate-700/80 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              >
                {isReadingMode ? (
                  <>
                    <Minimize className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    <span>Exit Reading Mode</span>
                  </>
                ) : (
                  <>
                    <Maximize className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    <span>Reading Mode</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {![1, 2, 3, 4, 5].includes(chapter.id) ? (
        <div className="flex flex-col items-center justify-center p-10 sm:p-12 mt-6 bg-white dark:bg-slate-900/60 rounded-xl border border-slate-200/90 dark:border-slate-800 text-center">
          <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl flex items-center justify-center mb-5">
            <BookOpen className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-950 dark:text-slate-100 mb-2.5 tracking-[-0.015em]">
            Coming Soon
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
            We are currently preparing the interactive content, visualizers, and
            exercises for{" "}
            <strong className="font-semibold text-slate-700 dark:text-slate-300">
              {chapter.title}
            </strong>
            . Please check back later!
          </p>
        </div>
      ) : (
        <>
          {/* Chapter Navigation Tabs menu */}
          <div className="print:hidden flex items-center overflow-x-auto sm:flex-wrap gap-1.5 p-1 bg-slate-100/90 dark:bg-slate-950/60 rounded-xl border border-slate-200/70 dark:border-slate-800/60 scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveTab("study")}
              className={`flex items-center gap-2 px-3.5 min-h-[38px] text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                activeTab === "study"
                  ? "bg-white dark:bg-slate-800 shadow-2xs text-indigo-600 dark:text-indigo-400 font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Core Concepts</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("formulas")}
              className={`flex items-center gap-2 px-3.5 min-h-[38px] text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                activeTab === "formulas"
                  ? "bg-white dark:bg-slate-800 shadow-2xs text-indigo-600 dark:text-indigo-400 font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Formulas ({chapter.formulas.length})</span>
            </button>

            {chapter.visualizerType && (
              <button
                type="button"
                onClick={() => setActiveTab("visualizer")}
                className={`flex items-center gap-2 px-3.5 min-h-[38px] text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                  activeTab === "visualizer"
                    ? "bg-white dark:bg-slate-800 shadow-2xs text-indigo-600 dark:text-indigo-400 font-bold"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                <Compass className="w-4 h-4" />
                <span>Interactive Tool</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setActiveTab("quiz")}
              className={`flex items-center gap-2 px-3.5 min-h-[38px] text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                activeTab === "quiz"
                  ? "bg-white dark:bg-slate-800 shadow-2xs text-indigo-600 dark:text-indigo-400 font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Quiz Exercises ({chapter.quiz.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("videos")}
              className={`flex items-center gap-2 px-3.5 min-h-[38px] text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                activeTab === "videos"
                  ? "bg-white dark:bg-slate-800 shadow-2xs text-indigo-600 dark:text-indigo-400 font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <PlayCircle className="w-4 h-4" />
              <span className="tabular-nums">
                Videos{chapterVideoCount > 0 ? ` (${chapterVideoCount})` : ""}
              </span>
            </button>
          </div>

          {/* Dynamic Tab Panes Content viewport */}
          <div className="space-y-4">
            {activeTab === "study" && (
              <div className="space-y-4">
                {/* View Mode Switcher */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/50 p-3 sm:p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      Reading Preference
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      Switch between section-by-section or full-chapter view.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:flex p-1 bg-slate-200/70 dark:bg-slate-950/70 rounded-xl border border-slate-200/50 dark:border-slate-800/50 shrink-0">
                    <button
                      type="button"
                      onClick={() => setViewMode("sections")}
                      className={`flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[32px] py-1.5 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                        viewMode === "sections"
                          ? "bg-white dark:bg-slate-800 shadow-2xs text-indigo-600 dark:text-indigo-400 font-bold"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>Sections</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("full")}
                      className={`flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[32px] py-1.5 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                        viewMode === "full"
                          ? "bg-white dark:bg-slate-800 shadow-2xs text-indigo-600 dark:text-indigo-400 font-bold"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Full Chapter</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Desktop Side Table of Contents Outline */}
                  {!isReadingMode && (
                  <div className="print:hidden lg:col-span-3 hidden lg:flex flex-col gap-2 p-4 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-xl lg:sticky lg:top-20">
                    <h3 className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5 px-1 tabular-nums">
                      {viewMode === "full"
                        ? "Jump to Section"
                        : `Sections Outline (${sections.length})`}
                    </h3>
                    <div className="space-y-1 max-h-[calc(100vh-200px)] overflow-y-auto pr-1">
                      
                      {sections.map((section, idx) => {
                        const isActive = idx === activeSectionIndex;
                        const innerHeaders = extractInnerHeaders(section.content).filter(h => h.level === 4 || h.level === 5);
                        return (
                          <div key={idx} className="flex flex-col">
                            <button
                              type="button"
                              onClick={() => handleSectionClick(idx)}
                              className={`w-full text-left p-2.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                                isActive
                                  ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200/80 dark:border-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-bold"
                                  : "hover:bg-slate-50 dark:hover:bg-slate-800/60 border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <span
                                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded tabular-nums shrink-0 ${
                                    isActive
                                      ? "bg-indigo-600 text-white"
                                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                                  }`}
                                >
                                  {idx + 1}
                                </span>
                                <span className="leading-snug flex-1">
                                  <Latex text={section.title} />
                                </span>
                              </div>
                            </button>
                            {(isActive || viewMode === "full") && innerHeaders.length > 0 && (
                              <div className="flex flex-col ml-5 mt-1 mb-2 border-l border-slate-200 dark:border-slate-800 pl-2.5 space-y-1">
                                {innerHeaders.map((header, hIdx) => (
                                  <button
                                    key={hIdx}
                                    type="button"
                                    onClick={(e) => handleSubheaderClick(e, idx, header.id)}
                                    className="text-left text-[11px] text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 py-1 px-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                                  >
                                    <Latex text={header.text} />
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}

                    </div>
                  </div>
                  )}

                  {/* Streamlined Mobile Section Outline Bar (Single Compact Selector + Quick Prev/Next) */}
                  <div className={`print:hidden ${isReadingMode ? '' : 'lg:hidden'} w-full lg:col-span-12`}>
                    <div className="relative flex items-stretch gap-2">
                      <button
                        type="button"
                        aria-expanded={isMobileOutlineOpen}
                        aria-haspopup="listbox"
                        onClick={() => setIsMobileOutlineOpen(!isMobileOutlineOpen)}
                        className="flex-1 min-w-0 min-h-[44px] flex items-center justify-between px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                      >
                        <div className="flex items-center gap-2 min-w-0 flex-1 pr-2">
                          <List className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                          <div className="text-left font-semibold truncate flex-1 tabular-nums">
                            <span className="text-indigo-600 dark:text-indigo-400 font-mono text-[11px] mr-1.5">
                              {activeSectionIndex + 1}/{sections.length}
                            </span>
                            <Latex text={activeSection.title} />
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isMobileOutlineOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {viewMode === "sections" && sections.length > 1 && (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={activeSectionIndex === 0}
                            onClick={() => setActiveSectionIndex((prev) => Math.max(0, prev - 1))}
                            aria-label="Previous section"
                            className="w-11 min-h-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={activeSectionIndex >= sections.length - 1}
                            onClick={() => setActiveSectionIndex((prev) => Math.min(sections.length - 1, prev + 1))}
                            aria-label="Next section"
                            className="w-11 min-h-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {isMobileOutlineOpen && (
                        <>
                          <div
                            className="fixed inset-0 z-20 bg-transparent"
                            onClick={() => setIsMobileOutlineOpen(false)}
                          />
                          <div
                            role="listbox"
                            aria-label="Chapter sections"
                            className="absolute left-0 right-0 top-full mt-2 p-2 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-xl shadow-lg z-30 max-h-[340px] overflow-y-auto space-y-1"
                          >
                            {sections.map((sec, idx) => {
                              const isActive = idx === activeSectionIndex;
                              const innerHeaders = extractInnerHeaders(sec.content).filter(h => h.level === 4 || h.level === 5);
                              return (
                                <div key={idx} className="flex flex-col">
                                  <button
                                    type="button"
                                    role="option"
                                    aria-selected={isActive}
                                    onClick={() => {
                                      handleSectionClick(idx);
                                      setIsMobileOutlineOpen(false);
                                    }}
                                    className={`w-full min-h-[42px] text-left p-2.5 text-xs font-medium rounded-xl transition-colors cursor-pointer flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                                      isActive
                                        ? "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 font-bold"
                                        : "hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300"
                                    }`}
                                  >
                                    <div className="flex items-start gap-2.5 flex-1 min-w-0 pr-2">
                                      <span
                                        className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded shrink-0 mt-0.5 tabular-nums ${
                                          isActive
                                            ? "bg-indigo-600 text-white"
                                            : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                                        }`}
                                      >
                                        {idx + 1}
                                      </span>
                                      <span className="break-words leading-snug flex-1">
                                        <Latex text={sec.title} />
                                      </span>
                                    </div>
                                    {isActive && (
                                      <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                                    )}
                                  </button>
                                  {(isActive || viewMode === "full") && innerHeaders.length > 0 && (
                                    <div className="flex flex-col ml-8 mt-1 mb-2 border-l border-slate-200 dark:border-slate-800 pl-2.5 space-y-1">
                                      {innerHeaders.map((header, hIdx) => (
                                        <button
                                          key={hIdx}
                                          type="button"
                                          onClick={(e) => {
                                            handleSubheaderClick(e, idx, header.id);
                                            setIsMobileOutlineOpen(false);
                                          }}
                                          className="text-left text-[11px] text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 py-1.5 px-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                                        >
                                          <Latex text={header.text} />
                                        </button>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Main Content card */}
                  <div className={`${isReadingMode ? 'lg:col-span-12' : 'lg:col-span-9'} min-w-0 print:col-span-12 print:block space-y-4`}>
                    <div className={`space-y-6 ${viewMode === "full" ? "block" : "hidden print:block"}`}>
                      {sections.map((section, idx) => (
                        <div
                          key={idx}
                          id={`section-${idx}`}
                          className="bg-white dark:bg-slate-900 p-5 sm:p-6 md:p-8 rounded-xl border border-slate-200/90 dark:border-slate-800 space-y-5 scroll-mt-20"
                        >
                          {/* Section Title */}
                          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                            <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold tabular-nums mb-1">
                              Section {idx + 1} of {sections.length}
                            </div>
                            <h3 className="font-display font-semibold text-base md:text-xl text-slate-950 dark:text-white leading-tight tracking-[-0.015em]">
                              <Latex text={section.title} />
                            </h3>
                          </div>

                          {/* Section Content */}
                          <div className="leading-relaxed prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-xs md:text-sm min-w-0 break-words">
                            <Latex text={section.content} />
                          </div>
                        </div>
                      ))}

                      {/* Full Reading End Action cards */}
                      <div className="print:hidden bg-slate-50 dark:bg-slate-900/60 p-5 sm:p-6 rounded-xl border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="space-y-1 text-center sm:text-left">
                          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                            Completed Chapter {chapter.id}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                            Ready to test your math and formula understanding?
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2 shrink-0 justify-center sm:justify-start w-full sm:w-auto">
                          <button
                            type="button"
                            onClick={() => onToggleComplete?.(chapter.id, !isCompleted)}
                            className={`flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer shadow-2xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${isCompleted ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-700 dark:bg-emerald-900/40 dark:hover:bg-emerald-900/60 dark:text-emerald-400' : 'bg-slate-200/70 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200'}`}
                          >
                            <Check className="w-4 h-4" />
                            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setActiveTab("formulas")}
                            className="flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 bg-white hover:bg-slate-50 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer shadow-2xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                          >
                            <Calculator className="w-4 h-4" />
                            <span>Formulas</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab("quiz")}
                            className="flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                          >
                            <Award className="w-4 h-4" />
                            <span>Start Quiz</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className={`bg-white dark:bg-slate-900 p-5 sm:p-6 md:p-8 rounded-xl border border-slate-200/90 dark:border-slate-800 space-y-5 ${viewMode === "sections" ? "block print:hidden" : "hidden"}`}>
                      {/* Active Section title */}
                      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                        <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold tabular-nums mb-1">
                          Section {activeSectionIndex + 1} of {sections.length}
                        </div>
                        <h3 className="font-display font-semibold text-base md:text-xl text-slate-950 dark:text-white leading-tight tracking-[-0.015em]">
                          <Latex text={activeSection.title} />
                        </h3>
                      </div>

                      {/* Section Content with LaTeX */}
                      <div className="leading-relaxed prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-xs md:text-sm min-w-0 break-words">
                        <Latex text={activeSection.content} />
                      </div>

                      {/* Section navigation footer */}
                      <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                        <button
                          type="button"
                          disabled={activeSectionIndex === 0}
                          onClick={() =>
                            setActiveSectionIndex((prev) => prev - 1)
                          }
                          className={`w-full sm:w-auto min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors border whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                            activeSectionIndex === 0
                              ? "opacity-40 cursor-not-allowed border-slate-200/70 text-slate-400 dark:border-slate-800"
                              : "bg-white hover:bg-slate-50 border-slate-200 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
                          }`}
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Previous Section</span>
                        </button>

                        {activeSectionIndex < sections.length - 1 ? (
                          <button
                            type="button"
                            onClick={() =>
                              setActiveSectionIndex((prev) => prev + 1)
                            }
                            className="w-full sm:w-auto min-h-[44px] flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                          >
                            <span>Next Section</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                            <button
                              type="button"
                              onClick={() => setActiveTab("formulas")}
                              className="w-full sm:w-auto min-h-[44px] flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                            >
                              <Calculator className="w-4 h-4" />
                              <span>View Formulas</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveTab("quiz")}
                              className="w-full sm:w-auto min-h-[44px] flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                            >
                              <Award className="w-4 h-4" />
                              <span>Start Quiz Practice</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "formulas" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapter.formulas.map((f) => (
                  <div
                    key={f.id}
                    className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 space-y-3 flex flex-col justify-between overflow-hidden min-w-0"
                  >
                    <div>
                      <h4 className="font-display font-semibold text-slate-950 dark:text-slate-100 text-sm tracking-[-0.01em]">
                        {f.name}
                      </h4>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        <Latex text={f.description} />
                      </div>
                    </div>
                    <div className="px-3 py-2 bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-lg min-h-[50px] w-full flex items-center justify-center overflow-hidden">
                      <Latex block={true} text={f.latex} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "visualizer" && (
              chapter.id === 4 ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-xl p-10 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center mb-1">
                    <Clock className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-slate-950 dark:text-slate-100 tracking-[-0.015em]">Coming Soon</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                    We are currently preparing the interactive content, visualizers, and exercises for Vector Algebra. Please check back later!
                  </p>
                </div>
              ) : chapter.visualizerType ? (
                <Visualizer type={chapter.visualizerType} />
              ) : null
            )}

            {activeTab === "quiz" && (
              chapter.id === 4 ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-xl p-10 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center mb-1">
                    <Clock className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-slate-950 dark:text-slate-100 tracking-[-0.015em]">Coming Soon</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                    We are currently preparing the interactive content, visualizers, and exercises for Vector Algebra. Please check back later!
                  </p>
                </div>
              ) : (
                <PracticeQuiz
                  chapterId={chapter.id}
                  questions={chapter.quiz}
                  chapterTitle={chapter.title}
                  chapterContent={chapter.content}
                />
              )
            )}

            {activeTab === "videos" && (
              <VideoLessons
                chapterId={chapter.id}
                chapterTitle={chapter.title}
                onOpenAllVideos={onNavigateToVideos}
              />
            )}
          </div>
        </>
      )}

        </div>
  );
}

