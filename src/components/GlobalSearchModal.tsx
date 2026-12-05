import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  BookOpen,
  Calculator,
  FileText,
  Download,
  ArrowRight,
  CornerDownLeft,
} from 'lucide-react';
import { chapters } from '../data/chapters';
import { pdfResources } from '../data/pdfResources';
import { pastQuestions } from '../data/pastQuestions';

export type SearchAction =
  | { type: 'chapter'; chapterId: number }
  | { type: 'formulas' }
  | { type: 'pdf'; pdfId: string }
  | { type: 'past-questions' };

interface SearchResultItem {
  id: string;
  group: 'Chapters' | 'PDF Files' | 'Formulas' | 'Past Papers';
  title: string;
  subtitle: string;
  action: SearchAction;
}

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (action: SearchAction) => void;
}

function cleanMathPreview(text: string): string {
  return text
    .replace(/\$\$/g, '')
    .replace(/\$/g, '')
    .replace(/\\dfrac|\\frac/g, '')
    .replace(/\\cdot/g, '·')
    .replace(/\\cdots/g, '...')
    .replace(/\\ge/g, '≥')
    .replace(/\\le/g, '≤')
    .replace(/\\sqrt/g, '√')
    .replace(/\\overline/g, '')
    .replace(/\\left|\\right|\\,|\\;/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function GlobalSearchModal({
  isOpen,
  onClose,
  onSelect,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const allItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];

    for (const ch of chapters) {
      items.push({
        id: `ch-${ch.id}`,
        group: 'Chapters',
        title: `Chapter ${ch.id}: ${ch.title}`,
        subtitle: cleanMathPreview(ch.tagline),
        action: { type: 'chapter', chapterId: ch.id },
      });
    }

    for (const pdf of pdfResources) {
      if (!pdf.available) continue;
      const catLabel =
        pdf.category === 'notes'
          ? 'Lesson Notes'
          : pdf.category === 'questions'
          ? 'Questions Only'
          : 'Worked Solutions';
      items.push({
        id: `pdf-${pdf.id}`,
        group: 'PDF Files',
        title: pdf.fileName,
        subtitle: `Chapter ${pdf.chapterId} · ${catLabel} · ${pdf.pageCount} Pages`,
        action: { type: 'pdf', pdfId: pdf.id },
      });
    }

    for (const ch of chapters) {
      for (const f of ch.formulas) {
        items.push({
          id: `formula-${ch.id}-${f.id}`,
          group: 'Formulas',
          title: f.name,
          subtitle: `Chapter ${ch.id}: ${ch.title} · ${cleanMathPreview(f.description)}`,
          action: { type: 'formulas' },
        });
      }
    }

    for (const pq of pastQuestions) {
      items.push({
        id: `pq-${pq.id}`,
        group: 'Past Papers',
        title: cleanMathPreview(pq.questionText).slice(0, 110),
        subtitle: `Chapter ${pq.chapterId} · ${pq.year} · Section (${pq.section}) · Q${pq.questionNumber}`,
        action: { type: 'past-questions' },
      });
    }

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Quick defaults: first 4 chapters + newest 4 PDFs
      const quickChapters = allItems.filter((i) => i.group === 'Chapters').slice(0, 4);
      const quickPdfs = allItems.filter((i) => i.group === 'PDF Files').slice(-4).reverse();
      return [...quickChapters, ...quickPdfs];
    }

    const tokens = q.split(/\s+/).filter(Boolean);
    const matched = allItems.filter((item) => {
      const haystack = `${item.title} ${item.subtitle} ${item.group}`.toLowerCase();
      return tokens.every((t) => haystack.includes(t));
    });

    // Cap per group for scannable results
    const counts: Record<string, number> = {};
    const limited: SearchResultItem[] = [];
    for (const item of matched) {
      const c = counts[item.group] || 0;
      if (c >= 4) continue;
      counts[item.group] = c + 1;
      limited.push(item);
      if (limited.length >= 12) break;
    }
    return limited;
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        onSelect(results[activeIndex].action);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, activeIndex, onClose, onSelect]);

  const getGroupIcon = (group: SearchResultItem['group']) => {
    switch (group) {
      case 'Chapters':
        return <BookOpen className="w-4 h-4 shrink-0" />;
      case 'PDF Files':
        return <Download className="w-4 h-4 shrink-0" />;
      case 'Formulas':
        return <Calculator className="w-4 h-4 shrink-0" />;
      case 'Past Papers':
        return <FileText className="w-4 h-4 shrink-0" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-[2px] z-50"
          />
          <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh] pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search Unlock Education"
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-[75vh]"
            >
              {/* Search Input Header */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200/80 dark:border-slate-800">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search chapters, formulas, PDFs, or past papers..."
                  className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none min-w-0"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search query"
                    className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="px-2 py-1 text-[11px] font-mono text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-md transition-colors cursor-pointer shrink-0"
                >
                  Esc
                </button>
              </div>

              {/* Results List */}
              <div className="overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70">
                {results.length > 0 ? (
                  results.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    const showGroupHeader =
                      idx === 0 || results[idx - 1].group !== item.group;
                    return (
                      <div key={item.id}>
                        {showGroupHeader && (
                          <div className="px-4 pt-3 pb-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 bg-slate-50/70 dark:bg-slate-950/30">
                            {query.trim() ? item.group : `Quick Access · ${item.group}`}
                          </div>
                        )}
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => {
                            onSelect(item.action);
                            onClose();
                          }}
                          className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-indigo-50/80 dark:bg-indigo-950/40'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <div
                              className={`mt-0.5 ${
                                isActive
                                  ? 'text-indigo-600 dark:text-indigo-400'
                                  : 'text-slate-400 dark:text-slate-500'
                              }`}
                            >
                              {getGroupIcon(item.group)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5 tabular-nums">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <ArrowRight
                            className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                              isActive
                                ? 'text-indigo-600 dark:text-indigo-400 translate-x-0.5'
                                : 'text-slate-300 dark:text-slate-600'
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-12 px-4 text-center space-y-1.5">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      No matching results found
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Try searching for a chapter number, topic, year (e.g. 2026), or formula name.
                    </p>
                  </div>
                )}
              </div>

              {/* Keyboard Hints Footer */}
              <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <CornerDownLeft className="w-3 h-3" /> Open
                  </span>
                  <span>↑↓ Navigate</span>
                </div>
                <span className="tabular-nums">Unlock Education</span>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
