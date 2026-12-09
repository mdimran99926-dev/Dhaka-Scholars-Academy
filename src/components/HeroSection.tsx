import { ArrowRight } from 'lucide-react';
import { UI_COPY } from '../data/academyData';
import { Language } from '../types/academy';
import { HeroClassroomIllustration } from './RoadmapIllustrations';

interface HeroSectionProps {
  lang: Language;
  onExplorePrograms: () => void;
  onApplyAdmission: () => void;
}

export function HeroSection({ lang, onExplorePrograms, onApplyAdmission }: HeroSectionProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';

  return (
    <section id="home" className="bg-academy-grid border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16">
        {/* Centered Hero Classroom Illustration matching reference layout */}
        <div className="max-w-2xl mx-auto">
          <HeroClassroomIllustration />
        </div>

        {/* Bold Display Headline with Sky-to-Emerald Gradient Highlight */}
        <div className="mt-6 max-w-4xl mx-auto text-center lg:text-left">
          <p className="text-xs font-semibold text-sky-400 tracking-wide mb-3">
            {copy.hero.kicker}
          </p>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.18]">
            {isBn ? (
              <>
                সীমাহীন শিখুন, গড়ে তুলুন{' '}
                <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                  আপনার আত্মবিশ্বাস
                </span>
              </>
            ) : (
              <>
                Learn Limitless To Build Your{' '}
                <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                  Self-Confidence
                </span>
              </>
            )}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mx-auto lg:mx-0">
            {copy.hero.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              type="button"
              onClick={onExplorePrograms}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-sm transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <span>{copy.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onApplyAdmission}
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-slate-200 bg-slate-900/70 border border-slate-700 hover:border-sky-400 hover:text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {copy.hero.secondaryCta}
            </button>
          </div>
        </div>

        {/* Full-Width 4-Column Institutional Metrics Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-800">
          {copy.stats.map((stat, idx) => (
            <div key={stat.label} className={idx > 0 ? 'lg:pl-8' : 'lg:pr-6'}>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-sky-400 tabular-nums tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">{stat.label}</p>
              <p className="mt-0.5 text-xs text-slate-400 leading-snug">{stat.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
