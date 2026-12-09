import { COURSES, UI_COPY } from '../data/academyData';
import { Course, Language } from '../types/academy';

interface InstitutionalFooterProps {
  lang: Language;
  onSelectCourse: (course: Course) => void;
}

export function InstitutionalFooter({ lang, onSelectCourse }: InstitutionalFooterProps) {
  const copy = UI_COPY[lang];
  const supportAnchors = ['#routine', '#notices', '#results', '#admission'];

  return (
    <footer className="bg-[#020617] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              className="font-display text-xl font-bold text-white tracking-tight inline-block"
            >
              {copy.brandName}
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {copy.footer.description}
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-200">{copy.footer.campusHeading}</p>
              <p>{copy.footer.campusAddress}</p>
              <p className="font-mono text-sky-400 tabular-nums">
                +880 1711-004820 · admissions@dhakascholars.edu.bd
              </p>
              <p>{copy.footer.hoursText}</p>
            </div>
          </div>

          {/* Quick Course Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-white tracking-wide">
              {copy.footer.programsHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="text-left text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    {course.title[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Student Portal & Resources */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-white tracking-wide">
              {copy.footer.supportHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {copy.footer.supportLinks.map((label, idx) => (
                <li key={label}>
                  <a
                    href={supportAnchors[idx] ?? '#admission'}
                    className="text-slate-400 hover:text-sky-400 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>{copy.footer.copyright}</p>
          <p>{copy.topBarCampus}</p>
        </div>
      </div>
    </footer>
  );
}
