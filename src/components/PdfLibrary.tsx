import React, { useState, useEffect, useMemo } from 'react';
import {
  Download,
  Share2,
  Check,
  FileText,
  ArrowLeft,
  Eye,
  ArrowUp,
  Search,
  X,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { pdfResources, pdfChapters, PdfCategory } from '../data/pdfResources';

const getPdfIdFromLocation = () => {
  const pathMatch = window.location.pathname.match(/^\/pdfs\/([^/]+)\/?$/);
  const params = new URLSearchParams(window.location.search);
  const candidate = pathMatch?.[1] || params.get('pdf');
  if (candidate && pdfResources.some((p) => p.id === candidate && p.available)) {
    return candidate;
  }
  return null;
};

type ZoomScale = 100 | 125 | 150;

interface PdfLibraryProps {
  initialPdfId?: string | null;
  onClearInitialPdf?: () => void;
}

export default function PdfLibrary({
  initialPdfId,
  onClearInitialPdf,
}: PdfLibraryProps = {}) {
  const [viewingPdfId, setViewingPdfId] = useState<string | null>(() => {
    if (initialPdfId && pdfResources.some((p) => p.id === initialPdfId && p.available)) {
      return initialPdfId;
    }
    return getPdfIdFromLocation();
  });

  const [selectedChapterId, setSelectedChapterId] = useState<'all' | number>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | PdfCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedPages, setFailedPages] = useState<Record<string, boolean>>({});
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const [zoomScale, setZoomScale] = useState<ZoomScale>(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedPageJump, setSelectedPageJump] = useState(1);

  // Sync external navigation request (e.g. from Global Search or ChapterDetails)
  useEffect(() => {
    if (initialPdfId && pdfResources.some((p) => p.id === initialPdfId && p.available)) {
      setViewingPdfId(initialPdfId);
      setZoomScale(100);
      setSelectedPageJump(1);
      onClearInitialPdf?.();
    }
  }, [initialPdfId, onClearInitialPdf]);

  // Reset reader zoom/fullscreen when switching files
  useEffect(() => {
    setZoomScale(100);
    setSelectedPageJump(1);
    if (!viewingPdfId) {
      setIsFullscreen(false);
    }
  }, [viewingPdfId]);

  // Sync URL and document.title with viewingPdfId using clean /pdfs/<id> paths
  useEffect(() => {
    if (viewingPdfId) {
      const targetUrl = `/pdfs/${viewingPdfId}${window.location.hash}`;
      if (window.location.pathname !== `/pdfs/${viewingPdfId}`) {
        window.history.replaceState({}, '', targetUrl);
      }
      const current = pdfResources.find((p) => p.id === viewingPdfId);
      if (current) {
        document.title = `${current.fileName} – Unlock Education`;
      }
    } else {
      const targetUrl = `/pdfs${window.location.hash}`;
      if (window.location.pathname !== '/pdfs' || window.location.search) {
        window.history.replaceState({}, '', targetUrl);
      }
      document.title = 'PDF Files – Unlock Education';
    }
  }, [viewingPdfId]);

  // Listen to browser back/forward
  useEffect(() => {
    const handlePopState = () => {
      setViewingPdfId(getPdfIdFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Escape exits fullscreen reader mode
  useEffect(() => {
    if (!isFullscreen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isFullscreen]);

  const getPublicOrigin = () => {
    const origin = window.location.origin;
    if (origin.includes('ais-dev-')) {
      return origin.replace('ais-dev-', 'ais-pre-');
    }
    return origin;
  };

  const handleCopyShareLink = (e: React.MouseEvent, pdfId: string) => {
    e.stopPropagation();
    const shareUrl = `${getPublicOrigin()}/pdfs/${pdfId}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedId(pdfId);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleJumpToPage = (pageNum: number) => {
    setSelectedPageJump(pageNum);
    const el = document.getElementById(`pdf-page-${pageNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCycleZoom = (direction: 'in' | 'out') => {
    const steps: ZoomScale[] = [100, 125, 150];
    const idx = steps.indexOf(zoomScale);
    if (direction === 'in' && idx < steps.length - 1) {
      setZoomScale(steps[idx + 1]);
    } else if (direction === 'out' && idx > 0) {
      setZoomScale(steps[idx - 1]);
    }
  };

  const viewingPdf = viewingPdfId
    ? pdfResources.find((p) => p.id === viewingPdfId && p.available) || null
    : null;

  const filteredFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pdfResources.filter((p) => {
      if (selectedChapterId !== 'all' && p.chapterId !== selectedChapterId) return false;
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (!q) return true;
      const haystack =
        `${p.fileName} ${p.description} chapter ${p.chapterId} ch${p.chapterId} ${p.chapterTitle} ${p.category}`.toLowerCase();
      return q.split(/\s+/).every((tok) => haystack.includes(tok));
    });
  }, [selectedChapterId, selectedCategory, searchQuery]);

  // Dedicated Single-File HD Image Reader View
  if (viewingPdf) {
    const isCopied = copiedId === viewingPdf.id;
    const categoryLabel =
      viewingPdf.category === 'questions'
        ? 'Questions Only'
        : viewingPdf.category === 'notes'
        ? 'Lesson Notes'
        : 'Worked Solutions';

    return (
      <div
        className={
          isFullscreen
            ? 'fixed inset-0 z-50 bg-slate-100 dark:bg-slate-950 overflow-y-auto px-3 sm:px-6 py-4'
            : 'w-full'
        }
      >
        <div
          className={`mx-auto w-full space-y-4 ${
            isFullscreen ? 'max-w-5xl' : 'max-w-4xl'
          }`}
        >
          {/* Sticky Reader Top Bar: Back, Title, Page Jump, Zoom, Fullscreen, Share & Download */}
          <div
            className={`sticky ${
              isFullscreen ? 'top-0' : 'top-[62px] md:top-[72px]'
            } z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3 sm:px-4 sm:py-3 rounded-xl border border-slate-200/90 dark:border-slate-800 space-y-2.5`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsFullscreen(false);
                    setViewingPdfId(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Files</span>
                </button>
                <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 shrink-0" />
                <div className="min-w-0 flex-1">
                  <h2 className="text-xs sm:text-sm font-display font-semibold text-slate-950 dark:text-white truncate">
                    {viewingPdf.fileName}
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                    Chapter {viewingPdf.chapterId} · {categoryLabel} · {viewingPdf.pageCount} Pages
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:inline-flex items-center gap-2 w-full sm:w-auto shrink-0">
                <button
                  type="button"
                  onClick={(e) => handleCopyShareLink(e, viewingPdf.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Share</span>
                    </>
                  )}
                </button>

                <a
                  href={viewingPdf.pdfUrl}
                  download={viewingPdf.downloadName}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[38px] bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            {/* Reader Utility Controls Row: Page Jump, Zoom, Fullscreen */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="pdf-page-jump"
                  className="text-[11px] font-medium text-slate-500 dark:text-slate-400"
                >
                  Jump to
                </label>
                <select
                  id="pdf-page-jump"
                  value={selectedPageJump}
                  onChange={(e) => handleJumpToPage(Number(e.target.value))}
                  className="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700 cursor-pointer tabular-nums focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                >
                  {viewingPdf.pages.map((_, idx) => (
                    <option key={idx} value={idx + 1}>
                      Page {idx + 1} / {viewingPdf.pageCount}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5">
                  <button
                    type="button"
                    onClick={() => handleCycleZoom('out')}
                    disabled={zoomScale === 100}
                    aria-label="Zoom out"
                    className="w-7 h-7 flex items-center justify-center rounded-md text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomScale(100)}
                    className="px-2 h-7 text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums cursor-pointer"
                    title="Reset zoom to fit width"
                  >
                    {zoomScale === 100 ? 'Fit' : `${zoomScale}%`}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCycleZoom('in')}
                    disabled={zoomScale === 150}
                    aria-label="Zoom in"
                    className="w-7 h-7 flex items-center justify-center rounded-md text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsFullscreen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-2.5 min-h-[32px] rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Exit Fullscreen</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Fullscreen</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* HD Image Pages */}
          <div className="space-y-4">
            {viewingPdf.pages.map((pageUrl, idx) => {
              const pageKey = `${viewingPdf.id}-${idx}`;
              const hasError = failedPages[pageKey];
              return (
                <div
                  key={idx}
                  id={`pdf-page-${idx + 1}`}
                  className="scroll-mt-40 w-full bg-white rounded-xl border border-slate-200/90 dark:border-slate-800 overflow-hidden"
                >
                  <div className="bg-slate-50/90 dark:bg-slate-800/80 px-4 py-2 text-xs font-mono font-medium text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2 border-b border-slate-200/70 dark:border-slate-800">
                    <span className="tabular-nums">Page {idx + 1}</span>
                    <span className="shrink-0 tabular-nums text-[11px]">
                      {idx + 1} / {viewingPdf.pageCount}
                    </span>
                  </div>
                  {hasError ? (
                    <div className="py-16 px-4 text-center bg-slate-50 dark:bg-slate-900 space-y-2">
                      <FileText className="w-7 h-7 text-slate-400 mx-auto" />
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                        Preview image for Page {idx + 1} could not be displayed.
                      </p>
                      <a
                        href={viewingPdf.pdfUrl}
                        download={viewingPdf.downloadName}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download Full PDF
                      </a>
                    </div>
                  ) : (
                    <div className="overflow-x-auto bg-white">
                      <img
                        src={`${pageUrl}?v=hd2`}
                        alt={`${viewingPdf.fileName} - Page ${idx + 1}`}
                        loading={idx <= 1 ? 'eager' : 'lazy'}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedPages((prev) => ({ ...prev, [pageKey]: true }))
                        }
                        style={{
                          width: `${zoomScale}%`,
                          maxWidth: 'none',
                        }}
                        className="h-auto block mx-auto"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Reader Footer Bar */}
          <div className="bg-white dark:bg-slate-900 p-3 sm:px-4 rounded-xl border border-slate-200/90 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setIsFullscreen(false);
                setViewingPdfId(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Files</span>
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={() => {
                  if (isFullscreen) {
                    document
                      .getElementById('pdf-page-1')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Top</span>
              </button>
              <a
                href={viewingPdf.pdfUrl}
                download={viewingPdf.downloadName}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[38px] bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentChapter =
    selectedChapterId === 'all'
      ? null
      : pdfChapters.find((c) => c.id === selectedChapterId);

  const hasActiveFilters =
    selectedChapterId !== 'all' || selectedCategory !== 'all' || searchQuery.trim() !== '';

  return (
    <div className="max-w-4xl mx-auto w-full space-y-4">
      {/* Header, Search, Category Filter & Chapter Menu */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-display font-semibold tracking-[-0.015em] text-slate-950 dark:text-white">
              Study PDF Library
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Grade 12 Lesson Notes & Past Papers · {filteredFiles.length}{' '}
              {filteredFiles.length === 1 ? 'file' : 'files'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:inline-flex items-center bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl w-full sm:w-auto gap-0.5 sm:gap-0">
            {(['all', 'notes', 'questions', 'solutions'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 min-h-[34px] rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                  selectedCategory === cat
                    ? 'bg-white dark:bg-slate-900 text-slate-950 dark:text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {cat === 'all'
                  ? 'All Files'
                  : cat === 'notes'
                  ? 'Notes'
                  : cat === 'questions'
                  ? 'Questions'
                  : 'Solutions'}
              </button>
            ))}
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search PDFs by chapter, year (e.g. 2026), section, or topic..."
            className="w-full min-h-[40px] pl-10 pr-9 py-2 bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear PDF search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Chapter Filter Strip */}
        <div className="flex items-center sm:flex-wrap gap-1.5 pt-2.5 border-t border-slate-100 dark:border-slate-800 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedChapterId('all')}
            className={`px-3 min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
              selectedChapterId === 'all'
                ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                : 'bg-slate-100/80 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800'
            }`}
          >
            All Chapters
          </button>
          {pdfChapters.map((ch) => {
            const hasAvailable = pdfResources.some((p) => p.chapterId === ch.id && p.available);
            const isSelected = selectedChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedChapterId(ch.id)}
                className={`px-3 min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                  isSelected
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                    : hasAvailable
                    ? 'bg-slate-100/80 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                    : 'bg-slate-50 dark:bg-slate-900/50 text-slate-400 dark:text-slate-500 border border-slate-200/50 dark:border-slate-800/60'
                }`}
              >
                <span>Ch {ch.id}</span>
                <span className="hidden md:inline">· {ch.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Curated Study Library List with Crisp Cover Thumbnails */}
      {filteredFiles.length > 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden">
          {filteredFiles.map((file) => {
            const isCopied = copiedId === file.id;
            const thumbFailed = failedThumbs[file.id];
            const coverSrc = file.pages[0] ? `${file.pages[0]}?v=hd2` : null;
            const categoryLabel =
              file.category === 'questions'
                ? 'Questions Only'
                : file.category === 'notes'
                ? 'Lesson Notes'
                : 'Worked Solutions';

            return (
              <div
                key={file.id}
                role={file.available ? 'button' : undefined}
                tabIndex={file.available ? 0 : undefined}
                onClick={() => {
                  if (!file.available) return;
                  setViewingPdfId(file.id);
                }}
                onKeyDown={(e) => {
                  if (!file.available) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setViewingPdfId(file.id);
                  }
                }}
                className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500/40 ${
                  file.available
                    ? 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40 cursor-pointer group'
                    : 'opacity-60'
                }`}
              >
                {/* Left: Crisp PDF Cover Thumbnail + Title + Metadata */}
                <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                  <div className="w-12 h-16 sm:w-14 sm:h-[72px] rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shrink-0 flex items-center justify-center">
                    {coverSrc && !thumbFailed ? (
                      <img
                        src={coverSrc}
                        alt={`${file.fileName} cover`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedThumbs((prev) => ({ ...prev, [file.id]: true }))
                        }
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    ) : (
                      <FileText className="w-5 h-5 text-slate-400" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="text-sm sm:text-[15px] font-display font-semibold text-slate-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                      {file.fileName}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap tabular-nums">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        Chapter {file.chapterId}: {file.chapterTitle}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{categoryLabel}</span>
                      {file.available ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{file.pageCount} Pages</span>
                        </>
                      ) : (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-amber-600 dark:text-amber-400 font-medium">
                            Coming Soon
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Clean Actions */}
                {file.available && (
                  <div className="w-full sm:w-auto flex items-center justify-end gap-1.5 flex-wrap shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setViewingPdfId(file.id);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white bg-slate-100/80 hover:bg-slate-200/70 dark:bg-slate-800/80 dark:hover:bg-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Read</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleCopyShareLink(e, file.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Share</span>
                        </>
                      )}
                    </button>

                    <a
                      href={file.pdfUrl}
                      download={file.downloadName}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[38px] bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 p-8 text-center space-y-3">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {searchQuery.trim()
              ? `No PDF files matched "${searchQuery.trim()}".`
              : currentChapter
              ? `Chapter ${currentChapter.id} (${currentChapter.title}) အတွက် PDF ဖိုင်များ မကြာမီ ထပ်တင်ပေးသွားပါမည်။`
              : 'PDF ဖိုင်များ မကြာမီ ထပ်တင်ပေးသွားပါမည်။'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSelectedChapterId('all');
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="inline-flex items-center justify-center px-4 min-h-[36px] rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
