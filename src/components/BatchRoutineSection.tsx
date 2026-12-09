import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BATCH_SCHEDULES, COURSES, toBanglaDigits, UI_COPY } from '../data/academyData';
import { BatchSchedule, Course, Language } from '../types/academy';

interface BatchRoutineSectionProps {
  lang: Language;
  onSelectBatch: (batch: BatchSchedule, course: Course) => void;
}

type ModeFilter = 'all' | 'Online' | 'Campus';

export function BatchRoutineSection({ lang, onSelectBatch }: BatchRoutineSectionProps) {
  const [modeFilter, setModeFilter] = useState<ModeFilter>('all');
  const [courseFilter, setCourseFilter] = useState<string>('all');
  const copy = UI_COPY[lang];

  const courseMap = useMemo(() => {
    const map = new Map<string, Course>();
    COURSES.forEach((c) => map.set(c.id, c));
    return map;
  }, []);

  const filteredBatches = useMemo(() => {
    return BATCH_SCHEDULES.filter((batch) => {
      const matchesMode = modeFilter === 'all' || batch.mode === modeFilter;
      const matchesCourse = courseFilter === 'all' || batch.courseId === courseFilter;
      return matchesMode && matchesCourse;
    });
  }, [modeFilter, courseFilter]);

  const renderSeatStatus = (batch: BatchSchedule) => {
    if (batch.seatStatus === 'available') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 tabular-nums">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {lang === 'bn'
              ? `${toBanglaDigits(batch.seatsRemaining)} টি আসন খালি`
              : `${batch.seatsRemaining} ${copy.routineSection.seatsAvailable}`}
          </span>
        </span>
      );
    }
    if (batch.seatStatus === 'limited') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 tabular-nums">
          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {lang === 'bn'
              ? `মাত্র ${toBanglaDigits(batch.seatsRemaining)} টি আসন বাকি`
              : `${batch.seatsRemaining} Left · ${copy.routineSection.seatsLimited}`}
          </span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{copy.routineSection.seatsWaitlist}</span>
      </span>
    );
  };

  return (
    <section id="routine" className="py-16 sm:py-20 bg-[#04091A] border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-sky-400 tracking-wide">
              {copy.routineSection.kicker}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {copy.routineSection.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {copy.routineSection.subtitle}
            </p>
          </div>

          {/* Mode + Program Filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div
              className="inline-flex items-center p-1 bg-[#0B132B] border border-slate-800 rounded-lg"
              role="group"
              aria-label="Filter batches by mode"
            >
              {(['all', 'Online', 'Campus'] as ModeFilter[]).map((mode) => {
                const label =
                  mode === 'all'
                    ? copy.routineSection.filterAll
                    : mode === 'Online'
                    ? copy.routineSection.filterOnline
                    : copy.routineSection.filterCampus;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setModeFilter(mode)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      modeFilter === mode
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              aria-label="Filter batches by program"
              className="px-3.5 py-2 text-xs sm:text-sm bg-[#0B132B] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-sky-400"
            >
              <option value="all">{copy.routineSection.filterCourseAll}</option>
              {COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Empty Filter State */}
        {filteredBatches.length === 0 ? (
          <div className="mt-8 border border-slate-800 rounded-xl p-8 text-center bg-[#0B132B]">
            <p className="text-sm font-medium text-slate-200">
              {lang === 'bn'
                ? 'নির্বাচিত ফিল্টারে কোনো ব্যাচ পাওয়া যায়নি।'
                : 'No batches match the selected mode and program combination.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setModeFilter('all');
                setCourseFilter('all');
              }}
              className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 cursor-pointer"
            >
              {copy.programsSection.resetButton}
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Clean Institutional Table */}
            <div className="mt-8 hidden md:block border border-slate-800 rounded-xl overflow-hidden bg-[#0B132B]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900/80 border-b border-slate-800 text-xs font-semibold text-slate-300">
                    <th className="py-3.5 px-5">{copy.routineSection.headers.batch}</th>
                    <th className="py-3.5 px-5">{copy.routineSection.headers.program}</th>
                    <th className="py-3.5 px-5">{copy.routineSection.headers.schedule}</th>
                    <th className="py-3.5 px-5">{copy.routineSection.headers.mode}</th>
                    <th className="py-3.5 px-5">{copy.routineSection.headers.seats}</th>
                    <th className="py-3.5 px-5 text-right">{copy.routineSection.headers.action}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-sm">
                  {filteredBatches.map((batch) => {
                    const course = courseMap.get(batch.courseId);
                    if (!course) return null;
                    return (
                      <tr key={batch.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-4 px-5 font-mono text-xs font-semibold text-sky-400 whitespace-nowrap tabular-nums">
                          {batch.batchCode}
                        </td>
                        <td className="py-4 px-5 font-medium text-white">
                          {course.title[lang]}
                        </td>
                        <td className="py-4 px-5 text-slate-300 tabular-nums">
                          <div className="font-medium text-slate-100">{batch.days[lang]}</div>
                          <div className="text-xs text-slate-400 mt-0.5">{batch.timeSlot[lang]}</div>
                        </td>
                        <td className="py-4 px-5 text-slate-300">
                          <div className="font-medium text-slate-100">{batch.mode}</div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            {batch.campusRoom[lang]}
                          </div>
                        </td>
                        <td className="py-4 px-5 whitespace-nowrap">{renderSeatStatus(batch)}</td>
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onSelectBatch(batch, course)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-sky-400 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                          >
                            <span>
                              {batch.seatStatus === 'waitlist'
                                ? copy.routineSection.joinWaitlist
                                : copy.routineSection.bookSeat}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card Stack */}
            <div className="mt-6 md:hidden space-y-4">
              {filteredBatches.map((batch) => {
                const course = courseMap.get(batch.courseId);
                if (!course) return null;
                return (
                  <div
                    key={batch.id}
                    className="border border-slate-800 rounded-xl p-4 bg-[#0B132B] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-sky-400">
                        {batch.batchCode}
                      </span>
                      {renderSeatStatus(batch)}
                    </div>
                    <h3 className="font-semibold text-white text-base">
                      {course.title[lang]}
                    </h3>
                    <div className="text-xs text-slate-300 space-y-1">
                      <p className="tabular-nums">
                        {batch.days[lang]} · {batch.timeSlot[lang]}
                      </p>
                      <p className="text-slate-400">
                        {batch.mode} · {batch.campusRoom[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectBatch(batch, course)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
                    >
                      <span>
                        {batch.seatStatus === 'waitlist'
                          ? copy.routineSection.joinWaitlist
                          : copy.routineSection.bookSeat}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
