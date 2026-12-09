export type Language = 'en' | 'bn';

export interface BilingualText {
  en: string;
  bn: string;
}

export type CourseCategory = 'all' | 'academic' | 'admission' | 'skill' | 'english';
export type DeliveryMode = 'Online' | 'Campus' | 'Hybrid';

export interface SyllabusModule {
  moduleNumber: string;
  title: BilingualText;
  topics: BilingualText[];
  classesCount: number;
}

export interface VideoChapter {
  timestamp: string;
  seconds: number;
  title: BilingualText;
  keyPoint: BilingualText;
}

export interface DemoVideo {
  thumbnailUrl: string;
  durationLabel: string;
  durationSeconds: number;
  title: BilingualText;
  chapters: VideoChapter[];
}

export interface Course {
  id: string;
  code: string;
  category: Exclude<CourseCategory, 'all'>;
  title: BilingualText;
  subtitle: BilingualText;
  mode: DeliveryMode;
  duration: BilingualText;
  totalClasses: number;
  targetAudience: BilingualText;
  regularFee: number;
  discountedFee: number;
  nextBatchDate: BilingualText;
  classScheduleSummary: BilingualText;
  instructorId: string;
  resources: BilingualText[];
  modules: SyllabusModule[];
  demoVideo: DemoVideo;
}

export type SeatStatus = 'available' | 'limited' | 'waitlist';

export interface BatchSchedule {
  id: string;
  batchCode: string;
  courseId: string;
  days: BilingualText;
  timeSlot: BilingualText;
  mode: 'Online' | 'Campus';
  campusRoom: BilingualText;
  seatsRemaining: number;
  seatStatus: SeatStatus;
}

export interface Mentor {
  id: string;
  name: BilingualText;
  designation: BilingualText;
  subjectArea: BilingualText;
  credentials: BilingualText;
  experienceYears: number;
  photoUrl: string;
  bio: BilingualText;
}

export interface StudentResult {
  id: string;
  studentName: BilingualText;
  achievement: BilingualText;
  institutionOrScore: BilingualText;
  courseTaken: BilingualText;
  batchYear: string;
  quote: BilingualText;
}

export type NoticeCategory = 'Admission' | 'Exam' | 'Routine' | 'Result';

export interface NoticeItem {
  id: string;
  referenceNo: string;
  date: BilingualText;
  category: NoticeCategory;
  title: BilingualText;
  summary: BilingualText;
  details: BilingualText[];
  isImportant?: boolean;
}

export interface AdmissionSubmission {
  applicationId: string;
  submittedAt: string;
  studentName: string;
  mobile: string;
  guardianMobile: string;
  courseId: string;
  mode: 'Online' | 'Campus';
  batchTime: string;
  notes: string;
}
