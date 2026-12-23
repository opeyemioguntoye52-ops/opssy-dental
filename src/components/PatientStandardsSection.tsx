import { useState } from 'react';
import {
  ChevronDown,
  ClipboardCheck,
  CreditCard,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CLINIC_ASSETS, FEE_FAQS, PATIENT_STANDARDS } from '../data/clinicData';
import { ClinicalImage } from './ClinicalImage';

const STANDARD_ICONS = {
  sterilize: ShieldCheck,
  intake: ClipboardCheck,
  prep: Sparkles,
  payment: CreditCard,
};

export function PatientStandardsSection() {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Before Your Visit Checklist — mirrors reference "Your Trusted Partner" 4-column band */}
        <div id="patient-guide" className="scroll-mt-[88px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 text-[12.5px] font-medium text-[#51627E] mb-3">
                <span className="w-6 h-px bg-[#1463E0]" aria-hidden="true" />
                <span>Before Your Visit</span>
              </div>
              <h2 className="text-[clamp(2rem,3.4vw,2.85rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#0D1F3C]">
                Preparation &amp; Clinical
                <span className="block text-[#1463E0]">Standards</span>
              </h2>
            </div>
            <p className="text-[15px] leading-[1.65] text-[#4A5A75] max-w-[400px]">
              Simple practical guidelines covering sterilization, intake documents, pre-treatment
              precautions, and billing so your appointment runs calmly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PATIENT_STANDARDS.map((item) => {
              const Icon = STANDARD_ICONS[item.iconKey];
              return (
                <article
                  key={item.id}
                  className="rounded-[22px] bg-[#F6F9FE] border border-[#E1E9F5] p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="w-10 h-10 rounded-xl bg-white border border-[#DCE5F2] text-[#1463E0] inline-flex items-center justify-center">
                      <Icon className="w-[18px] h-[18px] stroke-[1.9]" aria-hidden="true" />
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#687893] tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#0D1F3C]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.58] text-[#4A5A75]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-[#DCE5F2] space-y-2.5 text-[13px] leading-[1.5] text-[#3B4C66]">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#1463E0] mt-[7px] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        {/* Editorial Spotlight Band matching reference "Patient Stories" wide split card */}
        <div
          id="insurance"
          className="mt-16 sm:mt-20 rounded-[26px] bg-[#F2F6FC] border border-[#E1E9F5] p-6 sm:p-10 lg:p-12 scroll-mt-[88px]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Side: Clear policy statement + suite photo */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 text-[12.5px] font-medium text-[#51627E] mb-3">
                  <span className="w-6 h-px bg-[#1463E0]" aria-hidden="true" />
                  <span>Insurance &amp; Fees</span>
                </div>
                <h2 className="text-[clamp(1.65rem,2.6vw,2.2rem)] font-bold tracking-[-0.025em] leading-[1.18] text-[#0D1F3C]">
                  Transparent quotes before any{' '}
                  <span className="text-[#1463E0]">treatment begins.</span>
                </h2>
                <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[#4A5A75]">
                  Every first consultation includes a written Naira breakdown distinguishing
                  HMO-eligible dental care from elective cosmetic or skin procedures.
                </p>
              </div>

              <div className="rounded-[20px] overflow-hidden border border-[#DCE5F2] h-[210px] bg-white">
                <ClinicalImage
                  src={CLINIC_ASSETS.whiteningComfort}
                  alt="Patient resting comfortably during supervised dental session at opssy dental & skins"
                  objectPosition="center 46%"
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* Right Side: Expandable Fee & HMO FAQ */}
            <div className="lg:col-span-7 bg-white rounded-[22px] border border-[#E1E9F5] divide-y divide-[#E8EEF7]">
              {FEE_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAFBFD] transition-colors"
                    >
                      <span className="text-[15px] font-semibold text-[#0D1F3C] leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#1463E0] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 text-[14px] leading-[1.68] text-[#4A5A75]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
