import { ArrowRight, BookOpen, Pause, Play, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { formatBDT, MENTORS, UI_COPY } from '../data/academyData';
import { Course, Language } from '../types/academy';

interface VideoPreviewModalProps {
  course: Course | null;
  lang: Language;
  onClose: () => void;
  onViewSyllabus: (course: Course) => void;
  onEnroll: (course: Course) => void;
}

function formatSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VideoPreviewModal({
  course,
  lang,
  onClose,
  onViewSyllabus,
  onEnroll,
}: VideoPreviewModalProps) {
  const copy = UI_COPY[lang];
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setIsPlaying(false);
    setElapsedSeconds(0);
    setImgError(false);
  }, [course?.id]);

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

  useEffect(() => {
    if (!course || !isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= course.demoVideo.durationSeconds) {
          setIsPlaying(false);
          return course.demoVideo.durationSeconds;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [course, isPlaying]);

  const activeChapter = useMemo(() => {
    if (!course) return null;
    const chapters = course.demoVideo.chapters;
    let current = chapters[0];
    for (const ch of chapters) {
      if (elapsedSeconds >= ch.seconds) {
        current = ch;
      }
    }
    return current;
  }, [course, elapsedSeconds]);

  if (!course) return null;

  const instructor = MENTORS.find((m) => m.id === course.instructorId);

  const handleSelectChapter = (seconds: number) => {
    setElapsedSeconds(seconds);
    setIsPlaying(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#0B132B] border border-slate-700 rounded-xl shadow-2xl text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#0B132B] border-b border-slate-800 px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-400 tracking-wide">
              {copy.videoModal.kicker} · <span className="font-mono">{course.code}</span>
            </p>
            <h2
              id="video-modal-title"
              className="mt-1 font-display text-lg sm:text-xl font-semibold text-white"
            >
              {course.demoVideo.title[lang]}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.videoModal.closeLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* 16:9 Interactive Video Lecture Stage */}
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
            <div className="relative aspect-video w-full bg-slate-900">
              {!imgError ? (
                <img
                  src={course.demoVideo.thumbnailUrl}
                  alt={course.demoVideo.title[lang]}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`w-full h-full object-cover transition-opacity duration-200 ${
                    isPlaying ? 'opacity-85' : 'opacity-95'
                  }`}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-950 flex flex-col items-center justify-center text-white p-6 text-center">
                  <BookOpen className="w-10 h-10 text-sky-400 mb-2" aria-hidden="true" />
                  <p className="font-display text-lg font-medium">{course.demoVideo.title[lang]}</p>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? copy.videoModal.pauseLabel : copy.videoModal.playLabel}
                className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {isPlaying ? (
                  <Pause className="w-7 h-7 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                )}
              </button>

              {activeChapter && (
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white pointer-events-none">
                  <p className="text-xs font-mono text-sky-400">
                    {copy.videoModal.nowPlaying}: {activeChapter.timestamp} —{' '}
                    {activeChapter.title[lang]}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-100 max-w-3xl leading-snug">
                    {activeChapter.keyPoint[lang]}
                  </p>
                </div>
              )}
            </div>

            <div className="bg-slate-900 text-slate-200 px-4 py-3 flex items-center gap-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.videoModal.pauseLabel}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.videoModal.playLabel}</span>
                  </>
                )}
              </button>

              <input
                type="range"
                min={0}
                max={course.demoVideo.durationSeconds}
                value={elapsedSeconds}
                onChange={(e) => setElapsedSeconds(Number(e.target.value))}
                aria-label="Lecture progress"
                className="flex-1 h-1.5 accent-sky-400 cursor-pointer"
              />

              <span className="font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap">
                {formatSeconds(elapsedSeconds)} / {course.demoVideo.durationLabel}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <h3 className="text-sm font-semibold text-white mb-3">
                {copy.videoModal.chaptersHeading}
              </h3>
              <div className="divide-y divide-slate-800 border border-slate-800 rounded-lg">
                {course.demoVideo.chapters.map((chapter) => {
                  const isCurrent = activeChapter?.timestamp === chapter.timestamp;
                  return (
                    <button
                      key={chapter.timestamp}
                      type="button"
                      onClick={() => handleSelectChapter(chapter.seconds)}
                      className={`w-full text-left p-3.5 sm:p-4 transition-colors cursor-pointer flex items-start gap-3.5 ${
                        isCurrent ? 'bg-slate-800/70' : 'bg-slate-900/40 hover:bg-slate-800/40'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-semibold px-2 py-1 rounded tabular-nums shrink-0 ${
                          isCurrent
                            ? 'bg-sky-500 text-slate-950'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {chapter.timestamp}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white">
                          {chapter.title[lang]}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">
                          {chapter.keyPoint[lang]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-4">
              {instructor && (
                <div className="border border-slate-800 rounded-lg p-4 bg-slate-900/60 space-y-3">
                  <p className="text-xs font-semibold text-slate-400">
                    {copy.syllabusModal.instructorHeading}
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={instructor.photoUrl}
                      alt={instructor.name[lang]}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-lg object-cover object-top border border-slate-700 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {instructor.name[lang]}
                      </p>
                      <p className="text-xs text-slate-400 truncate">
                        {instructor.designation[lang]}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{instructor.bio[lang]}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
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

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onViewSyllabus(course)}
              className="px-4 py-2.5 text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              {copy.videoModal.viewSyllabusAction}
            </button>
            <button
              type="button"
              onClick={() => onEnroll(course)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
            >
              <span>{copy.videoModal.enrollAction}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
