import React, { useState, useEffect } from 'react';
import { Download, Share2, Check, FileText, ArrowLeft, Eye, ArrowUp } from 'lucide-react';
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

export default function PdfLibrary() {
  // Only open a specific PDF image reader if /pdfs/:id or ?pdf=... is in the URL or user clicks a file to View
  const [viewingPdfId, setViewingPdfId] = useState<string | null>(() => getPdfIdFromLocation());

  const [selectedChapterId, setSelectedChapterId] = useState<'all' | number>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | PdfCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedPages, setFailedPages] = useState<Record<string, boolean>>({});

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

  const viewingPdf = viewingPdfId
    ? pdfResources.find((p) => p.id === viewingPdfId && p.available) || null
    : null;

  // Dedicated Single-File Image Reader View (opened via direct share link or clicking a file)
  if (viewingPdf) {
    const isCopied = copiedId === viewingPdf.id;

    return (
      <div className="max-w-3xl mx-auto w-full space-y-4 overflow-x-clip">
        {/* Sticky Reader Top Bar: Back, File Title, Share & Download */}
        <div className="sticky top-[62px] md:top-[72px] z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3 sm:px-4 sm:py-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setViewingPdfId(null)}
              className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Files</span>
            </button>
            <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 shrink-0" />
            <h2 className="text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-white truncate min-w-0 flex-1">
              {viewingPdf.fileName}
            </h2>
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
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[38px] bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Download</span>
            </a>
          </div>
        </div>

        {/* Image Pages */}
        <div className="space-y-4">
          {viewingPdf.pages.map((pageUrl, idx) => {
            const pageKey = `${viewingPdf.id}-${idx}`;
            const hasError = failedPages[pageKey];
            return (
              <div
                key={idx}
                className="w-full bg-white rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs overflow-hidden"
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
                  <img
                    src={`${pageUrl}?v=hd2`}
                    alt={`${viewingPdf.fileName} - Page ${idx + 1}`}
                    loading={idx <= 1 ? 'eager' : 'lazy'}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedPages((prev) => ({ ...prev, [pageKey]: true }))
                    }
                    className="w-full h-auto block"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Reader Footer Bar */}
        <div className="bg-white dark:bg-slate-900 p-3 sm:px-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setViewingPdfId(null)}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Files</span>
          </button>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
            <a
              href={viewingPdf.pdfUrl}
              download={viewingPdf.downloadName}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[38px] bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Minimalist File List View (No page images shown here)
  const filteredFiles = pdfResources.filter(
    (p) =>
      (selectedChapterId === 'all' || p.chapterId === selectedChapterId) &&
      (selectedCategory === 'all' || p.category === selectedCategory)
  );

  const currentChapter =
    selectedChapterId === 'all'
      ? null
      : pdfChapters.find((c) => c.id === selectedChapterId);

  return (
    <div className="max-w-3xl mx-auto w-full space-y-4">
      {/* Header, Category Filter & Chapter Menu */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white">
              PDF Files
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Grade 12 Study Files & Past Papers · {filteredFiles.length}{' '}
              {filteredFiles.length === 1 ? 'file' : 'files'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:inline-flex items-center bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl w-full sm:w-auto gap-0.5 sm:gap-0">
            {(['all', 'notes', 'questions', 'solutions'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 min-h-[34px] rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                  selectedCategory === cat
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs font-bold'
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

        {/* Chapter Filter Strip */}
        <div className="flex items-center sm:flex-wrap gap-1.5 pt-2.5 border-t border-slate-100 dark:border-slate-800 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedChapterId('all')}
            className={`px-3 min-h-[36px] rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
              selectedChapterId === 'all'
                ? 'bg-indigo-600 text-white shadow-2xs'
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
                className={`px-3 min-h-[36px] rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-2xs'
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

      {/* Minimalist File List */}
      {filteredFiles.length > 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden shadow-2xs">
          {filteredFiles.map((file) => {
            const isCopied = copiedId === file.id;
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
                className={`px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500/40 ${
                  file.available
                    ? 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40 cursor-pointer'
                    : 'opacity-60'
                }`}
              >
                {/* Left: File Icon + Name + Meta */}
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0 mt-0.5 sm:mt-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs sm:text-sm font-mono font-semibold text-slate-900 dark:text-white break-all">
                      {file.fileName}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap tabular-nums">
                      <span>Ch {file.chapterId}: {file.chapterTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {file.category === 'questions'
                          ? 'Questions Only'
                          : file.category === 'notes'
                          ? 'Lesson Notes'
                          : 'Solutions'}
                      </span>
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

                {/* Right: Minimalist Actions */}
                {file.available && (
                  <div className="w-full sm:w-auto flex items-center justify-end gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setViewingPdfId(file.id);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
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
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[38px] bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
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
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-8 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {currentChapter
              ? `Chapter ${currentChapter.id} (${currentChapter.title}) အတွက် PDF ဖိုင်များ မကြာမီ ထပ်တင်ပေးသွားပါမည်။`
              : 'PDF ဖိုင်များ မကြာမီ ထပ်တင်ပေးသွားပါမည်။'}
          </p>
        </div>
      )}
    </div>
  );
}
