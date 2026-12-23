import { Mail, MapPin, MessageCircle, Phone, AlertCircle } from 'lucide-react';
import { CLINIC_BRANCHES, CLINIC_INFO, buildWhatsAppLink } from '../data/clinicData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onBookClick: () => void;
}

export function Footer({ onBookClick }: FooterProps) {
  const whatsappUrl = buildWhatsAppLink(
    'Hello opssy dental & skins, I would like clinic directions or appointment guidance.'
  );

  return (
    <footer className="bg-[#071A36] text-white pt-16 sm:pt-20 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Top Multi-Column Clinic Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/12">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark inverted />
            <p className="text-[14px] leading-[1.68] text-[#B8CAE4] max-w-[320px]">
              Dentistry and melanin-safe skin aesthetics across three Lagos suites. Transparent
              consultation-first care with Class-B sterilization standards.
            </p>

            <div className="space-y-2.5 text-[14px]">
              <a
                href={CLINIC_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white hover:text-[#9EC1F8] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#69A2F8] shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CLINIC_INFO.emailHref}
                className="flex items-center gap-2.5 text-white hover:text-[#9EC1F8] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#69A2F8] shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.email}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white hover:text-[#9EC1F8] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#69A2F8] shrink-0" aria-hidden="true" />
                <span>WhatsApp Desk ({CLINIC_INFO.phoneDisplay})</span>
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBookClick}
                className="h-[44px] px-6 rounded-full bg-[#1463E0] hover:bg-[#1E72F2] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                Book Consultation
              </button>
            </div>
          </div>

          {/* 3 Lagos Branch Addresses & Hours */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-7">
            {CLINIC_BRANCHES.map((branch) => (
              <div key={branch.name} className="space-y-3">
                <h3 className="text-[14px] font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#69A2F8] shrink-0" aria-hidden="true" />
                  <span>{branch.name}</span>
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-[#CBD9EE]">
                  {branch.streetAddress}
                </p>
                <p className="text-[12.5px] leading-[1.55] text-[#8DA6CA]">
                  {branch.landmark}
                </p>
                <div className="pt-2 border-t border-white/10 space-y-1 text-[12.5px] text-[#B8CAE4] tabular-nums">
                  <p>{branch.weekdayHours}</p>
                  <p className="text-white font-medium">{branch.saturdayHours}</p>
                </div>
                <p className="text-[12px] text-[#8DA6CA]">{branch.accessNote}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Guidance + Navigation */}
        <div className="py-7 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10">
          <div className="flex items-start gap-3 max-w-[660px]">
            <AlertCircle className="w-4 h-4 text-[#69A2F8] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[13px] leading-[1.6] text-[#B8CAE4]">
              <span className="font-semibold text-white">Emergency &amp; After-Hours: </span>
              {CLINIC_INFO.emergencyNote}
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-5 text-[13px] text-[#B8CAE4]" aria-label="Footer navigation">
            <a href="#treatments" className="hover:text-white transition-colors">
              Treatments
            </a>
            <a href="#specialists" className="hover:text-white transition-colors">
              Specialists
            </a>
            <a href="#patient-guide" className="hover:text-white transition-colors">
              Patient Guide
            </a>
            <a href="#insurance" className="hover:text-white transition-colors">
              Insurance &amp; Fees
            </a>
          </nav>
        </div>

        {/* Architectural Display Wordmark echoing the reference footer */}
        <div className="pt-8 pb-4 select-none" aria-hidden="true">
          <p className="text-[clamp(2.6rem,9.8vw,8.4rem)] font-extrabold tracking-[-0.045em] leading-[0.88] text-[#EDF3FC]/95 whitespace-nowrap">
            OPSSY DENTAL
          </p>
        </div>

        <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#8DA6CA]">
          <p>© {new Date().getFullYear()} opssy dental &amp; skins · Lagos, Nigeria</p>
          <p>Demo clinic website · Street numbers illustrative before launch</p>
        </div>
      </div>
    </footer>
  );
}
