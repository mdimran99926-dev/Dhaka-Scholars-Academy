import { GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { MENTORS, STUDENT_RESULTS, toBanglaDigits, UI_COPY } from '../data/academyData';
import { Language } from '../types/academy';

interface SectionLangProps {
  lang: Language;
}

export function FacultySection({ lang }: SectionLangProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="faculty" className="py-16 sm:py-20 bg-[#04091A] border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-sky-400 tracking-wide">
            {copy.facultySection.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
            {isBn ? (
              <>
                প্রধান{' '}
                <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                  প্রশিক্ষক ও শিক্ষকমণ্ডলী
                </span>
              </>
            ) : (
              <>
                Lead{' '}
                <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                  Instructors & Faculty
                </span>
              </>
            )}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            {copy.facultySection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MENTORS.map((mentor) => (
            <article
              key={mentor.id}
              className="bg-[#0B132B] border border-slate-800 rounded-xl overflow-hidden flex flex-col hover:border-slate-700 transition-colors"
            >
              <div className="aspect-square w-full bg-slate-900 overflow-hidden border-b border-slate-800">
                {!failedImages[mentor.id] ? (
                  <img
                    src={mentor.photoUrl}
                    alt={mentor.name[lang]}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [mentor.id]: true }))
                    }
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex flex-col items-center justify-center p-4 text-center">
                    <GraduationCap className="w-10 h-10 text-sky-400 mb-2" aria-hidden="true" />
                    <span className="text-xs font-medium text-slate-300">
                      {mentor.name[lang]}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-sky-400">
                    {mentor.subjectArea[lang]}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {mentor.name[lang]}
                  </h3>
                  <p className="text-xs font-medium text-slate-300 mt-0.5">
                    {mentor.designation[lang]}
                  </p>
                  <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                    {mentor.bio[lang]}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
                  <p className="font-medium text-slate-200">{mentor.credentials[lang]}</p>
                  <p className="font-mono tabular-nums text-emerald-400">
                    {lang === 'bn'
                      ? `${toBanglaDigits(mentor.experienceYears)} ${copy.facultySection.experienceUnit}`
                      : `${mentor.experienceYears} ${copy.facultySection.experienceUnit}`}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ResultsSection({ lang }: SectionLangProps) {
  const copy = UI_COPY[lang];

  return (
    <section id="results" className="py-16 sm:py-20 bg-[#060D21] border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-sky-400 tracking-wide">
            {copy.resultsSection.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {copy.resultsSection.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            {copy.resultsSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {STUDENT_RESULTS.map((result) => (
            <article
              key={result.id}
              className="border border-slate-800 rounded-xl p-6 bg-[#0B132B] flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-semibold text-emerald-400">
                    {result.institutionOrScore[lang]}
                  </span>
                  <span className="font-mono tabular-nums">{result.batchYear}</span>
                </div>

                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {result.achievement[lang]}
                </h3>

                <blockquote className="mt-3 text-sm text-slate-300 leading-relaxed">
                  “{result.quote[lang]}”
                </blockquote>
              </div>

              <footer className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span className="font-semibold text-white">{result.studentName[lang]}</span>
                <span className="text-slate-400">{result.courseTaken[lang]}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
