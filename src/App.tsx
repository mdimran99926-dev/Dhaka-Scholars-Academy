import { useEffect, useState } from 'react';
import { AdmissionSection } from './components/AdmissionSection';
import { BatchRoutineSection } from './components/BatchRoutineSection';
import { CourseCatalog } from './components/CourseCatalog';
import { FacultySection, ResultsSection } from './components/FacultyResultsSection';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { InstitutionalFooter } from './components/InstitutionalFooter';
import { LearningMethodSection } from './components/LearningMethodSection';
import { NoticeBoardSection } from './components/NoticeBoardSection';
import { SyllabusModal } from './components/SyllabusModal';
import { VideoPreviewModal } from './components/VideoPreviewModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { BATCH_SCHEDULES } from './data/academyData';
import { BatchSchedule, Course, Language } from './types/academy';

export default function App() {
  // Default to Bangla ('bn') per user preference
  const [lang, setLang] = useState<Language>('bn');
  const [syllabusCourse, setSyllabusCourse] = useState<Course | null>(null);
  const [videoCourse, setVideoCourse] = useState<Course | null>(null);
  const [preselectedCourseId, setPreselectedCourseId] = useState<string>('');
  const [preselectedMode, setPreselectedMode] = useState<'Online' | 'Campus'>('Campus');
  const [preselectedBatchTime, setPreselectedBatchTime] = useState<string>('');

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  }, [lang]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnrollCourse = (course: Course) => {
    setSyllabusCourse(null);
    setVideoCourse(null);
    setPreselectedCourseId(course.id);

    const matchingBatch = BATCH_SCHEDULES.find((b) => b.courseId === course.id);
    if (matchingBatch) {
      setPreselectedMode(matchingBatch.mode);
      setPreselectedBatchTime(
        `${matchingBatch.batchCode} (${matchingBatch.days.en} · ${matchingBatch.timeSlot.en})`
      );
    } else {
      setPreselectedMode(course.mode === 'Online' ? 'Online' : 'Campus');
      setPreselectedBatchTime('Weekend Counseling / Flexible Cohort');
    }

    scrollToSection('admission');
  };

  const handleSelectBatch = (batch: BatchSchedule, course: Course) => {
    setPreselectedCourseId(course.id);
    setPreselectedMode(batch.mode);
    setPreselectedBatchTime(`${batch.batchCode} (${batch.days.en} · ${batch.timeSlot.en})`);
    scrollToSection('admission');
  };

  const handleOpenDemoVideo = (course: Course) => {
    setSyllabusCourse(null);
    setVideoCourse(course);
  };

  const handleOpenSyllabusFromVideo = (course: Course) => {
    setVideoCourse(null);
    setSyllabusCourse(course);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#04091A] text-slate-100 overflow-x-hidden">
      <HeaderNav
        lang={lang}
        onToggleLang={setLang}
        onNavigateToAdmission={() => scrollToSection('admission')}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          onExplorePrograms={() => scrollToSection('programs')}
          onApplyAdmission={() => scrollToSection('admission')}
        />

        <LearningMethodSection lang={lang} />

        <FacultySection lang={lang} />

        <CourseCatalog
          lang={lang}
          onViewSyllabus={(course) => setSyllabusCourse(course)}
          onWatchDemo={handleOpenDemoVideo}
          onEnrollCourse={handleEnrollCourse}
        />

        <BatchRoutineSection lang={lang} onSelectBatch={handleSelectBatch} />

        <ResultsSection lang={lang} />

        <NoticeBoardSection lang={lang} />

        <AdmissionSection
          lang={lang}
          preselectedCourseId={preselectedCourseId}
          preselectedMode={preselectedMode}
          preselectedBatchTime={preselectedBatchTime}
        />
      </main>

      <InstitutionalFooter lang={lang} onSelectCourse={(course) => setSyllabusCourse(course)} />

      <SyllabusModal
        course={syllabusCourse}
        lang={lang}
        onClose={() => setSyllabusCourse(null)}
        onWatchDemo={handleOpenDemoVideo}
        onEnroll={handleEnrollCourse}
      />

      <VideoPreviewModal
        course={videoCourse}
        lang={lang}
        onClose={() => setVideoCourse(null)}
        onViewSyllabus={handleOpenSyllabusFromVideo}
        onEnroll={handleEnrollCourse}
      />

      <WhatsAppFloatingButton lang={lang} />
    </div>
  );
}
