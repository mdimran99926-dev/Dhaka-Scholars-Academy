import { ArrowRight, BookOpen, Play, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORY_LABELS, COURSES, formatBDT, toBanglaDigits, UI_COPY } from '../data/academyData';
import { Course, CourseCategory, Language } from '../types/academy';

interface CourseCatalogProps {
  lang: Language;
  onViewSyllabus: (course: Course) => void;
  onWatchDemo: (course: Course) => void;
  onEnrollCourse: (course: Course) => void;
}

const CATEGORIES: CourseCategory[] = ['all', 'academic', 'admission', 'skill', 'english'];

export function CourseCatalog({
  lang,
  onViewSyllabus,
  onWatchDemo,
  onEnrollCourse,
}: CourseCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedThumbnails, setFailedThumbnails] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[lang];

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        course.code,
        course.title.en,
        course.title.bn,
        course.subtitle.en,
        course.subtitle.bn,
        course.targetAudience.en,
        course.targetAudience.bn,
        course.mode,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const handleReset = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <section id="programs" className="py-16 sm:py-20 bg-[#060D21] border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-sky-400 tracking-wide">
            {copy.programsSection.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {copy.programsSection.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            {copy.programsSection.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs + Real-Time Search Bar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0B132B] border border-slate-800 rounded-lg"
            role="tablist"
            aria-label="Course categories"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {CATEGORY_LABELS[category][lang]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.programsSection.searchPlaceholder}
              aria-label={copy.programsSection.searchPlaceholder}
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#0B132B] border border-slate-700 rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Courses Grid or Empty State */}
        {filteredCourses.length === 0 ? (
          <div className="mt-10 bg-[#0B132B] border border-slate-800 rounded-xl p-10 text-center">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-3" aria-hidden="true" />
            <h3 className="text-base font-semibold text-white">
              {copy.programsSection.emptyTitle}
            </h3>
            <p className="mt-1.5 text-sm text-slate-400 max-w-md mx-auto">
              {copy.programsSection.emptyDesc}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
            >
              {copy.programsSection.resetButton}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const savingsPercent = Math.round(
                ((course.regularFee - course.discountedFee) / course.regularFee) * 100
              );

              return (
                <article
                  key={course.id}
                  className="bg-[#0B132B] border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-700"
                >
                  <div>
                    {/* 16:9 Course Demo Video Thumbnail */}
                    <button
                      type="button"
                      onClick={() => onWatchDemo(course)}
                      aria-label={`${copy.programsSection.watchDemo}: ${course.title[lang]}`}
                      className="group relative block w-full aspect-video bg-slate-900 overflow-hidden border-b border-slate-800 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-400"
                    >
                      {!failedThumbnails[course.id] ? (
                        <img
                          src={course.demoVideo.thumbnailUrl}
                          alt={course.demoVideo.title[lang]}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedThumbnails((prev) => ({ ...prev, [course.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4 text-white">
                          <span className="font-display text-sm font-medium text-center">
                            {course.demoVideo.title[lang]}
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                          <span className="w-8 h-8 rounded-full bg-sky-500 text-slate-950 inline-flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                          </span>
                          <span>{copy.programsSection.watchDemo}</span>
                        </span>

                        <span className="font-mono text-xs font-medium text-slate-100 bg-slate-950/80 px-2 py-1 rounded tabular-nums">
                          {course.demoVideo.durationLabel}
                        </span>
                      </div>
                    </button>

                    <div className="p-6 pb-0">
                      {/* Zero-pill unboxed metadata header */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400">
                        <span className="font-mono text-sky-400">{course.code}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-400 font-semibold">{course.mode}</span>
                        <span aria-hidden="true">·</span>
                        <span>{course.duration[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {lang === 'bn'
                            ? `${toBanglaDigits(course.totalClasses)} ${copy.programsSection.classesLabel}`
                            : `${course.totalClasses} ${copy.programsSection.classesLabel}`}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-semibold text-white leading-snug">
                        {course.title[lang]}
                      </h3>

                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                        {course.subtitle[lang]}
                      </p>

                      <dl className="mt-5 pt-4 border-t border-slate-800 space-y-2 text-xs">
                        <div className="flex items-baseline justify-between gap-4">
                          <dt className="text-slate-400">{copy.programsSection.nextBatch}</dt>
                          <dd className="font-medium text-slate-100 text-right">
                            {course.nextBatchDate[lang]}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                          <dt className="text-slate-400 shrink-0">
                            {lang === 'bn' ? 'উপযুক্ত' : 'Audience'}
                          </dt>
                          <dd className="font-medium text-slate-200 text-right">
                            {course.targetAudience[lang]}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="p-6 pt-4 mt-5 border-t border-slate-800">
                    <div className="flex items-baseline justify-between gap-3 mb-4">
                      <div>
                        <span className="block text-xs text-slate-400">
                          {copy.programsSection.feeLabel}
                        </span>
                        <div className="flex items-baseline gap-2 mt-0.5">
                          <span className="font-mono text-xl font-semibold text-sky-400 tabular-nums">
                            {formatBDT(course.discountedFee, lang)}
                          </span>
                          <span className="font-mono text-xs text-slate-500 line-through tabular-nums">
                            {formatBDT(course.regularFee, lang)}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                        {copy.programsSection.saveLabel}{' '}
                        {lang === 'bn' ? `${toBanglaDigits(savingsPercent)}%` : `${savingsPercent}%`}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => onViewSyllabus(course)}
                        className="px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {copy.programsSection.viewSyllabus}
                      </button>
                      <button
                        type="button"
                        onClick={() => onEnrollCourse(course)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>{copy.programsSection.enrollNow}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
