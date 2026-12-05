import { useState, useMemo } from 'react';
import { chapters } from '../data/chapters';
import { pastQuestions } from '../data/pastQuestions';
import { pdfResources } from '../data/pdfResources';
import {
  BookOpen,
  ArrowRight,
  Award,
  PlayCircle,
  Check,
  FileText,
} from 'lucide-react';
import { motion } from 'motion/react';
import TrigGrapherTool from './TrigGrapherTool';
import CommunityWorkbench from './CommunityWorkbench';

const PUBLISHED_CHAPTER_IDS = new Set([1, 2, 3, 4, 5]);
const VIDEO_CHAPTER_IDS = new Set([1, 3, 9]);

// Exact mathematical plate paths for f(x) = x³/3 - x and f'(x) = x² - 1 (origin: 210, 114; sx: 76, sy: 66)
const HERO_CUBIC_PATH = (() => {
  const pts: string[] = [];
  const steps = 64;
  const xMin = -2.12;
  const xMax = 2.12;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = (x * x * x) / 3 - x;
    const sx = (210 + x * 76).toFixed(2);
    const sy = (114 - y * 66).toFixed(2);
    pts.push(`${i === 0 ? 'M' : 'L'} ${sx} ${sy}`);
  }
  return pts.join(' ');
})();

const HERO_DERIVATIVE_PATH = (() => {
  const pts: string[] = [];
  const steps = 48;
  const xMin = -1.52;
  const xMax = 1.52;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = x * x - 1;
    const sx = (210 + x * 76).toFixed(2);
    const sy = (114 - y * 66).toFixed(2);
    pts.push(`${i === 0 ? 'M' : 'L'} ${sx} ${sy}`);
  }
  return pts.join(' ');
})();

interface HomeViewProps {
  completedChapters?: number[];
  onSelectChapter: (id: number) => void;
  onNavigateToFormulas: () => void;
  onNavigateToExams?: () => void;
  onNavigateToVideos: (playlistId?: string, videoId?: string) => void;
}

export default function HomeView({
  completedChapters = [],
  onSelectChapter,
  onNavigateToFormulas,
  onNavigateToExams,
  onNavigateToVideos,
}: HomeViewProps) {
  // Retrieve last accessed chapter
  const [lastAccessedChapterId] = useState<number | null>(() => {
    const saved = localStorage.getItem('unlock_edu_selectedChapterId');
    return saved ? parseInt(saved, 10) : null;
  });

  const lastChapter = lastAccessedChapterId
    ? chapters.find((ch) => ch.id === lastAccessedChapterId)
    : null;

  // Retrieve recent quizzes
  const [recentQuizzes] = useState<
    { chapterId: number; chapterTitle: string; score: number; total: number; date: string }[]
  >(() => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('unlock_edu_recentQuizzes');
        return saved ? JSON.parse(saved) : [];
      }
      return [];
    } catch {
      return [];
    }
  });

  const stats = useMemo(() => {
    const totalFormulas = chapters.reduce((acc, ch) => acc + ch.formulas.length, 0);
    const availablePdfs = pdfResources.filter((p) => p.available).length;
    const totalPastQuestions = pastQuestions.length;
    return {
      chaptersCount: chapters.length,
      publishedCount: PUBLISHED_CHAPTER_IDS.size,
      totalFormulas,
      availablePdfs,
      totalPastQuestions,
    };
  }, []);

  const pdfCountByChapter = useMemo(() => {
    const map = new Map<number, number>();
    for (const p of pdfResources) {
      if (!p.available) continue;
      map.set(p.chapterId, (map.get(p.chapterId) || 0) + 1);
    }
    return map;
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const completionPct = Math.round((completedChapters.length / chapters.length) * 100);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-10 pb-16"
    >
      {/* 1. Open-Canvas Editorial Mathematical Hero */}
      <motion.section
        variants={itemVariants}
        className="pt-2 pb-8 md:pt-4 md:pb-10 border-b border-slate-200/90 dark:border-slate-800/80"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Editorial Copy & Primary Action */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="text-indigo-600 dark:text-indigo-400">Unlock Education</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <span>Grade 12 Mathematics</span>
              {completedChapters.length > 0 && (
                <>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                  <span className="text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {completedChapters.length}/{chapters.length} completed ({completionPct}%)
                  </span>
                </>
              )}
            </div>

            <div className="space-y-3.5">
              <h1 className="text-3xl sm:text-4xl lg:text-[3.15rem] font-display font-semibold tracking-[-0.02em] leading-[1.08] text-slate-950 dark:text-white text-balance">
                Master Grade 12 Mathematics{' '}
                <em className="italic font-medium text-indigo-700 dark:text-indigo-300">
                  with Clarity
                </em>
              </h1>
              <p className="text-sm sm:text-[15.5px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                Complete chapter study notes, searchable LaTeX formula sheets, past paper solutions, HD PDF notes, and video lessons — crafted for focused exam preparation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSelectChapter(lastChapter?.id ?? 1)}
                className="inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 px-4 sm:px-6 min-h-[44px] max-w-full min-w-0 rounded-xl font-semibold text-xs sm:text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {lastChapter
                    ? `Continue Chapter ${lastChapter.id}: ${lastChapter.title}`
                    : 'Start Chapter 1: Complex Numbers'}
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
              </button>

              {onNavigateToExams && (
                <button
                  type="button"
                  onClick={onNavigateToExams}
                  className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900/70 hover:bg-slate-100/80 dark:hover:bg-slate-800 border border-slate-300/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 px-4 sm:px-5 min-h-[44px] rounded-xl font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                >
                  <FileText className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                  <span>Past Papers & PDFs</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigateToVideos()}
                className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900/70 hover:bg-slate-100/80 dark:hover:bg-slate-800 border border-slate-300/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 px-4 sm:px-5 min-h-[44px] rounded-xl font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              >
                <PlayCircle className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                <span>Video Lessons</span>
              </button>
            </div>
          </div>

          {/* Right: Textbook Mathematical Plate — f(x) = x³/3 − x & f'(x) = x² − 1 */}
          <div className="lg:col-span-5 min-w-0">
            <figure className="bg-white dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800/80 text-[11px]">
                <span className="font-medium text-slate-500 dark:text-slate-400">
                  Figure 1 · Extrema &amp; First Derivative
                </span>
                <span className="font-mono font-medium text-slate-700 dark:text-slate-300 tabular-nums">
                  f(x) = ⅓x³ − x
                </span>
              </div>

              <div className="py-2">
                <svg
                  viewBox="0 0 420 228"
                  role="img"
                  aria-label="Graph of f(x) equals one-third x cubed minus x showing local maximum at x equals negative 1, local minimum at x equals 1, and derivative f prime of x equals x squared minus 1"
                  className="w-full h-auto block"
                >
                  <defs>
                    <pattern id="editorial-plate-grid" width="38" height="33" patternUnits="userSpaceOnUse">
                      <path
                        d="M 38 0 L 0 0 0 33"
                        fill="none"
                        className="stroke-slate-200/70 dark:stroke-slate-800"
                        strokeWidth="0.75"
                      />
                    </pattern>
                  </defs>

                  {/* Coordinate Grid */}
                  <rect x="20" y="15" width="380" height="198" fill="url(#editorial-plate-grid)" />

                  {/* X and Y Axes (Origin at 210, 114; sx=76, sy=66) */}
                  <line x1="20" y1="114" x2="398" y2="114" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1" />
                  <line x1="210" y1="16" x2="210" y2="212" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1" />
                  <text x="394" y="108" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-mono text-[10px] italic">
                    x
                  </text>
                  <text x="218" y="25" className="fill-slate-400 dark:fill-slate-500 font-mono text-[10px] italic">
                    y
                  </text>

                  {/* Axis Ticks at x = -1 (134) and x = 1 (286) */}
                  <line x1="134" y1="110" x2="134" y2="118" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1" />
                  <line x1="286" y1="110" x2="286" y2="118" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1" />
                  <text x="134" y="130" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-mono text-[9.5px]">
                    −1
                  </text>
                  <text x="286" y="106" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-mono text-[9.5px]">
                    1
                  </text>

                  {/* Vertical projection from critical points to f'(x) = 0 */}
                  <line x1="134" y1="70" x2="134" y2="114" className="stroke-indigo-400/50 dark:stroke-indigo-400/40" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="286" y1="114" x2="286" y2="158" className="stroke-amber-500/55 dark:stroke-amber-400/45" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Derivative parabola f'(x) = x² - 1 for x in [-1.52, 1.52] */}
                  <path
                    d={HERO_DERIVATIVE_PATH}
                    fill="none"
                    className="stroke-slate-400/80 dark:stroke-slate-500/75"
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                  />

                  {/* Horizontal Tangent Lines at Local Max (-1, 2/3) and Local Min (1, -2/3) */}
                  <line x1="92" y1="70" x2="176" y2="70" className="stroke-indigo-600/60 dark:stroke-indigo-400/65" strokeWidth="1.2" />
                  <line x1="244" y1="158" x2="328" y2="158" className="stroke-amber-600/65 dark:stroke-amber-400/70" strokeWidth="1.2" />

                  {/* Exact Cubic Curve f(x) = x³/3 - x sampled over [-2.12, 2.12] */}
                  <path
                    d={HERO_CUBIC_PATH}
                    fill="none"
                    className="stroke-indigo-600 dark:stroke-indigo-400"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Inflection Point (0, 0) */}
                  <circle cx="210" cy="114" r="3" className="fill-white dark:fill-slate-900 stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" />

                  {/* Critical Points on f(x) */}
                  <circle cx="134" cy="70" r="4.2" className="fill-white dark:fill-slate-900 stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2" />
                  <circle cx="286" cy="158" r="4.2" className="fill-white dark:fill-slate-900 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" />

                  {/* Clean Textbook Annotations */}
                  <text x="134" y="56" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 font-mono text-[9.5px] font-semibold">
                    Max (−1, ⅔)
                  </text>
                  <text x="286" y="177" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[9.5px] font-semibold">
                    Min (1, −⅔)
                  </text>
                  <text x="332" y="34" className="fill-slate-500 dark:fill-slate-400 font-mono text-[9px]">
                    f&apos;(x) = x² − 1
                  </text>
                </svg>
              </div>

              <figcaption className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3.5 h-[2px] bg-indigo-600 dark:bg-indigo-400 inline-block" aria-hidden="true" />
                    <span>f(x)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3.5 border-t border-dashed border-slate-400 dark:border-slate-500 inline-block" aria-hidden="true" />
                    <span>f&apos;(x)</span>
                  </span>
                </div>
                <span>f&apos;(x) = 0 at x = ±1</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </motion.section>

      {/* 2. Open-Canvas Platform Metrics Ledger */}
      <motion.section
        variants={itemVariants}
        aria-label="Platform overview"
        className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6 lg:gap-0 lg:divide-x divide-slate-200/80 dark:divide-slate-800/80 pb-8 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="lg:pr-6">
          <div className="text-2xl sm:text-3xl font-display font-semibold text-slate-950 dark:text-white tabular-nums leading-none">
            {stats.chaptersCount}
          </div>
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-2">
            Syllabus Chapters
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            {stats.publishedCount} full study guides live
          </div>
        </div>

        <div className="lg:px-6">
          <div className="text-2xl sm:text-3xl font-display font-semibold text-slate-950 dark:text-white tabular-nums leading-none">
            {stats.totalPastQuestions}
          </div>
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-2">
            Past Exam Questions
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            2024 – 2026 Sections A to D
          </div>
        </div>

        <div className="lg:px-6">
          <div className="text-2xl sm:text-3xl font-display font-semibold text-slate-950 dark:text-white tabular-nums leading-none">
            {stats.availablePdfs}
          </div>
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-2">
            HD Study PDFs
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Notes, papers &amp; worked solutions
          </div>
        </div>

        <div className="lg:pl-6">
          <div className="text-2xl sm:text-3xl font-display font-semibold text-slate-950 dark:text-white tabular-nums leading-none">
            {stats.totalFormulas}
          </div>
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-2">
            LaTeX Formulas
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Searchable &amp; one-click copy
          </div>
        </div>
      </motion.section>

      {/* Recent Quiz Activity (Shown only when student has completed quizzes) */}
      {recentQuizzes.length > 0 && (
        <motion.section variants={itemVariants} className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
              Recent Quiz Activity
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium tabular-nums">
              Last {recentQuizzes.length} {recentQuizzes.length === 1 ? 'attempt' : 'attempts'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 dark:divide-slate-800/80 border-t border-b border-slate-200/80 dark:border-slate-800/80">
            {recentQuizzes.map((quiz, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectChapter(quiz.chapterId)}
                className="group py-4 md:px-5 first:md:pl-0 last:md:pr-0 hover:bg-white/60 dark:hover:bg-slate-900/40 transition-colors cursor-pointer flex flex-col justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              >
                <div className="space-y-1 mb-3">
                  <div className="text-[11px] font-mono font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
                    Chapter {String(quiz.chapterId).padStart(2, '0')}
                  </div>
                  <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {quiz.chapterTitle}
                  </h3>
                </div>
                <div className="flex items-center justify-between text-xs w-full">
                  <div className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                      Score {quiz.score}/{quiz.total}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 tabular-nums">
                    {new Date(quiz.date).toLocaleDateString()}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </motion.section>
      )}

      {/* 3. Interactive Study Tools & Highlights */}
      <motion.section
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
      >
        {/* Left column: Editorial Hairline Study Shortcuts */}
        <div className="lg:col-span-5 min-w-0 space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-display font-semibold text-slate-950 dark:text-white tracking-tight">
              Study Workspace
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Direct access to formulas, interactive visualizers, and worked exam proofs.
            </p>
          </div>

          <div className="border-t border-b border-slate-200/90 dark:border-slate-800/80 divide-y divide-slate-200/80 dark:divide-slate-800/80">
            <button
              type="button"
              onClick={onNavigateToFormulas}
              className="w-full py-4 px-1 flex items-start gap-4 text-left hover:bg-white/60 dark:hover:bg-slate-900/40 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500 pt-0.5 tabular-nums shrink-0">
                01
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-sans font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    LaTeX Formula Registry
                  </h4>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 shrink-0 transition-all" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Browse every theorem and equation across the Grade 12 syllabus with instant filtering and one-click LaTeX copy.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectChapter(1)}
              className="w-full py-4 px-1 flex items-start gap-4 text-left hover:bg-white/60 dark:hover:bg-slate-900/40 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500 pt-0.5 tabular-nums shrink-0">
                02
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-sans font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    Interactive Math Visualizers
                  </h4>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 shrink-0 transition-all" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Explore Argand diagrams, 3D geometry planes, vector operations, and live function plots hands-on.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => (onNavigateToExams ? onNavigateToExams() : onSelectChapter(lastChapter?.id ?? 1))}
              className="w-full py-4 px-1 flex items-start gap-4 text-left hover:bg-white/60 dark:hover:bg-slate-900/40 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500 pt-0.5 tabular-nums shrink-0">
                03
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-sans font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    Past Papers &amp; Step-by-Step Proofs
                  </h4>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 shrink-0 transition-all" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Review 2024–2026 exam problems with animated whiteboard walkthroughs and HD PDF study sets.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Right column: Interactive Trigonometric Function Grapher */}
        <TrigGrapherTool />
      </motion.section>

      {/* 4. Complete 11 Chapter Textbook Curriculum Index */}
      <motion.section variants={containerVariants} className="space-y-4">
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-2"
        >
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-display font-semibold text-slate-950 dark:text-white tracking-tight">
              Grade 12 Mathematics Syllabus
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Chapters 1–5 include full interactive notes; upcoming chapters link directly to available videos and PDFs.
            </p>
          </div>
          {completedChapters.length > 0 && (
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0">
              {completedChapters.length} of {chapters.length} completed
            </p>
          )}
        </motion.div>

        <div className="border-t border-b border-slate-200/90 dark:border-slate-800/80 divide-y divide-slate-200/80 dark:divide-slate-800/80">
          {chapters.map((ch) => {
            const isCompleted = completedChapters.includes(ch.id);
            const isPublished = PUBLISHED_CHAPTER_IDS.has(ch.id);
            const pdfCount = pdfCountByChapter.get(ch.id) || 0;
            const hasVideos = VIDEO_CHAPTER_IDS.has(ch.id);
            const hasLiveResources = isPublished || pdfCount > 0 || hasVideos;

            const resourceMetaParts: string[] = [];
            if (isPublished) {
              resourceMetaParts.push(`${ch.quiz.length} Quizzes`);
            }
            if (pdfCount > 0) {
              resourceMetaParts.push(`${pdfCount} ${pdfCount === 1 ? 'PDF' : 'PDFs'}`);
            }
            if (hasVideos) {
              resourceMetaParts.push('Videos');
            }
            if (!hasLiveResources) {
              resourceMetaParts.push('Upcoming');
            }

            return (
              <motion.button
                type="button"
                variants={itemVariants}
                key={ch.id}
                onClick={() => onSelectChapter(ch.id)}
                className="group w-full py-4 px-2 sm:px-3 text-left transition-colors duration-150 cursor-pointer hover:bg-white/80 dark:hover:bg-slate-900/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500/40"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                  {/* Left: Chapter Index + Title + Tagline */}
                  <div className="flex items-baseline gap-3.5 sm:gap-5 flex-1 min-w-0">
                    <span
                      className={`font-mono text-xs sm:text-sm font-semibold tabular-nums shrink-0 w-7 ${
                        hasLiveResources
                          ? 'text-indigo-600 dark:text-indigo-400'
                          : 'text-slate-400 dark:text-slate-600'
                      }`}
                    >
                      {String(ch.id).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                        <h3
                          className={`font-display font-bold text-sm sm:text-[15.5px] leading-snug transition-colors ${
                            hasLiveResources
                              ? 'text-slate-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                              : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200'
                          }`}
                        >
                          {ch.title}
                        </h3>
                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <Check className="w-3 h-3" />
                            Done
                          </span>
                        )}
                        {!isPublished && hasLiveResources && (
                          <span className="text-[11px] font-medium text-indigo-600/80 dark:text-indigo-400/90">
                            · Resources Live
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                        {ch.tagline.replace(/\$/g, '')}
                      </p>
                    </div>
                  </div>

                  {/* Right: Quiet Unboxed Resource Metadata & Action */}
                  <div className="flex items-center justify-between sm:justify-end gap-4 pl-10 sm:pl-0 shrink-0">
                    <span
                      className={`text-xs tabular-nums ${
                        hasLiveResources
                          ? 'text-slate-500 dark:text-slate-400 font-medium'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {resourceMetaParts.join(' · ')}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 transition-colors ${
                        hasLiveResources
                          ? 'text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                          : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300'
                      }`}
                    >
                      <span>{hasLiveResources ? 'Open' : 'Preview'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.section>

      {/* 5. Unified YouTube & Facebook Community Workbench */}
      <motion.div variants={itemVariants}>
        <CommunityWorkbench
          onSelectChapter={onSelectChapter}
          onNavigateToVideos={onNavigateToVideos}
        />
      </motion.div>
    </motion.div>
  );
}
