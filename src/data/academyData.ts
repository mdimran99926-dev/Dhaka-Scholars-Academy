import {
  BatchSchedule,
  Course,
  CourseCategory,
  Language,
  Mentor,
  NoticeCategory,
  NoticeItem,
  StudentResult,
} from '../types/academy';

export const HERO_CAMPUS_IMAGE = '/src/assets/images/hero_academy_campus_1796808012516.jpg';

export const CATEGORY_LABELS: Record<CourseCategory, { en: string; bn: string }> = {
  all: { en: 'All Programs', bn: 'সকল প্রোগ্রাম' },
  academic: { en: 'Academic / HSC', bn: 'একাডেমিক / এইচএসসি' },
  admission: { en: 'University Admission', bn: 'বিশ্ববিদ্যালয় ভর্তি' },
  skill: { en: 'Skill & IT', bn: 'স্কিল ও আইটি' },
  english: { en: 'Spoken English & IELTS', bn: 'স্পোকেন ইংলিশ ও আইইএলটিএস' },
};

export const NOTICE_CATEGORY_LABELS: Record<NoticeCategory, { en: string; bn: string }> = {
  Admission: { en: 'Admission', bn: 'ভর্তি' },
  Exam: { en: 'Exam', bn: 'পরীক্ষা' },
  Routine: { en: 'Routine', bn: 'রুটিন' },
  Result: { en: 'Result', bn: 'ফলাফল' },
};

export const MENTORS: Mentor[] = [
  {
    id: 'mentor-tariqur',
    name: { en: 'Prof. Dr. Tariqur Rahman', bn: 'অধ্যাপক ড. তারিকুর রহমান' },
    designation: { en: 'Head of Physics & Engineering Prep', bn: 'বিভাগীয় প্রধান, পদার্থবিজ্ঞান ও প্রকৌশল ভর্তি' },
    subjectArea: { en: 'Physics & Applied Mechanics', bn: 'পদার্থবিজ্ঞান ও ফলিত বলবিদ্যা' },
    credentials: { en: 'PhD in Physics (BUET), BSc & MSc (DU)', bn: 'পিএইচডি (বুয়েট), বিএসসি ও এমএসসি (ঢাবি)' },
    experienceYears: 17,
    photoUrl: '/src/assets/images/mentor_dr_rahman_1796808012572.jpg',
    bio: {
      en: 'Mentored over 4,200 HSC and BUET engineering candidates with concept-first problem solving and structured weekly board assessments.',
      bn: 'ধারণাভিত্তিক সমস্যা সমাধান ও সাপ্তাহিক বোর্ড-মান পরীক্ষার মাধ্যমে ৪,২০০+ এইচএসসি ও বুয়েট ভর্তি পরীক্ষার্থীকে দিকনির্দেশনা দিয়েছেন।',
    },
  },
  {
    id: 'mentor-farhana',
    name: { en: 'Farhana Ahmed', bn: 'ফারহানা আহমেদ' },
    designation: { en: 'Senior IELTS & English Faculty', bn: 'সিনিয়র আইইএলটিএস ও ইংরেজি প্রশিক্ষক' },
    subjectArea: { en: 'IELTS Academic & Spoken Fluency', bn: 'আইইএলটিএস একাডেমিক ও স্পোকেন ইংলিশ' },
    credentials: { en: 'MA in ELT (University of Dhaka), IELTS Band 8.5', bn: 'এমএ ইন ইএলটি (ঢাকা বিশ্ববিদ্যালয়), আইইএলটিএস ব্যান্ড ৮.৫' },
    experienceYears: 12,
    photoUrl: '/src/assets/images/mentor_farhana_ahmed_1796808013555.jpg',
    bio: {
      en: 'Specializes in academic writing coherence, phonetic fluency, and diagnostic speaking mock evaluations for higher-study applicants.',
      bn: 'উচ্চশিক্ষা প্রার্থীদের একাডেমিক রাইটিং, উচ্চারণ দক্ষতা ও বাস্তবধর্মী স্পিকিং মক টেস্ট মূল্যায়নে বিশেষজ্ঞ।',
    },
  },
  {
    id: 'mentor-tanvir',
    name: { en: 'Tanvir Hasan', bn: 'তানভীর হাসান' },
    designation: { en: 'Lead Software & Data Instructor', bn: 'লিড সফটওয়্যার ও ডেটা ইন্সট্রাক্টর' },
    subjectArea: { en: 'Full-Stack Web, Python & SQL Analytics', bn: 'ফুল-স্ট্যাক ওয়েব, পাইথন ও এসকিউএল অ্যানালিটিক্স' },
    credentials: { en: 'MSc in CSE (NSU), Ex-Staff Engineer', bn: 'এমএসসি ইন সিএসই (এনএসইউ), প্রাক্তন স্টাফ ইঞ্জিনিয়ার' },
    experienceYears: 9,
    photoUrl: '/src/assets/images/mentor_tanvir_hasan_1796808013249.jpg',
    bio: {
      en: 'Guides university graduates and early-career engineers through production-grade web architecture, SQL modeling, and portfolio code reviews.',
      bn: 'বিশ্ববিদ্যালয় স্নাতক ও নবীন প্রকৌশলীদের প্রোডাকশন-মানের ওয়েব আর্কিটেকচার, এসকিউএল ও প্রজেক্ট কোড রিভিউতে প্রশিক্ষণ দেন।',
    },
  },
  {
    id: 'mentor-sarah',
    name: { en: 'Dr. Sarah Rahman', bn: 'ডা. সারাহ রহমান' },
    designation: { en: 'Medical Admission & Chemistry Lead', bn: 'মেডিকেল ভর্তি ও রসায়ন প্রধান' },
    subjectArea: { en: 'Organic Chemistry & Medical Biology', bn: 'জৈব রসায়ন ও মেডিকেল জীববিজ্ঞান' },
    credentials: { en: 'MBBS (Dhaka Medical College), BCS (Health)', bn: 'এমবিবিএস (ঢাকা মেডিকেল কলেজ), বিসিএস (স্বাস্থ্য)' },
    experienceYears: 11,
    photoUrl: '/src/assets/images/mentor_nusrat_jahan_1796808014289.jpg',
    bio: {
      en: 'Known for high-retention textbook mapping, rapid MCQ elimination frameworks, and daily OMR evaluation drills for DMC aspirants.',
      bn: 'মূল পাঠ্যবই বিশ্লেষণ, দ্রুত এমসিকিউ সমাধান কৌশল এবং দৈনিক ওএমআর অনুশীলনের জন্য মেডিকেল ভর্তি পরীক্ষার্থীদের কাছে পরিচিত।',
    },
  },
];

export const COURSES: Course[] = [
  {
    id: 'hsc-physics-math',
    code: 'DSA-HSC-201',
    category: 'academic',
    title: {
      en: 'HSC Physics & Higher Math Mastery',
      bn: 'এইচএসসি পদার্থবিজ্ঞান ও উচ্চতর গণিত মাস্টারি',
    },
    subtitle: {
      en: 'Complete Class 11–12 board curriculum with CQ/MCQ mastery and foundational engineering concepts.',
      bn: 'একাদশ-দ্বাদশ শ্রেণির সম্পূর্ণ বোর্ড সিলেবাস, সৃজনশীল ও বহুনির্বাচনি অনুশীলন এবং মৌলিক প্রকৌশল ধারণা।',
    },
    mode: 'Hybrid',
    duration: { en: '24 Weeks', bn: '২৪ সপ্তাহ' },
    totalClasses: 72,
    targetAudience: { en: 'HSC 2027 & 2028 Science Students', bn: 'এইচএসসি ২০২৭ ও ২০২৮ বিজ্ঞান বিভাগ' },
    regularFee: 12000,
    discountedFee: 9500,
    nextBatchDate: { en: 'Jan 12, 2027', bn: '১২ জানুয়ারি, ২০২৭' },
    classScheduleSummary: { en: 'Sun, Tue, Thu · 4:00 PM – 5:45 PM', bn: 'রবি, মঙ্গল, বৃহস্পতি · বিকাল ৪:০০ – ৫:৪৫' },
    instructorId: 'mentor-tariqur',
    resources: [
      { en: '72 Live Interactive Classes + HD Archive Recordings', bn: '৭২টি লাইভ ক্লাস ও এইচডি রেকর্ডিং আর্কাইভ' },
      { en: '12 Printed & PDF Chapter Lecture Compendiums', bn: '১২টি প্রিন্টেড ও পিডিএফ অধ্যায়ভিত্তিক লেকচার শিট' },
      { en: '24 Weekly Board-Standard CQ & OMR Model Tests', bn: '২৪টি সাপ্তাহিক বোর্ড-মানের সৃজনশীল ও ওএমআর পরীক্ষা' },
      { en: 'Dedicated Weekly Doubt-Clearing Clinic', bn: 'সাপ্তাহিক সরাসরি সমস্যা সমাধান সেশন' },
    ],
    modules: [
      {
        moduleNumber: '01',
        title: { en: 'Vector Calculus, Kinematics & Newtonian Mechanics', bn: 'ভেক্টর ক্যালকুলাস, গতিবিদ্যা ও নিউটনিয়ান বলবিদ্যা' },
        classesCount: 18,
        topics: [
          { en: '3D vector resolution, dot/cross mechanics, and relative motion problems', bn: 'ত্রিমাত্রিক ভেক্টর বিভাজন ও আপেক্ষিক গতির গাণিতিক সমস্যা' },
          { en: 'Work-energy theorem, rotational inertia, and torque equilibrium', bn: 'কাজ-শক্তি উপপাদ্য, জড়তার ভ্রামক ও টর্ক সাম্যাবস্থা' },
        ],
      },
      {
        moduleNumber: '02',
        title: { en: 'Differential & Integral Calculus Foundations', bn: 'অন্তরীকরণ ও যোগজীকরণ ফাউন্ডেশন' },
        classesCount: 18,
        topics: [
          { en: 'Limits, continuity, maxima-minima optimization, and tangents', bn: 'লিমিট, অবিচ্ছিন্নতা, গুরুমান-লঘুমান ও স্পর্শক' },
          { en: 'Definite integration, area under curves, and board CQ techniques', bn: 'নির্দিষ্ট যোগজীকরণ, ক্ষেত্রফল নির্ণয় ও বোর্ড সৃজনশীল কৌশল' },
        ],
      },
      {
        moduleNumber: '03',
        title: { en: 'Thermodynamics, Electrostatics & Current Electricity', bn: 'তাপগতিবিদ্যা, স্থির তড়িৎ ও চল তড়িৎ' },
        classesCount: 18,
        topics: [
          { en: 'Laws of thermodynamics, Carnot cycle efficiency, and entropy', bn: 'তাপগতিবিদ্যার সূত্র, কার্নো চক্র ও এনট্রপি' },
          { en: 'Gauss law, capacitors, Kirchhoff circuit analysis', bn: 'গাউসের সূত্র, ধারক ও কার্শফের বর্তনী বিশ্লেষণ' },
        ],
      },
      {
        moduleNumber: '04',
        title: { en: 'Matrices, Conics, Optics & Modern Physics', bn: 'ম্যাট্রিক্স, কণিক, আলোকবিজ্ঞান ও আধুনিক পদার্থবিজ্ঞান' },
        classesCount: 18,
        topics: [
          { en: 'Determinants, parabola/ellipse geometry, and interference of light', bn: 'নির্ণায়ক, পরাবৃত্ত-উপবৃত্ত এবং আলোর ব্যতিচার' },
          { en: 'Photoelectric effect, nuclear decay, and final board mock series', bn: 'ফটোতড়িৎ ক্রিয়া, নিউক্লিয়ার ক্ষয় ও চূড়ান্ত বোর্ড মক টেস্ট' },
        ],
      },
    ],
    demoVideo: {
      thumbnailUrl: '/src/assets/images/video_thumb_hsc_physics_1796808322118.jpg',
      durationLabel: '18:40',
      durationSeconds: 1120,
      title: {
        en: 'Demo Class: Vector Calculus & Projectile Tangents',
        bn: 'ডেমো ক্লাস: ভেক্টর ক্যালকুলাস ও প্রাসের গতিপথ',
      },
      chapters: [
        {
          timestamp: '00:00',
          seconds: 0,
          title: { en: 'Position & Velocity Vector Derivatives', bn: 'অবস্থান ও বেগ ভেক্টরের অন্তরীকরণ' },
          keyPoint: {
            en: 'Deriving instantaneous velocity v(t) = dr/dt and normal acceleration components along curved paths.',
            bn: 'বক্রপথে তাৎক্ষণিক বেগ v(t) = dr/dt এবং অভিলম্ব ত্বরণের গাণিতিক বিশ্লেষণ।',
          },
        },
        {
          timestamp: '06:25',
          seconds: 385,
          title: { en: 'Arc Length & Tangential Acceleration', bn: 'চাপ দৈর্ঘ্য ও স্পর্শকীয় ত্বরণ' },
          keyPoint: {
            en: 'Separating tangential speed change from centripetal curvature for HSC CQ numerical problems.',
            bn: 'এইচএসসি সৃজনশীল গাণিতিক সমস্যার জন্য স্পর্শকীয় ও কেন্দ্রমুখী ত্বরণ পৃথকীকরণ।',
          },
        },
        {
          timestamp: '12:50',
          seconds: 770,
          title: { en: 'Board CQ & MCQ Solving Strategy', bn: 'বোর্ড সৃজনশীল ও এমসিকিউ সমাধান কৌশল' },
          keyPoint: {
            en: 'Step-by-step full-mark answer framing and unit verification under exam time limits.',
            bn: 'নির্ধারিত সময়ের মধ্যে পূর্ণ নম্বর পাওয়ার মতো ধাপে ধাপে উত্তর লেখার কৌশল।',
          },
        },
      ],
    },
  },
  {
    id: 'buet-engineering-prep',
    code: 'DSA-ADM-301',
    category: 'admission',
    title: {
      en: 'BUET & Engineering Admission Intensive',
      bn: 'বুয়েট ও প্রকৌশল বিশ্ববিদ্যালয় ভর্তি ইনটেনসিভ',
    },
    subtitle: {
      en: 'Rigorous written and MCQ problem-solving training engineered for BUET, CKRUET, and IUT admission tests.',
      bn: 'বুয়েট, চুয়েট-কুয়েট-রুয়েট ও আইইউটি ভর্তি পরীক্ষার জন্য উচ্চতর লিখিত ও এমসিকিউ প্রস্তুতি।',
    },
    mode: 'Hybrid',
    duration: { en: '16 Weeks', bn: '১৬ সপ্তাহ' },
    totalClasses: 64,
    targetAudience: { en: 'HSC Passed / Engineering Aspirants', bn: 'এইচএসসি উত্তীর্ণ / প্রকৌশল ভর্তিচ্ছু' },
    regularFee: 16500,
    discountedFee: 13500,
    nextBatchDate: { en: 'Jan 18, 2027', bn: '১৮ জানুয়ারি, ২০২৭' },
    classScheduleSummary: { en: 'Sat, Mon, Wed, Fri · 9:00 AM – 11:30 AM', bn: 'শনি, সোম, বুধ, শুক্র · সকাল ৯:০০ – ১১:৩০' },
    instructorId: 'mentor-tariqur',
    resources: [
      { en: '64 Intensive Written + Analytical Problem Workshops', bn: '৬৪টি নিবিড় লিখিত ও বিশ্লেষণধর্মী সমস্যা সমাধান ক্লাস' },
      { en: '20 Years BUET/CKRUET Question Bank Solved Volumes', bn: 'বিগত ২০ বছরের বুয়েট ও প্রকৌশল প্রশ্নব্যাংক সমাধান বই' },
      { en: '16 Full-Length Written & Preliminary Mock Exams', bn: '১৬টি পূর্ণাঙ্গ লিখিত ও প্রিলিমিনারি মডেল টেস্ট' },
      { en: '1-on-1 Answer Script Evaluation by Engineering Alumni', bn: 'প্রকৌশল প্রাক্তনদের দ্বারা উত্তরপত্র মূল্যায়ন ও ফিডব্যাক' },
    ],
    modules: [
      {
        moduleNumber: '01',
        title: { en: 'Engineering Mechanics, Gravitation & Fluid Dynamics', bn: 'প্রকৌশল বলবিদ্যা, মহাকর্ষ ও প্রবাহী গতিবিদ্যা' },
        classesCount: 16,
        topics: [
          { en: 'Multi-body constraint systems, center of mass, and collision impulses', bn: 'মাল্টি-বডি কনস্ট্রেইন্ট সিস্টেম, ভরকেন্দ্র ও সংঘর্ষ' },
          { en: 'Bernoulli theorem, orbital mechanics, and rigid body oscillations', bn: 'বার্নোলির উপপাদ্য, কক্ষপথ বলবিদ্যা ও দৃঢ় বস্তুর দোলন' },
        ],
      },
      {
        moduleNumber: '02',
        title: { en: 'Advanced Calculus, Vectors & Complex Geometry', bn: 'উচ্চতর ক্যালকুলাস, ভেক্টর ও জটিল জ্যামিতি' },
        classesCount: 16,
        topics: [
          { en: 'Improper integrals, differential equations, and Argand plane loci', bn: 'ডিফারেনশিয়াল সমীকরণ ও আর্গন্ড তলে সঞ্চারপথ' },
          { en: '3D straight lines, conics tangency conditions, and permutation combinatorics', bn: 'ত্রিমাত্রিক সরলরেখা, কণিকের স্পর্শক ও বিন্যাস-সমাবেশ' },
        ],
      },
      {
        moduleNumber: '03',
        title: { en: 'Electromagnetism, AC Circuits & Semiconductor Physics', bn: 'তড়িৎচুম্বকত্ব, এসি বর্তনী ও সেমিকন্ডাক্টর' },
        classesCount: 16,
        topics: [
          { en: 'Biot-Savart law, Faraday induction, RLC resonance circuits', bn: 'বায়োট-স্যাভার্ট সূত্র, ফ্যারাডের আবেশ ও আরএলসি বর্তনী' },
          { en: 'Transistor biasing, logic gates, and physical optics derivations', bn: 'ট্রানজিস্টর বায়াসিং, লজিক গেট ও ভৌত আলোকবিজ্ঞান' },
        ],
      },
      {
        moduleNumber: '04',
        title: { en: 'Quantitative Physical Chemistry & Engineering Stoichiometry', bn: 'ভৌত রসায়ন ও প্রকৌশল স্টয়কিওমেট্রি' },
        classesCount: 16,
        topics: [
          { en: 'Chemical equilibrium, Nernst electrochemistry, and reaction kinetics', bn: 'রাসায়নিক সাম্যাবস্থা, নার্নস্ট তড়িৎ-রসায়ন ও বিক্রিয়া গতিবিদ্যা' },
          { en: 'Organic synthesis pathways & timed 3-hour written simulation exams', bn: 'জৈব সংশ্লেষণ ও ৩ ঘণ্টার চূড়ান্ত লিখিত সিমুলেশন পরীক্ষা' },
        ],
      },
    ],
    demoVideo: {
      thumbnailUrl: '/src/assets/images/video_thumb_buet_engineering_1796808321528.jpg',
      durationLabel: '22:15',
      durationSeconds: 1335,
      title: {
        en: 'Demo Class: Truss Force Equilibrium & Vector Line Integrals',
        bn: 'ডেমো ক্লাস: ট্রাস বলের সাম্যাবস্থা ও ভেক্টর ইন্টিগ্রাল',
      },
      chapters: [
        {
          timestamp: '00:00',
          seconds: 0,
          title: { en: 'Joint Equilibrium & Reaction Forces', bn: 'জয়েন্ট সাম্যাবস্থা ও প্রতিক্রিয়া বল' },
          keyPoint: {
            en: 'Resolving multi-member truss tension and compression forces using method of joints.',
            bn: 'মেথড অব জয়েন্টস ব্যবহার করে ট্রাসের টান ও সংকোচন বল নির্ণয়।',
          },
        },
        {
          timestamp: '08:10',
          seconds: 490,
          title: { en: 'Line Integrals & Stokes Theorem Intuition', bn: 'লাইন ইন্টিগ্রাল ও স্টোকস উপপাদ্যের ধারণা' },
          keyPoint: {
            en: 'Evaluating conservative force work integrals for BUET written admission questions.',
            bn: 'বুয়েট লিখিত পরীক্ষার জন্য সংরক্ষণশীল বলের কাজের ইন্টিগ্রাল সমাধান।',
          },
        },
        {
          timestamp: '15:40',
          seconds: 940,
          title: { en: '2025 BUET Written Problem Walkthrough', bn: '২০২৫ বুয়েট লিখিত প্রশ্ন সমাধান' },
          keyPoint: {
            en: 'Timed 4-minute analytical breakdown of a multi-concept mechanics problem.',
            bn: '৪ মিনিটের মধ্যে মাল্টি-কনসেপ্ট বলবিদ্যা সমস্যার বিশ্লেষণাত্মক সমাধান।',
          },
        },
      ],
    },
  },
  {
    id: 'medical-dmc-core',
    code: 'DSA-ADM-304',
    category: 'admission',
    title: {
      en: 'Medical & DMC Admission Biology-Chemistry Core',
      bn: 'মেডিকেল ও ডিএমসি ভর্তি জীববিজ্ঞান-রসায়ন কোর',
    },
    subtitle: {
      en: 'Line-by-line NCTB Biology & Chemistry mastery with daily OMR speed drills and GK/English prep.',
      bn: 'এনসিটিবি জীববিজ্ঞান ও রসায়নের লাইন-বাই-লাইন বিশ্লেষণসহ দৈনিক ওএমআর ও সাধারণ জ্ঞান-ইংরেজি প্রস্তুতি।',
    },
    mode: 'Campus',
    duration: { en: '16 Weeks', bn: '১৬ সপ্তাহ' },
    totalClasses: 60,
    targetAudience: { en: 'Medical & Dental Admission Candidates', bn: 'মেডিকেল ও ডেন্টাল ভর্তি পরীক্ষার্থী' },
    regularFee: 15000,
    discountedFee: 12200,
    nextBatchDate: { en: 'Jan 20, 2027', bn: '২০ জানুয়ারি, ২০২৭' },
    classScheduleSummary: { en: 'Sat, Mon, Wed · 2:30 PM – 4:45 PM', bn: 'শনি, সোম, বুধ · বিকাল ২:৩০ – ৪:৪৫' },
    instructorId: 'mentor-sarah',
    resources: [
      { en: '60 Campus Lecture Sessions with Printed High-Yield Booklets', bn: '৬০টি ক্যাম্পাস ক্লাস ও প্রিন্টেড হাই-ইল্ড বুকলেট' },
      { en: '45 Daily 100-Mark OMR Speed & Negative-Marking Drills', bn: '৪৫টি দৈনিক ১০০ নম্বরের ওএমআর স্পিড টেস্ট' },
      { en: 'Marked NCTB Reference Companion for Botany & Zoology', bn: 'উদ্ভিদবিজ্ঞান ও প্রাণিবিজ্ঞানের দাগানো মূল বইয়ের কম্প্যানিয়ন' },
      { en: 'Weekly GK & Medical English Rapid Review Sessions', bn: 'সাপ্তাহিক সাধারণ জ্ঞান ও মেডিকেল ইংরেজি রিভিউ ক্লাস' },
    ],
    modules: [
      {
        moduleNumber: '01',
        title: { en: 'Human Physiology, Genetics & Zoology Core', bn: 'মানব শারীরতত্ত্ব, জিনতত্ত্ব ও প্রাণিবিজ্ঞান' },
        classesCount: 16,
        topics: [
          { en: 'Cardiovascular, nervous, endocrine, and renal physiology tables', bn: 'রক্তসংবহন, স্নায়ুতন্ত্র, অন্তঃক্ষরা ও রেচন শারীরতত্ত্ব' },
          { en: 'Animal taxonomy classifications and genetic disorder pedigrees', bn: 'প্রাণীর শ্রেণিবিন্যাস ও জিনগত রোগের বিশ্লেষণ' },
        ],
      },
      {
        moduleNumber: '02',
        title: { en: 'Botany, Plant Physiology & Biotechnology', bn: 'উদ্ভিদবিজ্ঞান, উদ্ভিদ শারীরতত্ত্ব ও জৈবপ্রযুক্তি' },
        classesCount: 14,
        topics: [
          { en: 'Cell division, photosynthesis cycles, and tissue culture protocols', bn: 'কোষ বিভাজন, সালোকসংশ্লেষণ চক্র ও টিস্যু কালচার' },
          { en: 'Microbiology, viral/bacterial diseases, and ecological cycles', bn: 'অণুজীববিজ্ঞান, রোগতত্ত্ব ও বাস্তুসংস্থান' },
        ],
      },
      {
        moduleNumber: '03',
        title: { en: 'Organic, Inorganic & Quantitative Medical Chemistry', bn: 'জৈব, অজৈব ও পরিমাণগত মেডিকেল রসায়ন' },
        classesCount: 16,
        topics: [
          { en: 'Named organic reactions, isomerism, and functional group tests', bn: 'জৈব বিক্রিয়ার নাম, সমানুতা ও কার্যকরী মূলক শনাক্তকরণ' },
          { en: 'Periodic trends, hybridization, pH calculations, and volumetric analysis', bn: 'পর্যায়বৃত্ত ধর্ম, সংকরণ, পিএইচ ও টাইট্রেশন' },
        ],
      },
      {
        moduleNumber: '04',
        title: { en: 'Medical Physics, English & Liberation War GK', bn: 'মেডিকেল পদার্থবিজ্ঞান, ইংরেজি ও সাধারণ জ্ঞান' },
        classesCount: 14,
        topics: [
          { en: 'High-frequency physics formulas and unit conversion traps', bn: 'পদার্থবিজ্ঞানের গুরুত্বপূর্ণ সূত্র ও একক রূপান্তর' },
          { en: 'Medical English grammar, idioms, and Bangladesh Affairs marathon', bn: 'মেডিকেল ইংরেজি গ্রামার ও বাংলাদেশ বিষয়াবলি মক টেস্ট' },
        ],
      },
    ],
    demoVideo: {
      thumbnailUrl: '/src/assets/images/video_thumb_medical_biology_1796808324524.jpg',
      durationLabel: '19:30',
      durationSeconds: 1170,
      title: {
        en: 'Demo Class: Cardiac Cycle, Action Potential & ATP Pathways',
        bn: 'ডেমো ক্লাস: কার্ডিয়াক চক্র, অ্যাকশন পটেনশিয়াল ও এটিপি পথ',
      },
      chapters: [
        {
          timestamp: '00:00',
          seconds: 0,
          title: { en: 'Annotated Heart Anatomy & Valve Timing', bn: 'হৃৎপিণ্ডের গঠন ও কপাটিকার সময়কাল' },
          keyPoint: {
            en: 'High-yield NCTB line mapping for systole-diastole pressure transitions and heart sounds.',
            bn: 'এনসিটিবি মূল বই অনুযায়ী সিস্টোল-ডায়াস্টোল চাপ পরিবর্তন ও হার্ট সাউন্ড বিশ্লেষণ।',
          },
        },
        {
          timestamp: '07:15',
          seconds: 435,
          title: { en: 'Glycolysis & Krebs Cycle ATP Accounting', bn: 'গ্লাইকোলাইসিস ও ক্রেবস চক্রের এটিপি হিসাব' },
          keyPoint: {
            en: 'Memorization-free enzyme sequence chart avoiding common MCQ negative-marking traps.',
            bn: 'এমসিকিউ নেগেটিভ মার্কিং এড়াতে এনজাইম ও এটিপি হিসাবের নির্ভুল ছক।',
          },
        },
        {
          timestamp: '14:00',
          seconds: 840,
          title: { en: '10-Question Live OMR Speed Drill', bn: '১০টি প্রশ্নের লাইভ ওএমআর স্পিড অনুশীলন' },
          keyPoint: {
            en: 'Solving 10 past DMC admission questions in 4 minutes using option elimination.',
            bn: 'অপশন এলিমিনেশন পদ্ধতিতে ৪ মিনিটে বিগত ডিএমসি প্রশ্নের দ্রুত সমাধান।',
          },
        },
      ],
    },
  },
  {
    id: 'fullstack-web-python',
    code: 'DSA-TECH-401',
    category: 'skill',
    title: {
      en: 'Full-Stack Web & Python Engineering',
      bn: 'ফুল-স্ট্যাক ওয়েব ও পাইথন ইঞ্জিনিয়ারিং',
    },
    subtitle: {
      en: 'Industry-aligned TypeScript, React, Node.js, PostgreSQL, and Python API engineering with real deployments.',
      bn: 'টাইপস্ক্রিপ্ট, রিঅ্যাক্ট, নোড.জেএস, পোস্টগ্রেস ও পাইথন এপিআই ডেভেলপমেন্ট এবং প্রোডাকশন ডিপ্লয়মেন্ট।',
    },
    mode: 'Online',
    duration: { en: '20 Weeks', bn: '২০ সপ্তাহ' },
    totalClasses: 60,
    targetAudience: { en: 'CSE Students & Career Switchers', bn: 'সিএসই শিক্ষার্থী ও ক্যারিয়ার পরিবর্তনকারী' },
    regularFee: 18000,
    discountedFee: 14000,
    nextBatchDate: { en: 'Jan 25, 2027', bn: '২৫ জানুয়ারি, ২০২৭' },
    classScheduleSummary: { en: 'Sun, Tue, Thu · 8:30 PM – 10:30 PM', bn: 'রবি, মঙ্গল, বৃহস্পতি · রাত ৮:৩০ – ১০:৩০' },
    instructorId: 'mentor-tanvir',
    resources: [
      { en: '60 Live Coding Sessions with GitHub PR Code Reviews', bn: '৬০টি লাইভ কোডিং সেশন ও গিটহাব কোড রিভিউ' },
      { en: '3 Production Capstone Applications Deployed to Cloud', bn: 'ক্লাউডে ডিপ্লয়কৃত ৩টি পূর্ণাঙ্গ ক্যাপস্টোন প্রজেক্ট' },
      { en: 'Technical Interview & System Design Prep Workshop', bn: 'টেকনিক্যাল ইন্টারভিউ ও সিস্টেম ডিজাইন ওয়ার্কশপ' },
      { en: 'Verified Academy Certificate & Portfolio Assessment', bn: 'যাচাইকৃত একাডেমি সনদ ও পোর্টফোলিও মূল্যায়ন' },
    ],
    modules: [
      {
        moduleNumber: '01',
        title: { en: 'Modern TypeScript, Responsive UI & React Architecture', bn: 'আধুনিক টাইপস্ক্রিপ্ট, রেসপন্সিভ ইউআই ও রিঅ্যাক্ট' },
        classesCount: 16,
        topics: [
          { en: 'Semantic HTML, Tailwind layout systems, and strict TypeScript patterns', bn: 'সেমান্টিক এইচটিএমএল, টেইলউইন্ড ও স্ট্রিক্ট টাইপস্ক্রিপ্ট' },
          { en: 'React hooks, state architecture, accessibility, and performance profiling', bn: 'রিঅ্যাক্ট হুকস, স্টেট ম্যানেজমেন্ট ও পারফরম্যান্স অপ্টিমাইজেশন' },
        ],
      },
      {
        moduleNumber: '02',
        title: { en: 'Backend APIs with Node.js, Express & Python FastAPI', bn: 'নোড.জেএস, এক্সপ্রেস ও পাইথন ফাস্টএপিআই ব্যাকএন্ড' },
        classesCount: 16,
        topics: [
          { en: 'REST API design, JWT authentication, RBAC, and input validation', bn: 'রেস্ট এপিআই ডিজাইন, জেডব্লিউটি অথেনটিকেশন ও ভ্যালিডেশন' },
          { en: 'Asynchronous workers, rate limiting, and structured error handling', bn: 'অ্যাসিঙ্ক্রোনাস ওয়ার্কার, রেট লিমিটিং ও এরর হ্যান্ডলিং' },
        ],
      },
      {
        moduleNumber: '03',
        title: { en: 'Relational Databases, SQL Optimization & Caching', bn: 'রিলেশনাল ডেটাবেস, এসকিউএল ও ক্যাশিং' },
        classesCount: 14,
        topics: [
          { en: 'PostgreSQL schema normalization, indexing, joins, and migrations', bn: 'পোস্টগ্রেস স্কিমা ডিজাইন, ইনডেক্সিং ও মাইগ্রেশন' },
          { en: 'Query profiling, Redis caching patterns, and transactional integrity', bn: 'কোয়েরি প্রোফাইলিং, রেডিস ক্যাশিং ও ডেটা ইন্টিগ্রিটি' },
        ],
      },
      {
        moduleNumber: '04',
        title: { en: 'Testing, Docker Deployment & Capstone Review', bn: 'টেস্টিং, ডকার ডিপ্লয়মেন্ট ও ক্যাপস্টোন রিভিউ' },
        classesCount: 14,
        topics: [
          { en: 'Automated integration testing, CI/CD pipelines, and Docker containers', bn: 'অটোমেটেড টেস্টিং, সিআই/সিডি পাইপলাইন ও ডকার' },
          { en: 'Live capstone defense and mock technical engineering interviews', bn: 'লাইভ ক্যাপস্টোন প্রেজেন্টেশন ও মক টেকনিক্যাল ইন্টারভিউ' },
        ],
      },
    ],
    demoVideo: {
      thumbnailUrl: '/src/assets/images/video_thumb_fullstack_code_1796808324564.jpg',
      durationLabel: '24:10',
      durationSeconds: 1450,
      title: {
        en: 'Demo Class: Clean Full-Stack Architecture & PostgreSQL APIs',
        bn: 'ডেমো ক্লাস: ক্লিন ফুল-স্ট্যাক আর্কিটেকচার ও পোস্টগ্রেস এপিআই',
      },
      chapters: [
        {
          timestamp: '00:00',
          seconds: 0,
          title: { en: 'React UI to Express API Boundary Design', bn: 'রিঅ্যাক্ট ইউআই থেকে এক্সপ্রেস এপিআই ডিজাইন' },
          keyPoint: {
            en: 'Structuring typed API contracts, validation schemas, and clean separation of concerns.',
            bn: 'টাইপড এপিআই কন্ট্র্যাক্ট, ইনপুট ভ্যালিডেশন ও মডুলার কোড গঠন।',
          },
        },
        {
          timestamp: '09:20',
          seconds: 560,
          title: { en: 'PostgreSQL Indexing & Query Safety', bn: 'পোস্টগ্রেস ইনডেক্সিং ও নিরাপদ কোয়েরি' },
          keyPoint: {
            en: 'Preventing N+1 bottlenecks and SQL injection with parameterized relational queries.',
            bn: 'প্যারামিটারাইজড কোয়েরি ও ইনডেক্সিংয়ের মাধ্যমে দ্রুত ও নিরাপদ ডেটাবেস অপারেশন।',
          },
        },
        {
          timestamp: '17:30',
          seconds: 1050,
          title: { en: 'Live Pull-Request Review & Deployment', bn: 'লাইভ কোড রিভিউ ও ক্লাউড ডিপ্লয়মেন্ট' },
          keyPoint: {
            en: 'How weekly mentor PR feedback transforms student repos into production portfolios.',
            bn: 'সাপ্তাহিক মেন্টর কোড রিভিউ যেভাবে পোর্টফোলিওকে প্রোডাকশন-মানে উন্নীত করে।',
          },
        },
      ],
    },
  },
  {
    id: 'data-analytics-sql',
    code: 'DSA-TECH-408',
    category: 'skill',
    title: {
      en: 'Data Analytics, SQL & Power BI Career Track',
      bn: 'ডেটা অ্যানালিটিক্স, এসকিউএল ও পাওয়ার বিআই ট্র্যাক',
    },
    subtitle: {
      en: 'Turn raw business datasets into executive dashboards using Excel, PostgreSQL, Python Pandas, and Power BI.',
      bn: 'এক্সেল, পোস্টগ্রেস এসকিউএল, পাইথন পান্ডাস ও পাওয়ার বিআই দিয়ে বাস্তব বিজনেস ডেটা বিশ্লেষণ।',
    },
    mode: 'Online',
    duration: { en: '14 Weeks', bn: '১৪ সপ্তাহ' },
    totalClasses: 42,
    targetAudience: { en: 'Business, Economics & Engineering Graduates', bn: 'বিজনেস, অর্থনীতি ও প্রকৌশল স্নাতক' },
    regularFee: 14000,
    discountedFee: 10800,
    nextBatchDate: { en: 'Feb 01, 2027', bn: '১ ফেব্রুয়ারি, ২০২৭' },
    classScheduleSummary: { en: 'Sat, Mon, Wed · 8:00 PM – 9:45 PM', bn: 'শনি, সোম, বুধ · রাত ৮:০০ – ৯:৪৫' },
    instructorId: 'mentor-tanvir',
    resources: [
      { en: '42 Instructor-Led Labs with Real Retail & FinTech Datasets', bn: 'বাস্তব রিটেইল ও ফিনটেক ডেটাসেটসহ ৪২টি ল্যাব সেশন' },
      { en: '4 End-to-End Business Intelligence Case Studies', bn: '৪টি সম্পূর্ণ বিজনেস ইন্টেলিজেন্স কেস স্টাডি' },
      { en: 'SQL & Case-Study Interview Preparation Pack', bn: 'এসকিউএল ও কেস-স্টাডি ইন্টারভিউ প্রস্তুতি প্যাক' },
    ],
    modules: [
      {
        moduleNumber: '01',
        title: { en: 'Spreadsheet Modeling & Business KPI Design', bn: 'অ্যাডভান্সড এক্সেল মডেলিং ও বিজনেস কেপিআই' },
        classesCount: 10,
        topics: [
          { en: 'Power Query data cleaning, XLOOKUP, pivot cohorts, and sensitivity models', bn: 'পাওয়ার কোয়েরি ডেটা ক্লিনিং, পিভট কোহর্ট ও ফিন্যান্সিয়াল মডেল' },
        ],
      },
      {
        moduleNumber: '02',
        title: { en: 'Analytical SQL & Window Functions', bn: 'অ্যানালিটিক্যাল এসকিউএল ও উইন্ডো ফাংশন' },
        classesCount: 12,
        topics: [
          { en: 'CTEs, rolling aggregations, retention funnel queries, and indexing', bn: 'সিটিই, রিটেনশন ফানেল কোয়েরি ও ডেটা অ্যাগ্রিগেশন' },
        ],
      },
      {
        moduleNumber: '03',
        title: { en: 'Power BI Data Modeling, DAX & Executive Dashboards', bn: 'পাওয়ার বিআই, ড্যাক্স (DAX) ও এক্সিকিউটিভ ড্যাশবোর্ড' },
        classesCount: 12,
        topics: [
          { en: 'Star schema modeling, time-intelligence DAX, and visual storytelling', bn: 'স্টার স্কিমা মডেলিং, ড্যাক্স ফর্মুলা ও ড্যাশবোর্ড ডিজাইন' },
        ],
      },
      {
        moduleNumber: '04',
        title: { en: 'Python Pandas Exploratory Analysis & Capstone', bn: 'পাইথন পান্ডাস ও চূড়ান্ত ক্যাপস্টোন প্রজেক্ট' },
        classesCount: 8,
        topics: [
          { en: 'Automated data pipelines in Pandas and stakeholder presentation', bn: 'পান্ডাস দিয়ে অটোমেটেড বিশ্লেষণ ও প্রেজেন্টেশন' },
        ],
      },
    ],
    demoVideo: {
      thumbnailUrl: '/src/assets/images/video_thumb_data_analytics_1796808324828.jpg',
      durationLabel: '16:50',
      durationSeconds: 1010,
      title: {
        en: 'Demo Class: Star Schema SQL Modeling & Revenue Cohorts',
        bn: 'ডেমো ক্লাস: স্টার স্কিমা এসকিউএল মডেলিং ও রেভিনিউ কোহর্ট',
      },
      chapters: [
        {
          timestamp: '00:00',
          seconds: 0,
          title: { en: 'Fact & Dimension Tables in E-Commerce Data', bn: 'ই-কমার্স ডেটায় ফ্যাক্ট ও ডাইমেনশন টেবিল' },
          keyPoint: {
            en: 'Connecting Customers, Orders, Products, and Sales tables cleanly for BI dashboards.',
            bn: 'বিআই ড্যাশবোর্ডের জন্য কাস্টমার, অর্ডার ও সেলস টেবিলের রিলেশনাল সংযোগ।',
          },
        },
        {
          timestamp: '06:40',
          seconds: 400,
          title: { en: 'SQL Window Functions for Monthly Retention', bn: 'মাসিক রিটেনশনের জন্য এসকিউএল উইন্ডো ফাংশন' },
          keyPoint: {
            en: 'Calculating rolling 30-day Customer Acquisition Cost and category growth in PostgreSQL.',
            bn: 'পোস্টগ্রেস এসকিউএলে কাস্টমার অ্যাকুইজিশন কস্ট ও ক্যাটাগরি গ্রোথ নির্ণয়।',
          },
        },
        {
          timestamp: '12:15',
          seconds: 735,
          title: { en: 'Executive Power BI Visual Hierarchy', bn: 'পাওয়ার বিআই এক্সিকিউটিভ ড্যাশবোর্ড ডিজাইন' },
          keyPoint: {
            en: 'Building decision-ready KPI panels without visual clutter.',
            bn: 'সহজবোধ্য ও কার্যকর বিজনেস ড্যাশবোর্ড উপস্থাপনা কৌশল।',
          },
        },
      ],
    },
  },
  {
    id: 'ielts-spoken-band75',
    code: 'DSA-ENG-105',
    category: 'english',
    title: {
      en: 'IELTS Academic Band 7.5+ & Spoken Fluency',
      bn: 'আইইএলটিএস একাডেমিক ব্যান্ড ৭.৫+ ও স্পোকেন ফ্লুয়েন্সি',
    },
    subtitle: {
      en: 'Structured four-module IELTS preparation with weekly full-length CBT mocks and individual speaking audits.',
      bn: 'সাপ্তাহিক পূর্ণাঙ্গ সিবিটি মক টেস্ট ও ব্যক্তিগত স্পিকিং মূল্যায়নসহ চারটি মডিউলের সুশৃঙ্খল প্রস্তুতি।',
    },
    mode: 'Hybrid',
    duration: { en: '10 Weeks', bn: '১০ সপ্তাহ' },
    totalClasses: 36,
    targetAudience: { en: 'Study Abroad Applicants & Professionals', bn: 'উচ্চশিক্ষা প্রত্যাশী ও পেশাজীবী' },
    regularFee: 9500,
    discountedFee: 7500,
    nextBatchDate: { en: 'Jan 15, 2027', bn: '১৫ জানুয়ারি, ২০২৭' },
    classScheduleSummary: { en: 'Sun, Tue, Thu · 6:15 PM – 7:45 PM', bn: 'রবি, মঙ্গল, বৃহস্পতি · সন্ধ্যা ৬:১৫ – ৭:৪৫' },
    instructorId: 'mentor-farhana',
    resources: [
      { en: '36 Guided Strategy Classes + Daily Vocabulary Labs', bn: '৩৬টি স্ট্র্যাটেজি ক্লাস ও দৈনিক ভোকাবুলারি ল্যাব' },
      { en: '10 Computer-Delivered Full Mock Tests with Band Scoring', bn: 'ব্যান্ড স্কোরিংসহ ১০টি কম্পিউটার-বেজড পূর্ণাঙ্গ মক টেস্ট' },
      { en: '12 Line-by-Line Writing Task 1 & 2 Script Corrections', bn: 'রাইটিং টাস্ক ১ ও ২-এর ১২টি বিস্তারিত খাতা মূল্যায়ন' },
      { en: '8 One-on-One Recorded Speaking Interviews', bn: '৮টি একক রেকর্ডেড স্পিকিং ইন্টারভিউ ও ফিডব্যাক' },
    ],
    modules: [
      {
        moduleNumber: '01',
        title: { en: 'Reading Precision & Time-Bound Passage Mapping', bn: 'রিডিং অ্যাকুরেসি ও সময়-নিয়ন্ত্রিত প্যাসেজ বিশ্লেষণ' },
        classesCount: 9,
        topics: [
          { en: 'True/False/Not Given logic, matching headings, and skimming speed', bn: 'ট্রু/ফলস/নট গিভেন লজিক ও দ্রুত স্কিমিং কৌশল' },
        ],
      },
      {
        moduleNumber: '02',
        title: { en: 'Academic Writing Task 1 & Argumentative Essays', bn: 'একাডেমিক রাইটিং টাস্ক ১ ও ২' },
        classesCount: 10,
        topics: [
          { en: 'Data trend synthesis, complex sentence structures, and lexical resource', bn: 'চার্ট-গ্রাফ বিশ্লেষণ, জটিল বাক্য গঠন ও একাডেমিক শব্দভান্ডার' },
        ],
      },
      {
        moduleNumber: '03',
        title: { en: 'Listening Concentration & Accent Calibration', bn: 'লিসেনিং মনোযোগ ও অ্যাকসেন্ট অনুশীলন' },
        classesCount: 8,
        topics: [
          { en: 'Distractor recognition, map labeling, and multiple-speaker tracking', bn: 'ডিস্ট্র্যাক্টর শনাক্তকরণ ও ম্যাপ লেবেলিং' },
        ],
      },
      {
        moduleNumber: '04',
        title: { en: 'Spoken Fluency, Pronunciation & Cue-Card Mastery', bn: 'স্পোকেন ফ্লুয়েন্সি, উচ্চারণ ও কিউ-কার্ড কৌশল' },
        classesCount: 9,
        topics: [
          { en: 'Part 2 2-minute structuring and Part 3 abstract discussion drills', bn: 'পার্ট ২ কিউ-কার্ড ও পার্ট ৩ বিশ্লেষণাত্মক আলোচনা' },
        ],
      },
    ],
    demoVideo: {
      thumbnailUrl: '/src/assets/images/video_thumb_ielts_english_1796808322869.jpg',
      durationLabel: '15:20',
      durationSeconds: 920,
      title: {
        en: 'Demo Class: IELTS Writing Task 2 Band 8 Essay Structure',
        bn: 'ডেমো ক্লাস: আইইএলটিএস রাইটিং টাস্ক ২ ব্যান্ড ৮ রচনা কাঠামো',
      },
      chapters: [
        {
          timestamp: '00:00',
          seconds: 0,
          title: { en: 'Prompt Paraphrasing & Clear Thesis Framing', bn: 'প্রশ্ন প্যারাফ্রেজ ও থিসিস স্টেটমেন্ট গঠন' },
          keyPoint: {
            en: 'Writing a crisp 2-sentence introduction that directly satisfies Task Response descriptors.',
            bn: 'টাস্ক রেসপন্স মানদণ্ড অনুযায়ী দুই বাক্যের কার্যকর ভূমিকা লেখার নিয়ম।',
          },
        },
        {
          timestamp: '05:30',
          seconds: 330,
          title: { en: 'Topic Sentences & Cohesive Body Paragraphs', bn: 'টপিক সেন্টেন্স ও যুক্তিসঙ্গত বডি প্যারাগ্রাফ' },
          keyPoint: {
            en: 'Developing balanced arguments with real academic examples instead of memorized templates.',
            bn: 'মুখস্থ টেমপ্লেট এড়িয়ে বাস্তব একাডেমিক উদাহরণসহ সুসংবদ্ধ যুক্তি উপস্থাপন।',
          },
        },
        {
          timestamp: '10:45',
          seconds: 645,
          title: { en: 'Live Band 6.5 vs Band 8.0 Script Comparison', bn: 'ব্যান্ড ৬.৫ বনাম ব্যান্ড ৮.০ উত্তরপত্র তুলনা' },
          keyPoint: {
            en: 'Identifying lexical precision upgrades that raise Writing scores past Band 7.5.',
            bn: 'ব্যান্ড ৭.৫+ স্কোর অর্জনের জন্য শব্দচয়ন ও ব্যাকরণগত উন্নতির বাস্তব উদাহরণ।',
          },
        },
      ],
    },
  },
];

export const BATCH_SCHEDULES: BatchSchedule[] = [
  {
    id: 'batch-hsc-27a',
    batchCode: 'HSC-27A',
    courseId: 'hsc-physics-math',
    days: { en: 'Sun · Tue · Thu', bn: 'রবি · মঙ্গল · বৃহস্পতি' },
    timeSlot: { en: '4:00 PM – 5:45 PM', bn: 'বিকাল ৪:০০ – ৫:৪৫' },
    mode: 'Campus',
    campusRoom: { en: 'Dhanmondi Hall 302', bn: 'ধানমন্ডি হল ৩০২' },
    seatsRemaining: 6,
    seatStatus: 'limited',
  },
  {
    id: 'batch-eng-m1',
    batchCode: 'ENG-M1',
    courseId: 'buet-engineering-prep',
    days: { en: 'Sat · Mon · Wed · Fri', bn: 'শনি · সোম · বুধ · শুক্র' },
    timeSlot: { en: '9:00 AM – 11:30 AM', bn: 'সকাল ৯:০০ – ১১:৩০' },
    mode: 'Campus',
    campusRoom: { en: 'Dhanmondi Auditorium B', bn: 'ধানমন্ডি অডিটোরিয়াম বি' },
    seatsRemaining: 11,
    seatStatus: 'available',
  },
  {
    id: 'batch-med-c2',
    batchCode: 'MED-C2',
    courseId: 'medical-dmc-core',
    days: { en: 'Sat · Mon · Wed', bn: 'শনি · সোম · বুধ' },
    timeSlot: { en: '2:30 PM – 4:45 PM', bn: 'বিকাল ২:৩০ – ৪:৪৫' },
    mode: 'Campus',
    campusRoom: { en: 'Dhanmondi Lab Wing 204', bn: 'ধানমন্ডি ল্যাব উইং ২০৪' },
    seatsRemaining: 4,
    seatStatus: 'limited',
  },
  {
    id: 'batch-web-n4',
    batchCode: 'WEB-N4',
    courseId: 'fullstack-web-python',
    days: { en: 'Sun · Tue · Thu', bn: 'রবি · মঙ্গল · বৃহস্পতি' },
    timeSlot: { en: '8:30 PM – 10:30 PM', bn: 'রাত ৮:৩০ – ১০:৩০' },
    mode: 'Online',
    campusRoom: { en: 'Live Zoom Studio + LMS', bn: 'লাইভ জুম স্টুডিও ও এলএমএস' },
    seatsRemaining: 14,
    seatStatus: 'available',
  },
  {
    id: 'batch-da-n2',
    batchCode: 'DA-N2',
    courseId: 'data-analytics-sql',
    days: { en: 'Sat · Mon · Wed', bn: 'শনি · সোম · বুধ' },
    timeSlot: { en: '8:00 PM – 9:45 PM', bn: 'রাত ৮:০০ – ৯:৪৫' },
    mode: 'Online',
    campusRoom: { en: 'Live Zoom Studio + LMS', bn: 'লাইভ জুম স্টুডিও ও এলএমএস' },
    seatsRemaining: 0,
    seatStatus: 'waitlist',
  },
  {
    id: 'batch-ielts-e3',
    batchCode: 'IELTS-E3',
    courseId: 'ielts-spoken-band75',
    days: { en: 'Sun · Tue · Thu', bn: 'রবি · মঙ্গল · বৃহস্পতি' },
    timeSlot: { en: '6:15 PM – 7:45 PM', bn: 'সন্ধ্যা ৬:১৫ – ৭:৪৫' },
    mode: 'Online',
    campusRoom: { en: 'Live Interactive Cohort', bn: 'লাইভ ইন্টারেক্টিভ ব্যাচ' },
    seatsRemaining: 9,
    seatStatus: 'available',
  },
];

export const STUDENT_RESULTS: StudentResult[] = [
  {
    id: 'res-1',
    studentName: { en: 'Mahmudul Hasan Rafi', bn: 'মাহমুদুল হাসান রাফি' },
    achievement: { en: 'Merit Position 19 — BUET CSE', bn: 'মেধাক্রম ১৯ — বুয়েট সিএসই' },
    institutionOrScore: { en: 'BUET Admission 2026', bn: 'বুয়েট ভর্তি ২০২৬' },
    courseTaken: { en: 'BUET & Engineering Admission Intensive', bn: 'বুয়েট ও প্রকৌশল ভর্তি ইনটেনসিভ' },
    batchYear: 'Batch 2026',
    quote: {
      en: 'Before joining, multi-concept mechanics questions took me 15 minutes each. Weekly written critiques under Dr. Tariqur Rahman brought my speed and step-by-step accuracy up to BUET exam pace.',
      bn: 'ভর্তি হওয়ার আগে জটিল বলবিদ্যার প্রশ্ন সমাধানে অনেক সময় লাগত। ড. তারিকুর রহমান স্যারের সাপ্তাহিক লিখিত উত্তরপত্র মূল্যায়ন আমার গতি ও নির্ভুলতা বহুগুণ বাড়িয়ে দিয়েছে।',
    },
  },
  {
    id: 'res-2',
    studentName: { en: 'Tasnim Tabassum Oishi', bn: 'তাসনিম তাবাসসুম ঐশী' },
    achievement: { en: 'Selected — Dhaka Medical College (DMC)', bn: 'মনোনীত — ঢাকা মেডিকেল কলেজ (ডিএমসি)' },
    institutionOrScore: { en: 'Merit Score 286.5 / 300', bn: 'মোট স্কোর ২৮৬.৫ / ৩০০' },
    courseTaken: { en: 'Medical & DMC Admission Biology-Chemistry Core', bn: 'মেডিকেল ও ডিএমসি ভর্তি কোর' },
    batchYear: 'Batch 2026',
    quote: {
      en: 'Daily 100-mark OMR tests eliminated my negative-marking errors. Dr. Sarah Rahman’s annotated textbook sessions made every tricky organic chemistry exception effortless to recall.',
      bn: 'দৈনিক ১০০ নম্বরের ওএমআর পরীক্ষা আমার নেগেটিভ মার্কিংয়ের ভুল কমিয়েছে। ডা. সারাহ রহমান আপুর দাগানো বইয়ের ক্লাস জৈব রসায়ন মনে রাখা সহজ করে দিয়েছে।',
    },
  },
  {
    id: 'res-3',
    studentName: { en: 'Nafis Chowdhury', bn: 'নাফিস চৌধুরী' },
    achievement: { en: 'Overall Band 8.0 (Writing 7.5, Speaking 8.0)', bn: 'ওভারঅল ব্যান্ড ৮.০ (রাইটিং ৭.৫, স্পোকেন ৮.০)' },
    institutionOrScore: { en: 'MSc Offer — University of Manchester', bn: 'এমএসসি অফার — ইউনিভার্সিটি অব ম্যানচেস্টার' },
    courseTaken: { en: 'IELTS Academic Band 7.5+ & Spoken Fluency', bn: 'আইইএলটিএস একাডেমিক ব্যান্ড ৭.৫+' },
    batchYear: 'Cohort Aug 2026',
    quote: {
      en: 'I was stuck at Band 6.5 in Writing across two previous attempts. Twelve line-by-line script audits with Farhana Ma’am fixed my coherence and lifted my overall score to 8.0.',
      bn: 'আগে দুবার রাইটিংয়ে ৬.৫-এ আটকে ছিলাম। ফারহানা ম্যামের ১২টি খাতা মূল্যায়ন ও ব্যক্তিগত স্পিকিং ফিডব্যাক আমাকে ব্যান্ড ৮.০ অর্জনে সাহায্য করেছে।',
    },
  },
  {
    id: 'res-4',
    studentName: { en: 'Sadia Afrin Mim', bn: 'সাদিয়া আফরিন মিম' },
    achievement: { en: 'Junior Backend Engineer — Dhaka FinTech', bn: 'জুনিয়র ব্যাকএন্ড ইঞ্জিনিয়ার — ঢাকা ফিনটেক' },
    institutionOrScore: { en: 'Placed within 6 weeks of graduation', bn: 'কোর্স শেষের ৬ সপ্তাহের মধ্যে চাকরি' },
    courseTaken: { en: 'Full-Stack Web & Python Engineering', bn: 'ফুল-স্ট্যাক ওয়েব ও পাইথন ইঞ্জিনিয়ারিং' },
    batchYear: 'Batch WEB-N2',
    quote: {
      en: 'Instead of watching passive tutorials, every week required pull-request reviews on real PostgreSQL APIs. My deployed capstone project directly led to three interview offers.',
      bn: 'শুধু ভিডিও দেখার পরিবর্তে প্রতি সপ্তাহে বাস্তব পোস্টগ্রেস এপিআই প্রজেক্টে কোড রিভিউ দিতে হয়েছে। আমার ক্যাপস্টোন প্রজেক্টই তিনটি চাকরির ইন্টারভিউ এনে দিয়েছে।',
    },
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: 'notice-1',
    referenceNo: 'DSA/ADM/2027-014',
    date: { en: 'Dec 08, 2026', bn: '০৮ ডিসেম্বর, ২০২৬' },
    category: 'Admission',
    isImportant: true,
    title: {
      en: 'Spring 2027 Early-Bird Scholarship & Batch Registration Open',
      bn: 'স্প্রিং ২০২৭ আর্লি-বার্ড স্কলারশিপ ও নতুন ব্যাচে ভর্তি শুরু',
    },
    summary: {
      en: 'Up to 22% tuition waiver available for HSC, Admission, IELTS, and Tech cohorts enrolled before January 10, 2027.',
      bn: '১০ জানুয়ারি, ২০২৭-এর মধ্যে ভর্তি হলে এইচএসসি, অ্যাডমিশন, আইইএলটিএস ও টেক ব্যাচে ২২% পর্যন্ত টিউশন ফি ছাড় প্রযোজ্য।',
    },
    details: [
      {
        en: 'Applicable to both Dhanmondi Campus and Live Online cohorts starting in January and February 2027.',
        bn: 'জানুয়ারি ও ফেব্রুয়ারি ২০২৭-এ শুরু হওয়া ধানমন্ডি ক্যাম্পাস ও লাইভ অনলাইন উভয় ব্যাচের জন্যই এই ছাড় প্রযোজ্য।',
      },
      {
        en: 'Students holding GPA 5.00 in SSC/HSC receive an additional printed lecture compendium set free of charge.',
        bn: 'এসএসসি/এইচএসসিতে জিপিএ ৫.০০ প্রাপ্ত শিক্ষার্থীরা সম্পূর্ণ প্রিন্টেড লেকচার বই সেট বিনামূল্যে পাবেন।',
      },
      {
        en: 'Submit the online Admission Form below or visit Room 101 at House 42, Road 9/A, Dhanmondi between 9:00 AM and 8:00 PM.',
        bn: 'নিচের ভর্তি ফর্ম পূরণ করুন অথবা প্রতিদিন সকাল ৯টা থেকে রাত ৮টার মধ্যে বাড়ি ৪২, রোড ৯/এ, ধানমন্ডি ক্যাম্পাসে যোগাযোগ করুন।',
      },
    ],
  },
  {
    id: 'notice-2',
    referenceNo: 'DSA/EXM/2026-119',
    date: { en: 'Dec 05, 2026', bn: '০৫ ডিসেম্বর, ২০২৬' },
    category: 'Exam',
    title: {
      en: 'National Diagnostic Mock Test & Merit Scholarship Exam Schedule',
      bn: 'জাতীয় ডায়াগনস্টিক মক টেস্ট ও মেধাবৃত্তি পরীক্ষার সময়সূচি',
    },
    summary: {
      en: 'Open assessment for HSC 2027 Science and Engineering/Medical aspirants at Dhanmondi Campus & Online Portal.',
      bn: 'এইচএসসি ২০২৭ বিজ্ঞান, প্রকৌশল ও মেডিকেল ভর্তিচ্ছুদের জন্য ক্যাম্পাস ও অনলাইন পোর্টালে উন্মুক্ত মূল্যায়ন পরীক্ষা।',
    },
    details: [
      {
        en: 'Exam Date: Friday, December 18, 2026 from 10:00 AM to 11:30 AM (75 MCQ + 2 Analytical Written Problems).',
        bn: 'পরীক্ষার তারিখ: শুক্রবার, ১৮ ডিসেম্বর ২০২৬, সকাল ১০:০০ থেকে ১১:৩০ পর্যন্ত (৭৫টি এমসিকিউ + ২টি লিখিত প্রশ্ন)।',
      },
      {
        en: 'Top 25 scorers qualify for a 50% tuition scholarship on the Spring 2027 Engineering or Medical Intensive batches.',
        bn: 'সেরা ২৫ জন মেধাবী শিক্ষার্থী স্প্রিং ২০২৭ ইঞ্জিনিয়ারিং বা মেডিকেল ইনটেনসিভ ব্যাচে ৫০% বৃত্তি লাভ করবেন।',
      },
    ],
  },
  {
    id: 'notice-3',
    referenceNo: 'DSA/RTN/2026-098',
    date: { en: 'Dec 02, 2026', bn: '০২ ডিসেম্বর, ২০২৬' },
    category: 'Routine',
    title: {
      en: 'Updated Winter Evening Timings for Campus Batch HSC-27A & IELTS-E3',
      bn: 'শীতকালীন সময়সূচি অনুযায়ী HSC-27A ও IELTS-E3 ব্যাচের সংশোধিত রুটিন',
    },
    summary: {
      en: 'Afternoon and evening campus classes shifted 15 minutes earlier effective December 15 to ensure convenient commute.',
      bn: 'শিক্ষার্থীদের যাতায়াতের সুবিধার্থে ১৫ ডিসেম্বর থেকে বিকাল ও সন্ধ্যার ক্যাম্পাস ক্লাস ১৫ মিনিট এগিয়ে আনা হয়েছে।',
    },
    details: [
      {
        en: 'HSC-27A (Physics & Higher Math) will run from 4:00 PM to 5:45 PM on Sunday, Tuesday, and Thursday.',
        bn: 'HSC-27A (পদার্থবিজ্ঞান ও উচ্চতর গণিত) রবি, মঙ্গল ও বৃহস্পতিবার বিকাল ৪:০০ থেকে ৫:৪৫ পর্যন্ত চলবে।',
      },
      {
        en: 'Online live cohorts retain their existing evening schedules with 10-minute pre-class Q&A windows.',
        bn: 'অনলাইন লাইভ ব্যাচের বিদ্যমান সময়সূচি অপরিবর্তিত থাকবে এবং ক্লাসের ১০ মিনিট আগে প্রশ্নোত্তর সেশন খোলা থাকবে।',
      },
    ],
  },
  {
    id: 'notice-4',
    referenceNo: 'DSA/RES/2026-087',
    date: { en: 'Nov 24, 2026', bn: '২৪ নভেম্বর, ২০২৬' },
    category: 'Result',
    title: {
      en: 'Publication of November Monthly Assessment & OMR Merit List',
      bn: 'নভেম্বর মাসিক মূল্যায়ন ও ওএমআর মেধা তালিকা প্রকাশ',
    },
    summary: {
      en: 'Individual scorecards and percentile rankings for HSC, Engineering, and Medical batches are now available at the Student Desk.',
      bn: 'এইচএসসি, প্রকৌশল ও মেডিকেল ব্যাচের ব্যক্তিগত নম্বরপত্র ও মেধাক্রম এখন স্টুডেন্ট ডেস্কে সংগ্রহযোগ্য।',
    },
    details: [
      {
        en: 'Overall attendance above 90% and average model test score above 82% recorded across Cohort 2026.',
        bn: '২০২৬ ব্যাচে গড় উপস্থিতি ৯০% এবং মডেল টেস্টের গড় নম্বর ৮২%-এর ওপরে অর্জিত হয়েছে।',
      },
      {
        en: 'Guardians may request printed progress reports from the Dhanmondi Academic Coordinator Desk during office hours.',
        bn: 'অভিভাবকগণ অফিস চলাকালীন ধানমন্ডি একাডেমিক কো-অর্ডিনেটর ডেস্ক থেকে প্রিন্টেড প্রোগ্রেস রিপোর্ট সংগ্রহ করতে পারবেন।',
      },
    ],
  },
];

export const UI_COPY: Record<
  Language,
  {
    topBarAnnouncement: string;
    topBarCampus: string;
    brandName: string;
    nav: {
      programs: string;
      routine: string;
      faculty: string;
      results: string;
      notices: string;
      enroll: string;
    };
    hero: {
      kicker: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      showcaseTag: string;
      showcaseTitle: string;
      showcaseMeta: string;
      showcaseAction: string;
    };
    stats: Array<{ value: string; label: string; context: string }>;
    programsSection: {
      kicker: string;
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      resetButton: string;
      emptyTitle: string;
      emptyDesc: string;
      viewSyllabus: string;
      watchDemo: string;
      demoBadge: string;
      enrollNow: string;
      nextBatch: string;
      classesLabel: string;
      feeLabel: string;
      saveLabel: string;
    };
    videoModal: {
      kicker: string;
      chaptersHeading: string;
      nowPlaying: string;
      playLabel: string;
      pauseLabel: string;
      viewSyllabusAction: string;
      enrollAction: string;
      closeLabel: string;
    };
    syllabusModal: {
      codeLabel: string;
      curriculumHeading: string;
      resourcesHeading: string;
      scheduleHeading: string;
      instructorHeading: string;
      classesUnit: string;
      closeLabel: string;
      enrollAction: string;
    };
    routineSection: {
      kicker: string;
      title: string;
      subtitle: string;
      filterAll: string;
      filterOnline: string;
      filterCampus: string;
      filterCourseAll: string;
      headers: {
        batch: string;
        program: string;
        schedule: string;
        mode: string;
        seats: string;
        action: string;
      };
      seatsAvailable: string;
      seatsLimited: string;
      seatsWaitlist: string;
      bookSeat: string;
      joinWaitlist: string;
    };
    facultySection: {
      kicker: string;
      title: string;
      subtitle: string;
      experienceUnit: string;
    };
    resultsSection: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    noticesSection: {
      kicker: string;
      title: string;
      subtitle: string;
      readDetails: string;
      hideDetails: string;
      importantLabel: string;
    };
    admissionSection: {
      kicker: string;
      title: string;
      subtitle: string;
      counsellingHours: string;
      campusLabel: string;
      campusValue: string;
      hotlineLabel: string;
      officeHoursLabel: string;
      officeHoursValue: string;
      form: {
        studentName: string;
        studentNamePlaceholder: string;
        mobile: string;
        mobilePlaceholder: string;
        mobileHint: string;
        guardianMobile: string;
        guardianPlaceholder: string;
        selectedCourse: string;
        selectCourseOption: string;
        preferredMode: string;
        modeOnline: string;
        modeCampus: string;
        batchTime: string;
        selectBatchOption: string;
        notes: string;
        notesPlaceholder: string;
        submitButton: string;
      };
      errors: {
        nameRequired: string;
        mobileRequired: string;
        mobileInvalid: string;
        guardianInvalid: string;
        courseRequired: string;
        batchRequired: string;
      };
      receipt: {
        headerBadge: string;
        title: string;
        subtitle: string;
        appIdLabel: string;
        dateLabel: string;
        studentLabel: string;
        mobileLabel: string;
        guardianLabel: string;
        courseLabel: string;
        modeLabel: string;
        batchLabel: string;
        feeSummaryTitle: string;
        regularFee: string;
        scholarshipDiscount: string;
        netPayable: string;
        copyButton: string;
        copiedButton: string;
        newRegistrationButton: string;
      };
    };
    footer: {
      description: string;
      campusHeading: string;
      campusAddress: string;
      hoursText: string;
      programsHeading: string;
      supportHeading: string;
      supportLinks: string[];
      copyright: string;
    };
  }
> = {
  en: {
    topBarAnnouncement: 'Spring 2027 Batch Admission Open · Limited Seats per Cohort',
    topBarCampus: 'Dhanmondi Campus & Live Online',
    brandName: 'Dhaka Scholars Academy',
    nav: {
      programs: 'Programs',
      routine: 'Routine',
      faculty: 'Faculty',
      results: 'Results',
      notices: 'Notices',
      enroll: 'Enroll Now',
    },
    hero: {
      kicker: 'Dhanmondi, Dhaka · Established 2012',
      headline: 'Structured academic mastery for board exams, admissions, and modern careers.',
      subheadline:
        'Learn directly from senior university faculty and industry practitioners through concept-first classes, weekly written assessments, and disciplined cohort routines.',
      primaryCta: 'Explore Programs',
      secondaryCta: 'Apply for Admission',
      showcaseTag: 'Spring 2027 Orientation',
      showcaseTitle: 'Free Diagnostic Session & Study Plan Counseling',
      showcaseMeta: 'Jan 09, 2027 · 10:30 AM · Dhanmondi & Live Zoom',
      showcaseAction: 'Reserve Orientation Seat',
    },
    stats: [
      { value: '18,400+', label: 'Students Trained', context: 'Across HSC, Admission & Tech cohorts' },
      { value: '94.2%', label: 'Target Success Rate', context: 'Board A+ & University placements (2024–26)' },
      { value: '320+', label: 'Live Classes Monthly', context: 'With recorded HD revision archives' },
      { value: '14 Years', label: 'Academic Continuity', context: 'Guided by full-time senior faculty' },
    ],
    programsSection: {
      kicker: 'Academic & Career Catalog',
      title: 'Courses designed around measurable exam and career outcomes.',
      subtitle:
        'Filter by track or search by subject to review complete module syllabi, instructor credentials, and transparent cohort fees.',
      searchPlaceholder: 'Search course, subject, or exam (e.g. BUET, IELTS, Python)...',
      resetButton: 'Reset Filters',
      emptyTitle: 'No matching programs found',
      emptyDesc: 'Try clearing your search keyword or switching back to all academic tracks.',
      viewSyllabus: 'View Syllabus',
      watchDemo: 'Watch Demo',
      demoBadge: 'Demo Lecture',
      enrollNow: 'Enroll Now',
      nextBatch: 'Starts',
      classesLabel: 'Classes',
      feeLabel: 'Course Fee',
      saveLabel: 'Save',
    },
    videoModal: {
      kicker: 'Recorded Demo Lecture Preview',
      chaptersHeading: 'Lecture Chapters & Key Takeaways',
      nowPlaying: 'Active Topic',
      playLabel: 'Play',
      pauseLabel: 'Pause',
      viewSyllabusAction: 'View Full Syllabus',
      enrollAction: 'Enroll in This Program',
      closeLabel: 'Close Video Preview',
    },
    syllabusModal: {
      codeLabel: 'Program Code',
      curriculumHeading: 'Module-by-Module Syllabus',
      resourcesHeading: 'Included Academic Resources',
      scheduleHeading: 'Batch Timing & Delivery',
      instructorHeading: 'Lead Faculty',
      classesUnit: 'Classes',
      closeLabel: 'Close Syllabus',
      enrollAction: 'Enroll in This Program',
    },
    routineSection: {
      kicker: 'Class Routine & Cohort Availability',
      title: 'Upcoming batch schedule and real-time seat status.',
      subtitle:
        'Filter between live online and Dhanmondi campus batches. Selecting any batch pre-fills your admission registration form.',
      filterAll: 'All Modes',
      filterOnline: 'Live Online',
      filterCampus: 'Campus',
      filterCourseAll: 'All Programs',
      headers: {
        batch: 'Batch',
        program: 'Program',
        schedule: 'Days & Time',
        mode: 'Mode & Venue',
        seats: 'Seat Status',
        action: 'Registration',
      },
      seatsAvailable: 'Seats Open',
      seatsLimited: 'Few Seats Left',
      seatsWaitlist: 'Waitlist Only',
      bookSeat: 'Book Seat',
      joinWaitlist: 'Join Waitlist',
    },
    facultySection: {
      kicker: 'Distinguished Faculty',
      title: 'Taught by full-time academics and practicing engineers.',
      subtitle:
        'Every cohort is led directly by senior educators who author our lecture compendiums and evaluate weekly student scripts.',
      experienceUnit: 'Years Teaching Experience',
    },
    resultsSection: {
      kicker: 'Verified Outcomes',
      title: 'Recent placements, merit positions, and band scores.',
      subtitle:
        'Real academic outcomes from our 2026 cohorts across BUET, Dhaka Medical College, international universities, and software engineering teams.',
    },
    noticesSection: {
      kicker: 'Notice Board & Circulars',
      title: 'Official academic announcements and exam schedules.',
      subtitle: 'Click any institutional notice to inspect circular instructions, exam timings, and scholarship criteria.',
      readDetails: 'Read Circular',
      hideDetails: 'Hide Details',
      importantLabel: 'Priority Notice',
    },
    admissionSection: {
      kicker: 'Admission & Free Counseling',
      title: 'Register for an upcoming batch or request academic counseling.',
      subtitle:
        'Complete the form to receive an instant official Application ID, tuition breakdown, and orientation confirmation.',
      counsellingHours: 'Admission Desk & Academic Support',
      campusLabel: 'Main Campus',
      campusValue: 'House 42, Road 9/A, Dhanmondi, Dhaka 1209',
      hotlineLabel: 'Admission Hotline',
      officeHoursLabel: 'Office Hours',
      officeHoursValue: 'Sat – Thu · 9:00 AM – 8:00 PM',
      form: {
        studentName: 'Student Full Name *',
        studentNamePlaceholder: 'e.g. Tanvir Ahmed Siddiqui',
        mobile: 'Student Mobile Number (11-Digit BD) *',
        mobilePlaceholder: '017XXXXXXXX',
        mobileHint: 'Format: 11 digits starting with 013–019',
        guardianMobile: 'Guardian / Emergency Contact (Optional)',
        guardianPlaceholder: '018XXXXXXXX',
        selectedCourse: 'Selected Course / Program *',
        selectCourseOption: 'Choose a program...',
        preferredMode: 'Preferred Learning Mode *',
        modeOnline: 'Live Online Cohort',
        modeCampus: 'Dhanmondi Campus',
        batchTime: 'Preferred Batch Time *',
        selectBatchOption: 'Select a preferred time slot...',
        notes: 'Academic Background / Question (Optional)',
        notesPlaceholder: 'e.g. HSC 2027 Science student, looking for Physics & Math batch',
        submitButton: 'Submit Admission Application',
      },
      errors: {
        nameRequired: 'Please enter the student’s full name (at least 2 characters).',
        mobileRequired: 'Please enter an 11-digit Bangladeshi mobile number.',
        mobileInvalid: 'Enter a valid 11-digit BD mobile number (e.g. 01711004820).',
        guardianInvalid: 'Guardian mobile must be a valid 11-digit BD number (01XXXXXXXXX).',
        courseRequired: 'Please select a course or training program.',
        batchRequired: 'Please choose a preferred batch schedule.',
      },
      receipt: {
        headerBadge: 'Official Admission Registration Receipt',
        title: 'Application Recorded Successfully',
        subtitle:
          'Keep your Application ID for tuition payment at the Dhanmondi Admission Desk or via verified bKash/Nagad merchant portal.',
        appIdLabel: 'Application ID',
        dateLabel: 'Submitted On',
        studentLabel: 'Applicant Name',
        mobileLabel: 'Student Mobile',
        guardianLabel: 'Guardian Contact',
        courseLabel: 'Selected Program',
        modeLabel: 'Learning Mode',
        batchLabel: 'Batch Slot',
        feeSummaryTitle: 'Tuition Fee Summary',
        regularFee: 'Regular Tuition Fee',
        scholarshipDiscount: 'Spring 2027 Batch Waiver',
        netPayable: 'Net Payable Fee',
        copyButton: 'Copy Registration Details',
        copiedButton: 'Details Copied',
        newRegistrationButton: 'Submit Another Registration',
      },
    },
    footer: {
      description:
        'An academic coaching, university admission, and career engineering institute committed to disciplined teaching, rigorous assessment, and measurable student outcomes.',
      campusHeading: 'Campus & Contact',
      campusAddress: 'House 42, Road 9/A, Dhanmondi, Dhaka 1209',
      hoursText: 'Saturday – Thursday, 9:00 AM – 8:00 PM',
      programsHeading: 'Academic Programs',
      supportHeading: 'Student Portal & Resources',
      supportLinks: ['Class Routine & Batches', 'Official Notice Board', 'Success & Placements', 'Admission Counseling'],
      copyright: '© 2027 Dhaka Scholars Academy. All rights reserved.',
    },
  },
  bn: {
    topBarAnnouncement: 'স্প্রিং ২০২৭ ব্যাচে ভর্তি চলছে · প্রতিটি ব্যাচে আসন সীমিত',
    topBarCampus: 'ধানমন্ডি ক্যাম্পাস ও লাইভ অনলাইন',
    brandName: 'ঢাকা স্কলার্স একাডেমি',
    nav: {
      programs: 'প্রোগ্রামসমূহ',
      routine: 'রুটিন ও ব্যাচ',
      faculty: 'শিক্ষকমণ্ডলী',
      results: 'সাফল্য',
      notices: 'নোটিশ বোর্ড',
      enroll: 'ভর্তি হোন',
    },
    hero: {
      kicker: 'ধানমন্ডি, ঢাকা · প্রতিষ্ঠিত ২০১২',
      headline: 'বোর্ড পরীক্ষা, বিশ্ববিদ্যালয় ভর্তি ও আধুনিক ক্যারিয়ারের সুশৃঙ্খল একাডেমিক প্রস্তুতি।',
      subheadline:
        'বিশ্ববিদ্যালয়ের অভিজ্ঞ শিক্ষকমণ্ডলী ও ইন্ডাস্ট্রি বিশেষজ্ঞদের তত্ত্বাবধানে ধারণাভিত্তিক ক্লাস, সাপ্তাহিক লিখিত মূল্যায়ন ও নিয়মিত ব্যাচ রুটিনের মাধ্যমে লক্ষ্য অর্জন করুন।',
      primaryCta: 'কোর্সসমূহ দেখুন',
      secondaryCta: 'ভর্তির আবেদন করুন',
      showcaseTag: 'স্প্রিং ২০২৭ ওরিয়েন্টেশন',
      showcaseTitle: 'বিনামূল্যে ডায়াগনস্টিক সেমিনার ও স্টাডি প্ল্যান কাউন্সিলিং',
      showcaseMeta: '৯ জানুয়ারি, ২০২৭ · সকাল ১০:৩০ · ধানমন্ডি ও লাইভ জুম',
      showcaseAction: 'ওরিয়েন্টেশন আসন নিশ্চিত করুন',
    },
    stats: [
      { value: '১৮,৪০০+', label: 'প্রশিক্ষিত শিক্ষার্থী', context: 'এইচএসসি, ভর্তি ও টেক ব্যাচ মিলিয়ে' },
      { value: '৯৪.২%', label: 'সফলতার হার', context: 'বোর্ড এ+ ও পাবলিক বিশ্ববিদ্যালয়ে স্থানপ্রাপ্তি' },
      { value: '৩২০+', label: 'মাসিক লাইভ ক্লাস', context: 'এইচডি রেকর্ডেড রিভিশন আর্কাইভসহ' },
      { value: '১৪ বছর', label: 'শিক্ষাগত অভিজ্ঞতা', context: 'পূর্ণকালীন জ্যেষ্ঠ শিক্ষকদের পরিচালনায়' },
    ],
    programsSection: {
      kicker: 'একাডেমিক ও ক্যারিয়ার ক্যাটালগ',
      title: 'পরীক্ষা ও ক্যারিয়ারের বাস্তব ফলাফল কেন্দ্রিক কোর্সসমূহ।',
      subtitle:
        'বিষয়ভিত্তিক ক্যাটাগরি ফিল্টার বা সার্চ ব্যবহার করে প্রতিটি কোর্সের পূর্ণাঙ্গ সিলেবাস, শিক্ষকদের পরিচিতি ও স্বচ্ছ ফি দেখে নিন।',
      searchPlaceholder: 'কোর্স, বিষয় বা পরীক্ষার নাম লিখুন (যেমন: বুয়েট, IELTS, Python)...',
      resetButton: 'ফিল্টার রিসেট করুন',
      emptyTitle: 'কোনো মিল খুঁজে পাওয়া যায়নি',
      emptyDesc: 'সার্চ শব্দ পরিবর্তন করুন অথবা সকল প্রোগ্রাম ট্যাবে ফিরে যান।',
      viewSyllabus: 'সিলেবাস দেখুন',
      watchDemo: 'ডেমো ক্লাস',
      demoBadge: 'ডেমো লেকচার',
      enrollNow: 'ভর্তি হোন',
      nextBatch: 'শুরু',
      classesLabel: 'ক্লাস',
      feeLabel: 'কোর্স ফি',
      saveLabel: 'সাশ্রয়',
    },
    videoModal: {
      kicker: 'রেকর্ডেড ডেমো ক্লাস প্রিভিউ',
      chaptersHeading: 'লেকচার অধ্যায় ও মূল সারসংক্ষেপ',
      nowPlaying: 'চলমান অধ্যায়',
      playLabel: 'চালু করুন',
      pauseLabel: 'বিরতি',
      viewSyllabusAction: 'পূর্ণাঙ্গ সিলেবাস দেখুন',
      enrollAction: 'এই কোর্সে ভর্তি হোন',
      closeLabel: 'ভিডিও প্রিভিউ বন্ধ করুন',
    },
    syllabusModal: {
      codeLabel: 'প্রোগ্রাম কোড',
      curriculumHeading: 'মডিউলভিত্তিক পূর্ণাঙ্গ সিলেবাস',
      resourcesHeading: 'কোর্সের সাথে যা থাকছে',
      scheduleHeading: 'ব্যাচ সময়সূচি ও মাধ্যম',
      instructorHeading: 'প্রধান প্রশিক্ষক',
      classesUnit: 'টি ক্লাস',
      closeLabel: 'বন্ধ করুন',
      enrollAction: 'এই কোর্সে ভর্তি হোন',
    },
    routineSection: {
      kicker: 'ক্লাস রুটিন ও আসন তথ্য',
      title: 'আসন্ন ব্যাচের সময়সূচি ও বর্তমান আসন অবস্থা।',
      subtitle:
        'অনলাইন বা ধানমন্ডি ক্যাম্পাস ব্যাচ অনুযায়ী ফিল্টার করুন। যেকোনো ব্যাচে ক্লিক করলে ভর্তি ফর্মে তা স্বয়ংক্রিয়ভাবে নির্বাচিত হবে।',
      filterAll: 'সকল মাধ্যম',
      filterOnline: 'লাইভ অনলাইন',
      filterCampus: 'ক্যাম্পাস',
      filterCourseAll: 'সকল প্রোগ্রাম',
      headers: {
        batch: 'ব্যাচ কোড',
        program: 'প্রোগ্রাম',
        schedule: 'দিন ও সময়',
        mode: 'মাধ্যম ও স্থান',
        seats: 'আসন অবস্থা',
        action: 'আবেদন',
      },
      seatsAvailable: 'আসন খালি আছে',
      seatsLimited: 'স্বল্প আসন বাকি',
      seatsWaitlist: 'ওয়েটিং লিস্ট',
      bookSeat: 'আসন বুক করুন',
      joinWaitlist: 'ওয়েটিং লিস্টে যুক্ত হোন',
    },
    facultySection: {
      kicker: 'অভিজ্ঞ শিক্ষকমণ্ডলী',
      title: 'পূর্ণকালীন একাডেমিক শিক্ষক ও পেশাদার প্রকৌশলীদের তত্ত্বাবধানে।',
      subtitle: 'প্রতিটি ব্যাচ সরাসরি পরিচালনা করেন আমাদের জ্যেষ্ঠ শিক্ষকবৃন্দ, যাঁরা নিয়মিত লেকচার শিট ও উত্তরপত্র মূল্যায়ন করেন।',
      experienceUnit: 'বছরের শিক্ষকতার অভিজ্ঞতা',
    },
    resultsSection: {
      kicker: 'শিক্ষার্থীদের সাফল্য',
      title: 'সাম্প্রতিক মেধাক্রম, বিশ্ববিদ্যালয়ে স্থানপ্রাপ্তি ও ক্যারিয়ার অর্জন।',
      subtitle: '২০২৬ সালের ব্যাচ থেকে বুয়েট, ঢাকা মেডিকেল কলেজ, বিদেশি বিশ্ববিদ্যালয় ও সফটওয়্যার প্রতিষ্ঠানে আমাদের শিক্ষার্থীদের বাস্তব ফলাফল।',
    },
    noticesSection: {
      kicker: 'নোটিশ বোর্ড ও বিজ্ঞপ্তি',
      title: 'অফিশিয়াল একাডেমিক ঘোষণা ও পরীক্ষার সময়সূচি।',
      subtitle: 'বিস্তারিত নির্দেশনা, পরীক্ষার তারিখ ও বৃত্তির শর্তাবলি জানতে যেকোনো নোটিশে ক্লিক করুন।',
      readDetails: 'বিস্তারিত পড়ুন',
      hideDetails: 'সংক্ষিপ্ত করুন',
      importantLabel: 'জরুরি বিজ্ঞপ্তি',
    },
    admissionSection: {
      kicker: 'ভর্তি ও ফ্রি কাউন্সিলিং',
      title: 'আসন্ন ব্যাচে ভর্তি নিশ্চিত করুন অথবা একাডেমিক পরামর্শ নিন।',
      subtitle: 'নিচের ফর্মটি পূরণ করলে তাৎক্ষণিক অ্যাপ্লিকেশন আইডি, টিউশন ফি হিসাব এবং ভর্তি রসিদ দেখতে পাবেন।',
      counsellingHours: 'ভর্তি ডেস্ক ও একাডেমিক সহায়তা',
      campusLabel: 'মূল ক্যাম্পাস',
      campusValue: 'বাড়ি ৪২, রোড ৯/এ, ধানমন্ডি, ঢাকা ১২০৯',
      hotlineLabel: 'ভর্তি হটলাইন',
      officeHoursLabel: 'অফিস সময়',
      officeHoursValue: 'শনি – বৃহস্পতি · সকাল ৯:০০ – রাত ৮:০০',
      form: {
        studentName: 'শিক্ষার্থীর পূর্ণ নাম *',
        studentNamePlaceholder: 'যেমন: তানভীর আহমেদ সিদ্দিকী',
        mobile: 'শিক্ষার্থীর মোবাইল নম্বর (১১ ডিজিট) *',
        mobilePlaceholder: '017XXXXXXXX',
        mobileHint: 'ফরম্যাট: 013–019 দিয়ে শুরু ১১ ডিজিটের নম্বর',
        guardianMobile: 'অভিভাবক / জরুরি যোগাযোগ নম্বর (ঐচ্ছিক)',
        guardianPlaceholder: '018XXXXXXXX',
        selectedCourse: 'নির্বাচিত কোর্স / প্রোগ্রাম *',
        selectCourseOption: 'একটি প্রোগ্রাম নির্বাচন করুন...',
        preferredMode: 'পছন্দের ক্লাস মাধ্যম *',
        modeOnline: 'লাইভ অনলাইন ব্যাচ',
        modeCampus: 'ধানমন্ডি ক্যাম্পাস',
        batchTime: 'পছন্দের ব্যাচের সময় *',
        selectBatchOption: 'ব্যাচের সময় নির্বাচন করুন...',
        notes: 'শিক্ষাগত তথ্য বা প্রশ্ন (ঐচ্ছিক)',
        notesPlaceholder: 'যেমন: এইচএসসি ২০২৭ বিজ্ঞান বিভাগ, পদার্থবিজ্ঞান ও গণিত ব্যাচে আগ্রহী',
        submitButton: 'ভর্তির আবেদন জমা দিন',
      },
      errors: {
        nameRequired: 'অনুগ্রহ করে শিক্ষার্থীর পূর্ণ নাম লিখুন (কমপক্ষে ২ অক্ষর)।',
        mobileRequired: 'অনুগ্রহ করে ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন।',
        mobileInvalid: 'সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন (যেমন: 01711004820)।',
        guardianInvalid: 'অভিভাবকের নম্বরটি অবশ্যই ১১ ডিজিটের সঠিক বাংলাদেশি নম্বর হতে হবে।',
        courseRequired: 'অনুগ্রহ করে একটি কোর্স বা প্রোগ্রাম নির্বাচন করুন।',
        batchRequired: 'অনুগ্রহ করে একটি ব্যাচের সময়সূচি নির্বাচন করুন।',
      },
      receipt: {
        headerBadge: 'অফিশিয়াল ভর্তি আবেদন রসিদ',
        title: 'আপনার আবেদন সফলভাবে গৃহীত হয়েছে',
        subtitle: 'ধানমন্ডি ভর্তি ডেস্কে অথবা ভেরিফায়েড বিকাশ/নগদ মার্চেন্ট পেমেন্টের জন্য আপনার অ্যাপ্লিকেশন আইডিটি সংরক্ষণ করুন।',
        appIdLabel: 'অ্যাপ্লিকেশন আইডি',
        dateLabel: 'আবেদনের সময়',
        studentLabel: 'আবেদনকারীর নাম',
        mobileLabel: 'শিক্ষার্থীর মোবাইল',
        guardianLabel: 'অভিভাবকের নম্বর',
        courseLabel: 'নির্বাচিত প্রোগ্রাম',
        modeLabel: 'ক্লাস মাধ্যম',
        batchLabel: 'ব্যাচ সময়সূচি',
        feeSummaryTitle: 'টিউশন ফি বিবরণী',
        regularFee: 'নিয়মিত টিউশন ফি',
        scholarshipDiscount: 'স্প্রিং ২০২৭ ব্যাচ ছাড়',
        netPayable: 'সর্বমোট প্রদেয় ফি',
        copyButton: 'আবেদনের তথ্য কপি করুন',
        copiedButton: 'তথ্য কপি হয়েছে',
        newRegistrationButton: 'নতুন আরেকটি আবেদন করুন',
      },
    },
    footer: {
      description:
        'সুশৃঙ্খল পাঠদান, নিয়মিত মূল্যায়ন ও শিক্ষার্থীদের বাস্তব ফলাফলে প্রতিশ্রুতিবদ্ধ একটি আধুনিক একাডেমিক কোচিং, বিশ্ববিদ্যালয় ভর্তি ও ক্যারিয়ার প্রশিক্ষণ প্রতিষ্ঠান।',
      campusHeading: 'ক্যাম্পাস ও যোগাযোগ',
      campusAddress: 'বাড়ি ৪২, রোড ৯/এ, ধানমন্ডি, ঢাকা ১২০৯',
      hoursText: 'শনিবার – বৃহস্পতিবার, সকাল ৯:০০ – রাত ৮:০০',
      programsHeading: 'একাডেমিক প্রোগ্রাম',
      supportHeading: 'শিক্ষার্থী পোর্টাল ও তথ্য',
      supportLinks: ['ক্লাস রুটিন ও ব্যাচ', 'অফিশিয়াল নোটিশ বোর্ড', 'সাফল্য ও ফলাফল', 'ভর্তি পরামর্শ'],
      copyright: '© ২০২৭ ঢাকা স্কলার্স একাডেমি। সর্বস্বত্ব সংরক্ষিত।',
    },
  },
};

export function formatBDT(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-IN');
  return lang === 'bn' ? `৳${toBanglaDigits(formatted)}` : `৳${formatted}`;
}

export function toBanglaDigits(input: string | number): string {
  const map: Record<string, string> = {
    '0': '০',
    '1': '১',
    '2': '২',
    '3': '৩',
    '4': '৪',
    '5': '৫',
    '6': '৬',
    '7': '৭',
    '8': '৮',
    '9': '৯',
  };
  return String(input).replace(/[0-9]/g, (d) => map[d] ?? d);
}
