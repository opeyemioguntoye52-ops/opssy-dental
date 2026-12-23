import { ArrowRight, CalendarDays, MessageCircle, MapPin, Stethoscope } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO, buildWhatsAppLink } from '../data/clinicData';
import { ClinicalImage } from './ClinicalImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const whatsappUrl = buildWhatsAppLink(
    'Hello opssy dental & skins, I would like to inquire about an appointment at your Lagos clinic.'
  );

  return (
    <section id="top" className="bg-white pt-2 sm:pt-4">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] bg-[#EEF3FB] border border-[#E1E9F5] min-h-[540px] lg:min-h-[600px] flex flex-col justify-between">
          {/* Right-side architectural clinical room photograph blended seamlessly into canvas */}
          <div className="absolute inset-0">
            <ClinicalImage
              src={CLINIC_ASSETS.heroSuite}
              alt="Sunlit dental treatment suite at opssy dental & skins with reclining chair and diagnostic monitor"
              loading="eager"
              objectPosition="68% 48%"
              className="w-full h-full object-right"
            />
            {/* Crisp left-to-right ice-white scrim preserving text contrast like the reference hero */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(92deg, rgba(242,246,252,0.97) 0%, rgba(242,246,252,0.94) 38%, rgba(242,246,252,0.68) 60%, rgba(242,246,252,0.16) 84%, rgba(242,246,252,0.06) 100%)',
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F2F6FC]/95 via-[#F2F6FC]/45 to-transparent lg:hidden"
              aria-hidden="true"
            />
          </div>

          {/* Main hero foreground */}
          <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 lg:pt-20 pb-8 lg:pb-12">
            {/* Left Copy Anchor */}
            <div className="lg:col-span-7 max-w-[600px]">
              <h1 className="text-[clamp(2.65rem,5.2vw,4.35rem)] font-bold tracking-[-0.035em] leading-[1.02] text-[#0D1F3C]">
                Clinical Precision
                <span className="block text-[#1463E0] mt-1">Dental &amp; Skin Care</span>
              </h1>

              <p className="mt-5 sm:mt-6 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#3B4C66] max-w-[440px]">
                Calm, unhurried dentistry and melanin-safe skin treatments across Victoria Island,
                Lekki Phase 1, and Ikeja GRA. Every visit starts with a thorough exam and clear Naira pricing.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="group inline-flex items-center gap-3 h-[52px] pl-6 pr-2 rounded-full bg-[#1463E0] hover:bg-[#0E4FB8] text-white text-[14.5px] font-semibold tracking-[-0.01em] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1463E0]"
                >
                  <span>Request Appointment</span>
                  <span className="w-9 h-9 rounded-full bg-white text-[#1463E0] inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                  </span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 h-[52px] px-5 rounded-full bg-white/95 hover:bg-white border border-[#D4DFEE] text-[#08244D] text-[14.5px] font-semibold tracking-[-0.01em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1463E0]"
                >
                  <MessageCircle className="w-4 h-4 text-[#1463E0]" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>

            {/* Bottom-Right Twin Action Tiles matching the reference image */}
            <div className="lg:col-span-5 flex items-end lg:justify-end">
              <div className="grid grid-cols-2 gap-3 w-full max-w-[300px]">
                <a
                  href="#treatments"
                  className="group bg-white hover:bg-[#FAFBFD] border border-[#DCE5F2] rounded-[20px] p-4 sm:p-5 h-[126px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1463E0]"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#EEF4FC] text-[#1463E0] inline-flex items-center justify-center">
                    <Stethoscope className="w-[18px] h-[18px] stroke-[1.9]" />
                  </span>
                  <div className="flex items-end justify-between gap-2">
                    <span className="text-[14px] font-semibold text-[#08244D] leading-snug">
                      Our
                      <br />
                      Services
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#1463E0] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </a>

                <button
                  type="button"
                  onClick={onBookClick}
                  className="group bg-[#1463E0] hover:bg-[#0E4FB8] rounded-[20px] p-4 sm:p-5 h-[126px] flex flex-col justify-between text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08244D]"
                >
                  <span className="w-9 h-9 rounded-xl bg-white/15 text-white inline-flex items-center justify-center">
                    <CalendarDays className="w-[18px] h-[18px] stroke-[1.9]" />
                  </span>
                  <div className="flex items-end justify-between gap-2">
                    <span className="text-[14px] font-semibold text-white leading-snug">
                      Book
                      <br />
                      Visit
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/90 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Subtle baseline metadata row matching reference */}
          <div className="relative z-10 border-t border-[#DCE5F2]/80 bg-white/80 backdrop-blur-[2px] px-6 sm:px-10 lg:px-14 py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[12.5px] font-medium text-[#51627E]">
            <span className="tabular-nums">{CLINIC_INFO.handle}</span>
            <span className="hidden sm:inline">{CLINIC_INFO.locationsShort}</span>
            <span className="inline-flex items-center gap-1.5 text-[#08244D]">
              <MapPin className="w-3.5 h-3.5 text-[#1463E0]" aria-hidden="true" />
              <span>Lagos, Nigeria</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
