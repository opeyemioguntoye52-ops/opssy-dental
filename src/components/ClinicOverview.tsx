import { ShieldCheck, Clock, MapPin } from 'lucide-react';
import { CLINIC_ASSETS } from '../data/clinicData';
import { ClinicalImage } from './ClinicalImage';

export function ClinicOverview() {
  return (
    <section className="bg-white">
      {/* Centered Approach Statement matching reference */}
      <div className="max-w-[920px] mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-16 sm:pb-20 text-center">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#687893]">
          Our Approach
        </p>
        <h2 className="mt-4 text-[clamp(1.5rem,2.7vw,2.2rem)] font-semibold tracking-[-0.025em] leading-[1.32] text-[#0D1F3C]">
          We combine <span className="text-[#1463E0]">diagnostic clarity</span> with calm,
          unhurried appointments across dentistry and skin health.
        </h2>
      </div>

      {/* Why Choose Us / Clinic Overview Bento Grid matching reference */}
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pb-20 sm:pb-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="flex items-center gap-3 text-[12.5px] font-medium text-[#51627E] mb-3">
              <span className="w-6 h-px bg-[#1463E0]" aria-hidden="true" />
              <span>Clinic Standards</span>
            </div>
            <h2 className="text-[clamp(2rem,3.6vw,2.95rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#0D1F3C]">
              Measured Care,
              <span className="block text-[#1463E0]">Lasting Results</span>
            </h2>
          </div>
          <p className="text-[15px] leading-[1.65] text-[#4A5A75] max-w-[390px]">
            Patients visit us for straightforward assessments, sealed instrument sterilization, and
            written treatment estimates with no pressure to rush decisions.
          </p>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Column 1: Locations + Deep Navy Sterilization Card */}
          <div className="md:col-span-4 flex flex-col gap-5">
            <div className="flex-1 rounded-[24px] bg-[#F2F6FC] border border-[#E2EAF5] p-6 sm:p-7 flex flex-col justify-between min-h-[210px]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[15px] font-semibold text-[#0D1F3C]">Lagos Locations</p>
                  <MapPin className="w-5 h-5 text-[#1463E0] stroke-[1.8]" aria-hidden="true" />
                </div>
                <p className="mt-2 text-[32px] font-bold tracking-[-0.03em] text-[#1463E0] tabular-nums leading-none">
                  3 Clinics
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE5F2] space-y-1.5 text-[13.5px] text-[#3B4C66]">
                <p className="font-medium text-[#0D1F3C]">Victoria Island · Lekki Phase 1 · Ikeja GRA</p>
                <p className="text-[#5A6B86]">Reserved parking and step-free or lift access at every suite.</p>
              </div>
            </div>

            <div className="flex-1 rounded-[24px] bg-[#08244D] p-6 sm:p-7 flex flex-col justify-between min-h-[210px] text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[32px] font-bold tracking-[-0.03em] leading-none tabular-nums">
                    Class-B
                  </p>
                  <p className="mt-2 text-[14.5px] font-medium text-[#BFD5F8]">
                    Autoclave Sterilization
                  </p>
                </div>
                <span className="w-11 h-11 rounded-2xl bg-white/10 inline-flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#8FB9F8] stroke-[1.8]" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-6 text-[13.5px] leading-[1.6] text-[#CBD9EE]">
                Individually pouched instruments opened chairside alongside single-use tips, gloves,
                and needle cartridges for every dental and skin session.
              </p>
            </div>
          </div>

          {/* Column 2: Tall Clinical Photography Center */}
          <div className="md:col-span-4 rounded-[24px] overflow-hidden border border-[#E2EAF5] bg-[#EEF4FC] min-h-[360px] md:min-h-[440px]">
            <ClinicalImage
              src={CLINIC_ASSETS.bentoCenter}
              alt="Clinician gently caring for a smiling patient in a bright blue-and-white suite"
              objectPosition="center 22%"
              className="w-full h-full"
            />
          </div>

          {/* Column 3: Skyline Suite Photo + Appointment Standard Card */}
          <div className="md:col-span-4 flex flex-col gap-5">
            <div className="flex-1 rounded-[24px] overflow-hidden border border-[#E2EAF5] bg-[#EEF4FC] min-h-[210px]">
              <ClinicalImage
                src={CLINIC_ASSETS.bentoSkyline}
                alt="Daylight consultation room overlooking Lagos with calm patient briefing"
                objectPosition="center 32%"
                className="w-full h-full"
              />
            </div>

            <div className="flex-1 rounded-[24px] bg-[#F2F6FC] border border-[#E2EAF5] p-6 sm:p-7 flex flex-col justify-between min-h-[210px]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[15px] font-semibold text-[#0D1F3C]">Unhurried Appointments</p>
                  <Clock className="w-5 h-5 text-[#1463E0] stroke-[1.8]" aria-hidden="true" />
                </div>
                <p className="mt-2 text-[32px] font-bold tracking-[-0.03em] text-[#1463E0] tabular-nums leading-none">
                  45–90 min
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE5F2] space-y-1.5 text-[13.5px] text-[#3B4C66]">
                <p className="font-medium text-[#0D1F3C]">Open Mon – Sat across Lagos</p>
                <p className="text-[#5A6B86]">Same-day emergency triage slots kept open each morning.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
