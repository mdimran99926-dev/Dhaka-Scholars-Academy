import { ArrowRight, Check, Play, X } from 'lucide-react';
import { useEffect } from 'react';
import { formatBDT, MENTORS, toBanglaDigits, UI_COPY } from '../data/academyData';
import { Course, Language } from '../types/academy';

interface SyllabusModalProps {
  course: Course | null;
  lang: Language;
  onClose: () => void;
  onWatchDemo: (course: Course) => void;
  onEnroll: (course: Course) => void;
}

export function SyllabusModal({
  course,
  lang,
  onClose,
  onWatchDemo,
  onEnroll,
}: SyllabusModalProps) {
  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  const instructor = MENTORS.find((m) => m.id === course.instructorId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0B132B] border border-slate-700 rounded-xl shadow-2xl text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-[#0B132B] border-b border-slate-800 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
              <span className="font-mono text-sky-400">{course.code}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400 font-semibold">{course.mode}</span>
              <span aria-hidden="true">·</span>
              <span>{course.duration[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {lang === 'bn'
                  ? `${toBanglaDigits(course.totalClasses)} ${copy.syllabusModal.classesUnit}`
                  : `${course.totalClasses} ${copy.syllabusModal.classesUnit}`}
              </span>
            </div>
            <h2
              id="syllabus-modal-title"
              className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-white"
            >
              {course.title[lang]}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.syllabusModal.closeLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-8">
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {course.subtitle[lang]}
          </p>

          {/* Compact Demo Lecture Video Thumbnail Strip */}
          <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/70 flex flex-col sm:flex-row items-stretch">
            <button
              type="button"
              onClick={() => onWatchDemo(course)}
              className="group relative sm:w-56 aspect-video sm:aspect-auto shrink-0 bg-slate-950 overflow-hidden cursor-pointer"
            >
              <img
                src={course.demoVideo.thumbnailUrl}
                alt={course.demoVideo.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-slate-950/35 flex items-center justify-center">
                <span className="w-11 h-11 rounded-full bg-sky-500 text-slate-950 inline-flex items-center justify-center shadow">
                  <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>
            <div className="p-4 flex flex-col justify-between gap-2 flex-1">
              <div>
                <p className="text-xs font-semibold text-sky-400">
                  {copy.programsSection.demoBadge} ·{' '}
                  <span className="font-mono tabular-nums">{course.demoVideo.durationLabel}</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {course.demoVideo.title[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onWatchDemo(course)}
                className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>{copy.programsSection.watchDemo}</span>
              </button>
            </div>
          </div>

          {/* Schedule & Lead Faculty Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-800">
            <div>
              <h3 className="text-xs font-semibold text-slate-400 tracking-wide">
                {copy.syllabusModal.scheduleHeading}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-white">
                {course.classScheduleSummary[lang]}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {copy.programsSection.nextBatch}: {course.nextBatchDate[lang]} ·{' '}
                {course.targetAudience[lang]}
              </p>
            </div>

            {instructor && (
              <div>
                <h3 className="text-xs font-semibold text-slate-400 tracking-wide">
                  {copy.syllabusModal.instructorHeading}
                </h3>
                <div className="mt-2 flex items-center gap-3">
                  <img
                    src={instructor.photoUrl}
                    alt={instructor.name[lang]}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-lg object-cover object-top border border-slate-700 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {instructor.name[lang]}
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {instructor.credentials[lang]}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Module-by-Module Curriculum */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">
              {copy.syllabusModal.curriculumHeading}
            </h3>
            <div className="divide-y divide-slate-800 border border-slate-800 rounded-lg bg-slate-900/50">
              {course.modules.map((mod) => (
                <div key={mod.moduleNumber} className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm sm:text-base font-semibold text-white">
                      <span className="font-mono text-sky-400 mr-2">{mod.moduleNumber}.</span>
                      {mod.title[lang]}
                    </h4>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {lang === 'bn'
                        ? `${toBanglaDigits(mod.classesCount)} ${copy.syllabusModal.classesUnit}`
                        : `${mod.classesCount} ${copy.syllabusModal.classesUnit}`}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-slate-300">
                    {mod.topics.map((topic, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-slate-500 select-none" aria-hidden="true">
                          —
                        </span>
                        <span>{topic[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Included Resources */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-3">
              {copy.syllabusModal.resourcesHeading}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {course.resources.map((resource, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{resource[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-slate-900 border-t border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-400 block">{copy.programsSection.feeLabel}</span>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-xl font-semibold text-sky-400 tabular-nums">
                {formatBDT(course.discountedFee, lang)}
              </span>
              <span className="font-mono text-xs text-slate-500 line-through tabular-nums">
                {formatBDT(course.regularFee, lang)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              {copy.syllabusModal.closeLabel}
            </button>
            <button
              type="button"
              onClick={() => onEnroll(course)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
            >
              <span>{copy.syllabusModal.enrollAction}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
