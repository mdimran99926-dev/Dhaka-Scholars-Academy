import { Language } from '../types/academy';

interface WhatsAppFloatingButtonProps {
  lang: Language;
}

export function WhatsAppFloatingButton({ lang }: WhatsAppFloatingButtonProps) {
  const isBn = lang === 'bn';
  const message = isBn
    ? 'আসসালামু আলাইকুম, আমি ঢাকা স্কলার্স একাডেমির কোর্স ও ভর্তি সম্পর্কে জানতে চাই।'
    : 'Assalamu Alaikum, I would like to know about courses and admission at Dhaka Scholars Academy.';

  const whatsappUrl = `https://wa.me/8801711004820?text=${encodeURIComponent(message)}`;
  const label = isBn ? 'হোয়াটসঅ্যাপে যোগাযোগ করুন' : 'Chat on WhatsApp';

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className="group relative inline-flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-lg shadow-emerald-950/50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] animate-whatsapp-nudge"
      >
        {/* Periodic expanding ring ripple */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] pointer-events-none animate-whatsapp-ripple"
          aria-hidden="true"
        />

        {/* Hover / focus tooltip */}
        <span className="pointer-events-none hidden sm:block absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-[#0B132B] border border-slate-700 text-xs font-medium text-white whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all shadow-md">
          {label}
        </span>

        {/* Official WhatsApp SVG glyph */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative z-10 w-7 h-7 sm:w-8 sm:h-8"
          aria-hidden="true"
        >
          <path d="M16.002 3.2C8.943 3.2 3.2 8.943 3.2 16.002c0 2.257.59 4.46 1.71 6.4L3.09 29.04l6.8-1.784a12.74 12.74 0 0 0 6.112 1.558h.005c7.058 0 12.801-5.744 12.801-12.803 0-3.42-1.331-6.635-3.749-9.054A12.717 12.717 0 0 0 16.002 3.2zm7.466 18.21c-.315.887-1.833 1.696-2.553 1.804-.651.097-1.475.138-2.38-.15-.549-.174-1.253-.406-2.155-.795-3.792-1.637-6.269-5.457-6.458-5.71-.189-.252-1.541-2.05-1.541-3.911 0-1.86 1.003-2.774 1.359-3.153.356-.378.777-.473 1.036-.473.259 0 .518.003.744.014.239.012.559-.091.875.667.324.781 1.102 2.692 1.199 2.888.097.196.162.424.032.677-.13.252-.194.41-.389.63-.194.221-.409.493-.583.662-.194.193-.396.403-.17.791.227.389 1.008 1.662 2.164 2.693 1.486 1.325 2.74 1.736 3.129 1.93.389.195.616.162.842-.097.227-.26.972-1.134 1.231-1.523.259-.389.518-.324.875-.194.356.13 2.268 1.07 2.657 1.264.389.194.648.291.745.454.097.162.097.94-.218 1.827z" />
        </svg>
      </a>
    </div>
  );
}
