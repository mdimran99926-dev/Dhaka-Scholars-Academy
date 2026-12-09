import { Check, CheckCircle2, Clock, Copy, MapPin, Phone } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { BATCH_SCHEDULES, COURSES, formatBDT, UI_COPY } from '../data/academyData';
import { AdmissionSubmission, Language } from '../types/academy';

interface AdmissionSectionProps {
  lang: Language;
  preselectedCourseId: string;
  preselectedMode: 'Online' | 'Campus';
  preselectedBatchTime: string;
}

interface FormErrors {
  studentName?: string;
  mobile?: string;
  guardianMobile?: string;
  courseId?: string;
  batchTime?: string;
}

function normalizePhoneInput(raw: string): string {
  return raw.replace(/[\s-]/g, '');
}

function isValidBDMobile(value: string): boolean {
  const cleaned = normalizePhoneInput(value);
  return /^01[3-9]\d{8}$/.test(cleaned);
}

function generateApplicationId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `DSA-2027-${num}`;
}

export function AdmissionSection({
  lang,
  preselectedCourseId,
  preselectedMode,
  preselectedBatchTime,
}: AdmissionSectionProps) {
  const copy = UI_COPY[lang];

  const [studentName, setStudentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [guardianMobile, setGuardianMobile] = useState('');
  const [courseId, setCourseId] = useState(preselectedCourseId);
  const [mode, setMode] = useState<'Online' | 'Campus'>(preselectedMode);
  const [batchTime, setBatchTime] = useState(preselectedBatchTime);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<AdmissionSubmission | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedCourseId) {
      setCourseId(preselectedCourseId);
      setSubmission(null);
      setErrors((prev) => ({ ...prev, courseId: undefined }));
    }
  }, [preselectedCourseId]);

  useEffect(() => {
    setMode(preselectedMode);
  }, [preselectedMode]);

  useEffect(() => {
    if (preselectedBatchTime) {
      setBatchTime(preselectedBatchTime);
      setErrors((prev) => ({ ...prev, batchTime: undefined }));
    }
  }, [preselectedBatchTime]);

  const selectedCourse = useMemo(
    () => COURSES.find((c) => c.id === courseId) ?? null,
    [courseId]
  );

  const batchTimeOptions = useMemo(() => {
    const matchingBatches = courseId
      ? BATCH_SCHEDULES.filter((b) => b.courseId === courseId)
      : BATCH_SCHEDULES;

    const options = matchingBatches.map((b) => ({
      value: `${b.batchCode} (${b.days.en} · ${b.timeSlot.en})`,
      label: `${b.batchCode} — ${b.days[lang]} (${b.timeSlot[lang]})`,
    }));

    options.push({
      value: 'Weekend Counseling / Flexible Cohort',
      label:
        lang === 'bn'
          ? 'সাপ্তাহিক কাউন্সিলিং / ফ্লেক্সিবল ব্যাচ সময়'
          : 'Weekend Counseling / Flexible Cohort Slot',
    });

    return options;
  }, [courseId, lang]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (studentName.trim().length < 2) {
      nextErrors.studentName = copy.admissionSection.errors.nameRequired;
    }

    const cleanedMobile = normalizePhoneInput(mobile);
    if (!cleanedMobile) {
      nextErrors.mobile = copy.admissionSection.errors.mobileRequired;
    } else if (!isValidBDMobile(cleanedMobile)) {
      nextErrors.mobile = copy.admissionSection.errors.mobileInvalid;
    }

    const cleanedGuardian = normalizePhoneInput(guardianMobile);
    if (cleanedGuardian && !isValidBDMobile(cleanedGuardian)) {
      nextErrors.guardianMobile = copy.admissionSection.errors.guardianInvalid;
    }

    if (!courseId) {
      nextErrors.courseId = copy.admissionSection.errors.courseRequired;
    }

    if (!batchTime) {
      nextErrors.batchTime = copy.admissionSection.errors.batchRequired;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const now = new Date();
    const formattedDate = now.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    setSubmission({
      applicationId: generateApplicationId(),
      submittedAt: formattedDate,
      studentName: studentName.trim(),
      mobile: normalizePhoneInput(mobile),
      guardianMobile: normalizePhoneInput(guardianMobile),
      courseId,
      mode,
      batchTime,
      notes: notes.trim(),
    });
    setCopied(false);
  };

  const submittedCourse = submission
    ? COURSES.find((c) => c.id === submission.courseId) ?? null
    : null;

  const handleCopyDetails = async () => {
    if (!submission || !submittedCourse) return;
    const summaryText = [
      `ঢাকা স্কলার্স একাডেমি — ভর্তি আবেদন রসিদ`,
      `Application ID: ${submission.applicationId}`,
      `Applicant: ${submission.studentName}`,
      `Mobile: ${submission.mobile}`,
      submission.guardianMobile ? `Guardian: ${submission.guardianMobile}` : null,
      `Course: ${submittedCourse.title[lang]} (${submittedCourse.code})`,
      `Mode: ${submission.mode}`,
      `Batch Slot: ${submission.batchTime}`,
      `Net Payable Fee: ${formatBDT(submittedCourse.discountedFee, lang)}`,
      `Submitted: ${submission.submittedAt}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
    } catch {
      const el = document.createElement('textarea');
      el.value = summaryText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
    }
  };

  const handleResetRegistration = () => {
    setSubmission(null);
    setStudentName('');
    setMobile('');
    setGuardianMobile('');
    setNotes('');
    setErrors({});
    setCopied(false);
  };

  return (
    <section id="admission" className="py-16 sm:py-20 bg-[#060D21] border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Institutional Desk Information */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-sky-400 tracking-wide">
              {copy.admissionSection.kicker}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {copy.admissionSection.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {copy.admissionSection.subtitle}
            </p>

            <div className="mt-8 border border-slate-800 rounded-xl p-6 bg-[#0B132B] space-y-5">
              <h3 className="text-sm font-semibold text-white">
                {copy.admissionSection.counsellingHours}
              </h3>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-slate-400">
                      {copy.admissionSection.campusLabel}
                    </dt>
                    <dd className="text-slate-100 font-medium mt-0.5">
                      {copy.admissionSection.campusValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-slate-400">
                      {copy.admissionSection.hotlineLabel}
                    </dt>
                    <dd className="font-mono text-white font-semibold mt-0.5 tabular-nums">
                      +880 1711-004820 · +880 1819-442190
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-slate-400">
                      {copy.admissionSection.officeHoursLabel}
                    </dt>
                    <dd className="text-slate-100 font-medium mt-0.5">
                      {copy.admissionSection.officeHoursValue}
                    </dd>
                  </div>
                </div>
              </dl>

              {selectedCourse && !submission && (
                <div className="pt-4 border-t border-slate-800">
                  <p className="text-xs text-slate-400">
                    {copy.admissionSection.receipt.courseLabel}
                  </p>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    {selectedCourse.title[lang]}
                  </p>
                  <div className="mt-2 flex items-baseline justify-between text-sm">
                    <span className="text-slate-300">
                      {copy.admissionSection.receipt.netPayable}
                    </span>
                    <span className="font-mono font-semibold text-sky-400 tabular-nums">
                      {formatBDT(selectedCourse.discountedFee, lang)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Validated Admission Form OR Official Confirmation Card */}
          <div className="lg:col-span-7">
            {submission && submittedCourse ? (
              <div
                className="border border-slate-700 rounded-xl bg-[#0B132B] overflow-hidden shadow-lg"
                role="region"
                aria-label={copy.admissionSection.receipt.headerBadge}
              >
                <div className="bg-slate-900 border-b border-slate-800 text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-sky-400">
                      {copy.admissionSection.receipt.headerBadge}
                    </p>
                    <h3 className="font-display text-xl font-semibold mt-1 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{copy.admissionSection.receipt.title}</span>
                    </h3>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-xs text-slate-400 block">
                      {copy.admissionSection.receipt.appIdLabel}
                    </span>
                    <span className="font-mono text-lg font-semibold text-sky-400 tabular-nums">
                      {submission.applicationId}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {copy.admissionSection.receipt.subtitle}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm border-y border-slate-800 py-5">
                    <div>
                      <dt className="text-xs text-slate-400">
                        {copy.admissionSection.receipt.studentLabel}
                      </dt>
                      <dd className="font-semibold text-white mt-0.5">
                        {submission.studentName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">
                        {copy.admissionSection.receipt.dateLabel}
                      </dt>
                      <dd className="font-medium text-slate-200 mt-0.5 tabular-nums">
                        {submission.submittedAt}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">
                        {copy.admissionSection.receipt.mobileLabel}
                      </dt>
                      <dd className="font-mono font-medium text-white mt-0.5 tabular-nums">
                        {submission.mobile}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">
                        {copy.admissionSection.receipt.guardianLabel}
                      </dt>
                      <dd className="font-mono font-medium text-slate-200 mt-0.5 tabular-nums">
                        {submission.guardianMobile || '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">
                        {copy.admissionSection.receipt.courseLabel}
                      </dt>
                      <dd className="font-semibold text-white mt-0.5">
                        {submittedCourse.title[lang]}{' '}
                        <span className="font-mono text-xs text-slate-400">
                          ({submittedCourse.code})
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">
                        {copy.admissionSection.receipt.modeLabel} /{' '}
                        {copy.admissionSection.receipt.batchLabel}
                      </dt>
                      <dd className="font-medium text-white mt-0.5">
                        {submission.mode} · {submission.batchTime}
                      </dd>
                    </div>
                  </dl>

                  {/* Fee Summary */}
                  <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 space-y-2 text-sm">
                    <h4 className="text-xs font-semibold text-slate-300 mb-2">
                      {copy.admissionSection.receipt.feeSummaryTitle}
                    </h4>
                    <div className="flex justify-between text-slate-300">
                      <span>{copy.admissionSection.receipt.regularFee}</span>
                      <span className="font-mono tabular-nums">
                        {formatBDT(submittedCourse.regularFee, lang)}
                      </span>
                    </div>
                    <div className="flex justify-between text-emerald-400">
                      <span>{copy.admissionSection.receipt.scholarshipDiscount}</span>
                      <span className="font-mono tabular-nums">
                        -{' '}
                        {formatBDT(
                          submittedCourse.regularFee - submittedCourse.discountedFee,
                          lang
                        )}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-slate-800 flex justify-between font-semibold text-white text-base">
                      <span>{copy.admissionSection.receipt.netPayable}</span>
                      <span className="font-mono text-sky-400 tabular-nums">
                        {formatBDT(submittedCourse.discountedFee, lang)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyDetails}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        {copied
                          ? copy.admissionSection.receipt.copiedButton
                          : copy.admissionSection.receipt.copyButton}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetRegistration}
                      className="px-4 py-2.5 text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                    >
                      {copy.admissionSection.receipt.newRegistrationButton}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-slate-800 rounded-xl p-6 sm:p-8 bg-[#0B132B] space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Student Name */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="admission-student-name"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      {copy.admissionSection.form.studentName}
                    </label>
                    <input
                      id="admission-student-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        if (errors.studentName) {
                          setErrors((prev) => ({ ...prev, studentName: undefined }));
                        }
                      }}
                      placeholder={copy.admissionSection.form.studentNamePlaceholder}
                      aria-invalid={Boolean(errors.studentName)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-slate-900 border rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                        errors.studentName
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-slate-700 focus:border-sky-400 focus:ring-sky-400/20'
                      }`}
                    />
                    {errors.studentName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.studentName}
                      </p>
                    )}
                  </div>

                  {/* Student Mobile */}
                  <div>
                    <label
                      htmlFor="admission-mobile"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      {copy.admissionSection.form.mobile}
                    </label>
                    <input
                      id="admission-mobile"
                      type="tel"
                      inputMode="tel"
                      value={mobile}
                      onChange={(e) => {
                        setMobile(e.target.value);
                        if (errors.mobile) {
                          setErrors((prev) => ({ ...prev, mobile: undefined }));
                        }
                      }}
                      placeholder={copy.admissionSection.form.mobilePlaceholder}
                      aria-invalid={Boolean(errors.mobile)}
                      className={`w-full px-3.5 py-2.5 text-sm font-mono bg-slate-900 border rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                        errors.mobile
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-slate-700 focus:border-sky-400 focus:ring-sky-400/20'
                      }`}
                    />
                    {errors.mobile ? (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.mobile}
                      </p>
                    ) : (
                      <p className="mt-1 text-xs text-slate-400">
                        {copy.admissionSection.form.mobileHint}
                      </p>
                    )}
                  </div>

                  {/* Guardian Mobile */}
                  <div>
                    <label
                      htmlFor="admission-guardian-mobile"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      {copy.admissionSection.form.guardianMobile}
                    </label>
                    <input
                      id="admission-guardian-mobile"
                      type="tel"
                      inputMode="tel"
                      value={guardianMobile}
                      onChange={(e) => {
                        setGuardianMobile(e.target.value);
                        if (errors.guardianMobile) {
                          setErrors((prev) => ({ ...prev, guardianMobile: undefined }));
                        }
                      }}
                      placeholder={copy.admissionSection.form.guardianPlaceholder}
                      aria-invalid={Boolean(errors.guardianMobile)}
                      className={`w-full px-3.5 py-2.5 text-sm font-mono bg-slate-900 border rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                        errors.guardianMobile
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-slate-700 focus:border-sky-400 focus:ring-sky-400/20'
                      }`}
                    />
                    {errors.guardianMobile && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.guardianMobile}
                      </p>
                    )}
                  </div>

                  {/* Selected Course */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="admission-course"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      {copy.admissionSection.form.selectedCourse}
                    </label>
                    <select
                      id="admission-course"
                      value={courseId}
                      onChange={(e) => {
                        const nextId = e.target.value;
                        setCourseId(nextId);
                        setBatchTime('');
                        if (errors.courseId) {
                          setErrors((prev) => ({ ...prev, courseId: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.courseId)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-2 ${
                        errors.courseId
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-slate-700 focus:border-sky-400 focus:ring-sky-400/20'
                      }`}
                    >
                      <option value="">{copy.admissionSection.form.selectCourseOption}</option>
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title[lang]} ({formatBDT(c.discountedFee, lang)})
                        </option>
                      ))}
                    </select>
                    {errors.courseId && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.courseId}
                      </p>
                    )}
                  </div>

                  {/* Preferred Learning Mode */}
                  <div>
                    <span className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {copy.admissionSection.form.preferredMode}
                    </span>
                    <div
                      className="grid grid-cols-2 gap-2 p-1 bg-slate-900 border border-slate-700 rounded-lg"
                      role="group"
                      aria-label={copy.admissionSection.form.preferredMode}
                    >
                      <button
                        type="button"
                        onClick={() => setMode('Online')}
                        className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          mode === 'Online'
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {copy.admissionSection.form.modeOnline}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMode('Campus')}
                        className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          mode === 'Campus'
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {copy.admissionSection.form.modeCampus}
                      </button>
                    </div>
                  </div>

                  {/* Preferred Batch Time */}
                  <div>
                    <label
                      htmlFor="admission-batch-time"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      {copy.admissionSection.form.batchTime}
                    </label>
                    <select
                      id="admission-batch-time"
                      value={batchTime}
                      onChange={(e) => {
                        setBatchTime(e.target.value);
                        if (errors.batchTime) {
                          setErrors((prev) => ({ ...prev, batchTime: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.batchTime)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-2 ${
                        errors.batchTime
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-slate-700 focus:border-sky-400 focus:ring-sky-400/20'
                      }`}
                    >
                      <option value="">{copy.admissionSection.form.selectBatchOption}</option>
                      {batchTimeOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {errors.batchTime && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.batchTime}
                      </p>
                    )}
                  </div>

                  {/* Notes */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="admission-notes"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      {copy.admissionSection.form.notes}
                    </label>
                    <textarea
                      id="admission-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={copy.admissionSection.form.notesPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-900 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                  >
                    {copy.admissionSection.form.submitButton}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
