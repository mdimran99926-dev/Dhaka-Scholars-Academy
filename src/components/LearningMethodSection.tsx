import { ArrowDown } from 'lucide-react';
import { Language } from '../types/academy';
import {
  SpecialtiesIllustration,
  StepFourIllustration,
  StepOneIllustration,
  StepThreeIllustration,
  StepTwoIllustration,
} from './RoadmapIllustrations';

interface LearningMethodSectionProps {
  lang: Language;
}

export function LearningMethodSection({ lang }: LearningMethodSectionProps) {
  const isBn = lang === 'bn';

  const pillars = isBn
    ? [
        {
          title: 'ইন্টারেক্টিভ লাইভ ও রেকর্ডেড ক্লাস',
          description:
            'রেকর্ডেড কনসেপচুয়াল ক্লাস দেখে প্রতিদিন নতুন বিষয় শিখুন এবং সরাসরি লাইভ ক্লাসে শিক্ষকদের কাছ থেকে প্রতিটি প্রশ্নের সমাধান বুঝে নিন।',
        },
        {
          title: 'মডিউলভিত্তিক সুশৃঙ্খল স্টাডি প্ল্যান',
          description:
            'পিছিয়ে পড়ার কোনো সুযোগ নেই। প্রতিটি অধ্যায়ের সাথে থাকছে নির্ধারিত কুইজ, অ্যাসাইনমেন্ট এবং বোর্ড ও ভর্তি পরীক্ষার উপযোগী অনুশীলন শিট।',
        },
        {
          title: 'কনসেপচুয়াল ফাউন্ডেশন ও ক্র্যাশ রিভিশন',
          description:
            'এটি শুধু একটি কোর্স নয়; বরং মৌলিক ধারণা থেকে শুরু করে চূড়ান্ত পরীক্ষার পূর্ণ প্রস্তুতি পর্যন্ত একটি ধারাবাহিক শিক্ষণ যাত্রা।',
        },
        {
          title: 'ভর্তি, স্কলারশিপ ও ক্যারিয়ার গাইডলাইন',
          description:
            'নিয়মিত মূল্যায়ন, ওএমআর মডেল টেস্ট ও প্রজেক্ট কোড রিভিউর মাধ্যমে কাঙ্ক্ষিত বিশ্ববিদ্যালয় বা ক্যারিয়ার লক্ষ্যে পৌঁছাতে পূর্ণ দিকনির্দেশনা।',
        },
      ]
    : [
        {
          title: 'Interactive Live & Recorded Classes',
          description:
            'Learn new concepts daily with structured recorded lectures and join live sessions to clear doubts directly with senior faculty.',
        },
        {
          title: 'Module-Based Study Plan',
          description:
            'Never fall behind with a disciplined module roadmap packed with quizzes, weekly assignments, and exam-grade practice drills.',
        },
        {
          title: 'Conceptual Foundation & Crash Mastery',
          description:
            'More than a single course—build deep conceptual clarity from foundational principles to full mock test mastery.',
        },
        {
          title: 'Admission & Career Placement Guidance',
          description:
            'Dedicated OMR drills, written script feedback, and real capstone portfolio reviews to reach your university or career goal.',
        },
      ];

  return (
    <div className="bg-academy-grid border-b border-slate-800">
      {/* Section A: Effective Personalized Learning (Timeline List) */}
      <section className="py-16 sm:py-20 border-b border-slate-800/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-center text-white tracking-tight leading-tight">
            {isBn ? (
              <>
                কার্যকর ও{' '}
                <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                  ব্যক্তিকেন্দ্রিক শিক্ষণ
                </span>
              </>
            ) : (
              <>
                Effective{' '}
                <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                  Personalized Learning
                </span>
              </>
            )}
          </h2>

          <div className="mt-12 relative">
            <div
              className="hidden sm:block absolute left-5 top-5 bottom-5 w-px bg-slate-700"
              aria-hidden="true"
            />
            <div className="space-y-9">
              {pillars.map((item) => (
                <div key={item.title} className="relative flex items-start gap-5">
                  <div className="w-10 h-10 rounded-full border border-sky-400/70 bg-[#04091A] text-sky-400 flex items-center justify-center shrink-0 z-10">
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="pt-0.5">
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Specialties Banner + 4-Step Dashed Learning Journey */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Specialties Header */}
          <div className="text-center max-w-2xl mx-auto">
            <SpecialtiesIllustration />
            <h2 className="mt-6 font-display text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              {isBn ? (
                <>
                  ঢাকা স্কলার্স একাডেমির{' '}
                  <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                    বিশেষত্ব কী?
                  </span>
                </>
              ) : (
                <>
                  What Are The Specialties Of{' '}
                  <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                    Our Academy?
                  </span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              {isBn
                ? 'কোর্সে ভর্তি হওয়ার পর প্রতিটি শিক্ষার্থী যে ধাপগুলো অনুসরণ করে'
                : 'The structured progression every student follows after enrollment'}
            </p>
          </div>

          {/* 4-Step Connected Dashed Roadmap */}
          <div className="mt-16 space-y-12 lg:space-y-4">
            {/* Step 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-2 text-left lg:text-center">
                <p className="font-mono text-lg font-bold text-sky-400">
                  {isBn ? 'ধাপ ১' : 'STEP 1'}
                </p>
                <p className="text-xs font-medium text-slate-400 tracking-wide mt-0.5">
                  {isBn ? 'অধ্যয়ন' : 'LEARNING'}
                </p>
              </div>
              <div className="lg:col-span-5 text-left lg:text-center">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {isBn ? 'প্রতিদিন নির্দিষ্ট অধ্যায়' : 'Everyday Particular Chapter'}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {isBn
                    ? 'প্রতিদিন সুশৃঙ্খলভাবে একটি নির্দিষ্ট অধ্যায়ের ক্লাস ও লেকচার শিট উন্মুক্ত করা হয়। প্রতিটি মডিউলের সাথে কুইজ, অ্যাসাইনমেন্ট ও অনুশীলন থাকায় কোনো বিষয় বাদ পড়ার সুযোগ থাকে না।'
                    : 'Every day focuses cleanly on one structured chapter with module-wise study sheets, practice quizzes, and assignments so you never fall behind.'}
                </p>
              </div>
              <div className="lg:col-span-5">
                <StepOneIllustration />
              </div>
            </div>

            {/* Dashed Connector 1 -> 2 */}
            <div className="hidden lg:block px-12" aria-hidden="true">
              <div className="h-14 border-l-2 border-b-2 border-dashed border-slate-600 rounded-bl-3xl ml-4 mr-8" />
              <div className="h-10 border-r-2 border-dashed border-slate-600 rounded-tr-3xl mr-8 -mt-0.5" />
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <StepTwoIllustration />
              </div>
              <div className="lg:col-span-5 order-1 lg:order-2 text-left lg:text-center">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {isBn ? 'ধাপে ধাপে প্রজেক্ট ও অনুশীলন' : 'Step-by-Step Practical Method'}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {isBn
                    ? 'প্রতিটি অধ্যায়ের শেষে থাকে নির্ধারিত টাস্ক, ৫–১০টি ভিডিও লেকচার ও বাস্তবধর্মী অনুশীলন। নিয়মিত হোমওয়ার্ক ও প্রশ্নোত্তর সেশনের মাধ্যমে প্রতিটি ধারণা পরিষ্কার হয়।'
                    : 'Each chapter pairs 5–10 focused lessons with practical exercises, homework drills, and live problem-solving workshops.'}
                </p>
              </div>
              <div className="lg:col-span-2 order-first lg:order-3 text-left lg:text-center">
                <p className="font-mono text-lg font-bold text-emerald-400">
                  {isBn ? 'ধাপ ২' : 'STEP 2'}
                </p>
                <p className="text-xs font-medium text-slate-400 tracking-wide mt-0.5">
                  {isBn ? 'অনুশীলন' : 'PRACTICING'}
                </p>
              </div>
            </div>

            {/* Dashed Connector 2 -> 3 */}
            <div className="hidden lg:block px-12" aria-hidden="true">
              <div className="h-14 border-r-2 border-b-2 border-dashed border-slate-600 rounded-br-3xl mr-8 ml-4" />
              <div className="h-10 border-l-2 border-dashed border-slate-600 rounded-tl-3xl ml-4 -mt-0.5" />
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-2 text-left lg:text-center">
                <p className="font-mono text-lg font-bold text-sky-400">
                  {isBn ? 'ধাপ ৩' : 'STEP 3'}
                </p>
                <p className="text-xs font-medium text-slate-400 tracking-wide mt-0.5">
                  {isBn ? 'বিশ্লেষণ' : 'THINKING'}
                </p>
              </div>
              <div className="lg:col-span-5 text-left lg:text-center">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {isBn ? 'বিশ্লেষণাত্মক চিন্তাশক্তির বিকাশ' : 'Critical Thinking Ability'}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {isBn
                    ? 'প্রতি ২–৩ অধ্যায় পরপর থাকে বিশেষ প্র্যাকটিস ডে ও কনসেপচুয়াল সেশন। এতে মুখস্থবিদ্যার বদলে পরীক্ষার নতুন ও জটিল প্রশ্ন সমাধানের দক্ষতা তৈরি হয়।'
                    : 'Every 2–3 chapters feature a dedicated review day and conceptual workshop so you solve unfamiliar exam and engineering problems confidently.'}
                </p>
              </div>
              <div className="lg:col-span-5">
                <StepThreeIllustration />
              </div>
            </div>

            {/* Dashed Connector 3 -> 4 */}
            <div className="hidden lg:block px-12" aria-hidden="true">
              <div className="h-14 border-l-2 border-b-2 border-dashed border-slate-600 rounded-bl-3xl ml-4 mr-8" />
              <div className="h-10 border-r-2 border-dashed border-slate-600 rounded-tr-3xl mr-8 -mt-0.5" />
            </div>

            {/* Step 4 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <StepFourIllustration />
              </div>
              <div className="lg:col-span-5 order-1 lg:order-2 text-left lg:text-center">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {isBn
                    ? 'ভর্তি পরীক্ষা ও ক্যারিয়ারের জন্য পূর্ণ প্রস্তুতি'
                    : 'Ready for Top Universities & Careers'}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {isBn
                    ? '৪–৬ মাসের সুশৃঙ্খল অনুশীলন শেষে বোর্ড পরীক্ষা, বুয়েট-মেডিকেল ভর্তি পরীক্ষা, আইইএলটিএস কিংবা সফটওয়্যার ক্যারিয়ারের জন্য নিজেকে আত্মবিশ্বাসের সাথে প্রস্তুত করুন।'
                    : 'After 4–6 months of guided training, step into board exams, BUET/Medical admissions, IELTS, or tech interviews with verified readiness.'}
                </p>
              </div>
              <div className="lg:col-span-2 order-first lg:order-3 text-left lg:text-center">
                <p className="font-mono text-lg font-bold text-emerald-400">
                  {isBn ? 'ধাপ ৪' : 'STEP 4'}
                </p>
                <p className="text-xs font-medium text-slate-400 tracking-wide mt-0.5">
                  {isBn ? 'বাস্তবায়ন' : 'IMPLEMENTATION'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
