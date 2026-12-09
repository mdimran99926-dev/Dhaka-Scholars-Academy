import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { NOTICE_CATEGORY_LABELS, NOTICES, UI_COPY } from '../data/academyData';
import { Language } from '../types/academy';

interface NoticeBoardSectionProps {
  lang: Language;
}

export function NoticeBoardSection({ lang }: NoticeBoardSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(NOTICES[0].id);
  const copy = UI_COPY[lang];

  const toggleNotice = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section id="notices" className="py-16 sm:py-20 bg-[#04091A] border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-sky-400 tracking-wide">
            {copy.noticesSection.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {copy.noticesSection.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            {copy.noticesSection.subtitle}
          </p>
        </div>

        <div className="mt-8 bg-[#0B132B] border border-slate-800 rounded-xl divide-y divide-slate-800">
          {NOTICES.map((notice) => {
            const isExpanded = expandedId === notice.id;
            return (
              <article key={notice.id} className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    {/* Unboxed typographic metadata */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                      <span className="font-mono text-slate-300 tabular-nums">
                        {notice.referenceNo}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-sky-400">
                        {NOTICE_CATEGORY_LABELS[notice.category][lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{notice.date[lang]}</span>
                      {notice.isImportant && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-amber-400">
                            {copy.noticesSection.importantLabel}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      <button
                        type="button"
                        onClick={() => toggleNotice(notice.id)}
                        aria-expanded={isExpanded}
                        className="text-left hover:text-sky-400 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 rounded"
                      >
                        {notice.title[lang]}
                      </button>
                    </h3>

                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                      {notice.summary[lang]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleNotice(notice.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-sky-400 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
                  >
                    <span>
                      {isExpanded
                        ? copy.noticesSection.hideDetails
                        : copy.noticesSection.readDetails}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-slate-800 space-y-2 text-sm text-slate-300 leading-relaxed">
                    {notice.details.map((paragraph, idx) => (
                      <p key={idx}>{paragraph[lang]}</p>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
