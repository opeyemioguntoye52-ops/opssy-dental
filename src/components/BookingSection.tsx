import { Mail, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, CareTrack, buildWhatsAppLink } from '../data/clinicData';
import { BookingForm } from './BookingForm';

interface BookingSectionProps {
  initialTrack?: CareTrack;
  initialNote?: string;
}

export function BookingSection({ initialTrack, initialNote }: BookingSectionProps) {
  const whatsappUrl = buildWhatsAppLink(
    'Hello opssy dental & skins, I would like to ask about available consultation times.'
  );

  return (
    <section
      id="book"
      className="bg-[#F2F6FC] border-t border-[#E2EAF5] py-20 sm:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context & Direct Desk Details */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-[12.5px] font-medium text-[#51627E] mb-3">
              <span className="w-6 h-px bg-[#1463E0]" aria-hidden="true" />
              <span>Appointments</span>
            </div>
            <h2 className="text-[clamp(2rem,3.4vw,2.85rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#0D1F3C]">
              Schedule Your
              <span className="block text-[#1463E0]">Consultation</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#4A5A75] max-w-[400px]">
              Choose your preferred Lagos clinic and time window. Our reception desk confirms every
              request directly and shares any preparation notes before your arrival.
            </p>

            <div className="mt-8 space-y-3 border-t border-[#DCE5F2] pt-7">
              <a
                href={CLINIC_INFO.phoneHref}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#E1E9F5] hover:border-[#1463E0]/50 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#EEF4FC] text-[#1463E0] inline-flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12px] text-[#5A6B86]">Direct Reception Line</p>
                  <p className="text-[15px] font-semibold text-[#0D1F3C] tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#E1E9F5] hover:border-[#1463E0]/50 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#EEF4FC] text-[#1463E0] inline-flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12px] text-[#5A6B86]">WhatsApp Appointment Desk</p>
                  <p className="text-[15px] font-semibold text-[#0D1F3C]">
                    Chat with front desk
                  </p>
                </div>
              </a>

              <a
                href={CLINIC_INFO.emailHref}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#E1E9F5] hover:border-[#1463E0]/50 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#EEF4FC] text-[#1463E0] inline-flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12px] text-[#5A6B86]">Email &amp; HMO Pre-Authorization</p>
                  <p className="text-[14.5px] font-semibold text-[#0D1F3C]">
                    {CLINIC_INFO.email}
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7 bg-white rounded-[26px] border border-[#E1E9F5] p-6 sm:p-9">
            <BookingForm initialTrack={initialTrack} initialNote={initialNote} />
          </div>
        </div>
      </div>
    </section>
  );
}
