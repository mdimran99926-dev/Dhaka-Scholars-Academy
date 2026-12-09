export function HeroClassroomIllustration() {
  return (
    <svg
      viewBox="0 0 640 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[600px] h-auto mx-auto"
      role="img"
      aria-label="Live online classroom illustration"
    >
      {/* Subtle Backdrop Blob */}
      <ellipse cx="320" cy="200" rx="235" ry="145" fill="#1E293B" fillOpacity="0.6" />
      <circle cx="155" cy="95" r="5" fill="#64748B" />
      <circle cx="135" cy="112" r="3" fill="#475569" />
      <circle cx="485" cy="78" r="6" fill="#64748B" />
      <circle cx="508" cy="96" r="3.5" fill="#475569" />

      {/* Floor Shadow */}
      <ellipse cx="215" cy="342" rx="115" ry="10" fill="#0F172A" />
      <ellipse cx="470" cy="342" rx="70" ry="9" fill="#0F172A" />

      {/* Monitor Stand & Frame */}
      <rect x="335" y="275" width="76" height="48" rx="4" fill="#CBD5E1" />
      <rect x="295" y="318" width="156" height="14" rx="7" fill="#E2E8F0" />
      <rect x="235" y="96" width="276" height="186" rx="14" fill="#334155" stroke="#475569" strokeWidth="3" />
      <rect x="247" y="108" width="252" height="162" rx="8" fill="#F8FAFC" />

      {/* Screen Window Top Bar */}
      <rect x="247" y="108" width="252" height="22" rx="8" fill="#E2E8F0" />
      <circle cx="470" cy="119" r="3.5" fill="#3B82F6" />
      <circle cx="481" cy="119" r="3.5" fill="#EF4444" />
      <circle cx="459" cy="119" r="3.5" fill="#10B981" />

      {/* Instructor inside Monitor */}
      <rect x="267" y="140" width="212" height="114" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
      {/* Board Lines */}
      <rect x="278" y="156" width="44" height="5" rx="2.5" fill="#CBD5E1" />
      <rect x="278" y="168" width="56" height="5" rx="2.5" fill="#E2E8F0" />
      <rect x="424" y="156" width="44" height="5" rx="2.5" fill="#CBD5E1" />
      <rect x="414" y="168" width="54" height="5" rx="2.5" fill="#E2E8F0" />

      {/* Instructor Figure */}
      <path d="M342 232C342 204 358 190 374 190C390 190 406 204 406 232H342Z" fill="#F59E0B" />
      <path d="M369 192L374 232L379 192H369Z" fill="#1E293B" />
      <circle cx="374" cy="170" r="17" fill="#FDBA74" />
      <path d="M357 166C358 153 368 148 377 149C386 150 391 157 391 165C384 160 367 160 357 166Z" fill="#1E293B" />
      {/* Pointer Stick */}
      <line x1="344" y1="210" x2="314" y2="162" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />

      {/* Video Player Controls Bar */}
      <rect x="267" y="232" width="212" height="22" fill="#1E293B" />
      <rect x="267" y="230" width="132" height="3" fill="#EF4444" />
      <polygon points="282,238 282,248 290,243" fill="#FFFFFF" />
      <rect x="300" y="239" width="3" height="8" fill="#FFFFFF" />
      <rect x="305" y="239" width="3" height="8" fill="#FFFFFF" />
      <text x="444" y="223" fill="#EF4444" fontSize="11" fontWeight="700" fontFamily="sans-serif">
        LIVE
      </text>

      {/* Wall Clock */}
      <circle cx="215" cy="95" r="21" fill="#0EA5E9" />
      <circle cx="215" cy="95" r="16" fill="#FFFFFF" />
      <line x1="215" y1="95" x2="215" y2="85" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="215" y1="95" x2="223" y2="95" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" />

      {/* Student Chair & Desk */}
      <rect x="106" y="230" width="150" height="12" rx="4" fill="#10B981" />
      <rect x="122" y="242" width="10" height="96" fill="#059669" />
      <rect x="228" y="242" width="10" height="96" fill="#059669" />
      <rect x="128" y="268" width="106" height="8" fill="#047857" />

      {/* Student Figure */}
      <path d="M126 244H178L192 318H172L162 268H126V244Z" fill="#334155" />
      <path d="M138 175C138 164 148 158 158 160L174 202H138V175Z" fill="#2563EB" />
      <circle cx="164" cy="144" r="15" fill="#FDBA74" />
      <path d="M148 140C148 128 162 124 174 130C180 133 181 142 178 148C171 138 157 137 148 140Z" fill="#1E293B" />
      {/* Laptop */}
      <polygon points="186,230 226,230 236,192 198,192" fill="#334155" />
      <rect x="174" y="226" width="54" height="5" rx="2" fill="#E2E8F0" />
      <circle cx="212" cy="211" r="5" fill="#F59E0B" />

      {/* Plant Pot on Stool */}
      <rect x="462" y="266" width="56" height="8" rx="3" fill="#475569" />
      <line x1="472" y1="274" x2="462" y2="338" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
      <line x1="508" y1="274" x2="518" y2="338" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
      <polygon points="473,234 507,234 502,266 478,266" fill="#2563EB" />
      <ellipse cx="480" cy="210" rx="10" ry="20" transform="rotate(-18 480 210)" fill="#10B981" />
      <ellipse cx="498" cy="206" rx="10" ry="22" transform="rotate(14 498 206)" fill="#22C55E" />
      <ellipse cx="489" cy="192" rx="9" ry="20" fill="#34D399" />
    </svg>
  );
}

export function SpecialtiesIllustration() {
  return (
    <svg
      viewBox="0 0 560 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[500px] h-auto mx-auto"
      role="img"
      aria-label="Structured learning workspace illustration"
    >
      <ellipse cx="280" cy="168" rx="210" ry="126" fill="#0F172A" stroke="#1E293B" strokeWidth="1.5" />
      {/* Card / Pen Tool Box */}
      <rect x="90" y="70" width="94" height="94" rx="14" fill="#F9A8D4" />
      <rect x="108" y="88" width="94" height="94" rx="12" stroke="#334155" strokeWidth="1.5" />
      <path d="M134 152L152 114L170 152H134Z" fill="#FCD34D" stroke="#0F172A" strokeWidth="2" />
      <rect x="145" y="106" width="14" height="14" rx="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

      {/* Browser / LMS Card */}
      <rect x="235" y="80" width="190" height="128" rx="10" fill="#FFFFFF" />
      <rect x="235" y="80" width="190" height="24" rx="10" fill="#1E293B" />
      <circle cx="252" cy="92" r="4" fill="#F8FAFC" />
      <circle cx="266" cy="92" r="4" fill="#FBBF24" />
      <circle cx="280" cy="92" r="4" fill="#38BDF8" />
      <rect x="255" y="120" width="84" height="6" rx="3" fill="#CBD5E1" />
      <rect x="255" y="136" width="120" height="6" rx="3" fill="#E2E8F0" />
      <rect x="255" y="152" width="102" height="6" rx="3" fill="#E2E8F0" />

      {/* Desk & Learner */}
      <rect x="135" y="176" width="76" height="58" rx="6" fill="#FDE68A" stroke="#0F172A" strokeWidth="2" />
      <rect x="142" y="184" width="62" height="42" rx="4" fill="#FFFFFF" />
      <path d="M224 238C224 202 246 184 274 184C302 184 324 202 324 238H224Z" fill="#1E3A5F" />
      <circle cx="272" cy="158" r="16" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
      <path d="M256 156C257 142 272 138 286 146C292 150 292 162 288 166C282 154 266 152 256 156Z" fill="#0F172A" />

      {/* Accent Leaves */}
      <ellipse cx="386" cy="196" rx="16" ry="38" fill="#FDE68A" />
      <ellipse cx="412" cy="204" rx="14" ry="32" fill="#FDBA74" />
      <rect x="380" y="230" width="40" height="22" rx="4" fill="#0F172A" />
      <rect x="128" y="250" width="286" height="10" rx="5" fill="#78350F" />
    </svg>
  );
}

export function StepOneIllustration() {
  return (
    <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[320px] h-auto mx-auto">
      <path d="M55 186C55 110 110 56 180 56C250 56 305 110 305 186" stroke="#1E293B" strokeWidth="2" />
      <path d="M84 186C84 128 126 86 180 86C234 86 276 128 276 186" stroke="#334155" strokeWidth="1.5" />
      {/* Subject Badges */}
      <rect x="64" y="102" width="32" height="36" rx="6" fill="#EA580C" />
      <text x="80" y="125" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="monospace">
        01
      </text>
      <circle cx="280" cy="108" r="18" fill="#3B82F6" />
      <text x="280" y="113" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="monospace">
        A+
      </text>
      {/* Student & Laptop */}
      <path d="M132 186C132 146 154 126 180 126C206 126 228 146 228 186H132Z" fill="#2563EB" />
      <circle cx="180" cy="96" r="22" fill="#F8FAFC" />
      <path d="M158 92C160 76 178 72 195 78C203 82 204 94 200 100C192 86 170 86 158 92Z" fill="#0F172A" />
      <path d="M153 96C153 79 165 68 180 68C195 68 207 79 207 96" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
      <rect x="136" y="142" width="88" height="52" rx="6" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
      <circle cx="180" cy="168" r="7" fill="#E2E8F0" />
      <ellipse cx="180" cy="196" rx="140" ry="12" fill="#E2E8F0" fillOpacity="0.9" />
    </svg>
  );
}

export function StepTwoIllustration() {
  return (
    <svg viewBox="0 0 380 230" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[340px] h-auto mx-auto">
      <ellipse cx="190" cy="126" rx="160" ry="88" fill="#BAE6FD" fillOpacity="0.95" />
      <rect x="115" y="42" width="142" height="96" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
      <rect x="128" y="58" width="56" height="8" rx="4" fill="#38BDF8" />
      <rect x="128" y="74" width="112" height="6" rx="3" fill="#CBD5E1" />
      <rect x="128" y="88" width="96" height="6" rx="3" fill="#E2E8F0" />
      <rect x="220" y="64" width="92" height="62" rx="8" fill="#4F46E5" />
      <text x="266" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="monospace">
        &lt;/&gt;
      </text>
      {/* Two Learners */}
      <circle cx="136" cy="116" r="16" fill="#FDBA74" />
      <path d="M112 184C112 152 124 138 138 138C152 138 164 152 164 184H112Z" fill="#2563EB" />
      <circle cx="204" cy="124" r="15" fill="#FDBA74" />
      <path d="M180 184C180 154 192 142 204 142C216 142 228 154 228 184H180Z" fill="#EA580C" />
      <rect x="88" y="176" width="204" height="12" rx="6" fill="#1E293B" />
    </svg>
  );
}

export function StepThreeIllustration() {
  return (
    <svg viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[320px] h-auto mx-auto">
      <circle cx="180" cy="126" r="92" fill="#334155" fillOpacity="0.55" />
      <circle cx="180" cy="126" r="72" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.5" />
      {/* Floating Book & Idea Bulb */}
      <rect x="74" y="42" width="44" height="32" rx="4" transform="rotate(-12 74 42)" fill="#F8FAFC" stroke="#F59E0B" strokeWidth="2.5" />
      <circle cx="180" cy="46" r="16" fill="#38BDF8" />
      <path d="M174 52H186M180 38V48" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      {/* Gear */}
      <circle cx="272" cy="74" r="24" fill="#64748B" />
      <circle cx="272" cy="74" r="10" fill="#04091A" />
      {/* Thinking Person with Laptop */}
      <path d="M148 168C148 134 162 118 180 118C198 118 212 134 212 168H148Z" fill="#FFFFFF" />
      <circle cx="180" cy="96" r="14" fill="#FB923C" />
      <rect x="148" y="148" width="64" height="40" rx="4" fill="#CBD5E1" />
      <path d="M132 192H228" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function StepFourIllustration() {
  return (
    <svg viewBox="0 0 380 230" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[340px] h-auto mx-auto">
      <ellipse cx="195" cy="124" rx="150" ry="90" fill="#1E293B" fillOpacity="0.65" />
      {/* Bookshelf */}
      <rect x="74" y="64" width="84" height="128" rx="4" fill="#E2E8F0" />
      <rect x="82" y="74" width="68" height="34" fill="#FFFFFF" />
      <rect x="82" y="116" width="68" height="34" fill="#FFFFFF" />
      <rect x="90" y="84" width="10" height="24" fill="#10B981" />
      <rect x="104" y="84" width="10" height="24" fill="#059669" />
      <rect x="90" y="126" width="10" height="24" fill="#10B981" />
      <rect x="104" y="126" width="10" height="24" fill="#059669" />
      {/* Desk & Developer/Scholar */}
      <circle cx="242" cy="112" r="15" fill="#FDBA74" />
      <path d="M218 164C218 138 228 128 242 128C256 128 266 138 266 164H218Z" fill="#34D399" />
      <rect x="180" y="160" width="120" height="8" rx="4" fill="#CBD5E1" />
      {/* Skill Tags */}
      <rect x="268" y="48" width="54" height="24" rx="5" fill="#334155" />
      <text x="295" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
        HSC
      </text>
      <rect x="192" y="76" width="46" height="24" rx="5" fill="#FACC15" />
      <text x="215" y="92" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700" fontFamily="monospace">
        BUET
      </text>
      <rect x="284" y="102" width="56" height="24" rx="5" fill="#4ADE80" />
      <text x="312" y="118" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700" fontFamily="monospace">
        IELTS
      </text>
    </svg>
  );
}
