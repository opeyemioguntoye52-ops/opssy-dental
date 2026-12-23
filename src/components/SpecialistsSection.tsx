import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { SPECIALISTS, SpecialistProfile } from '../data/clinicData';
import { ClinicalImage } from './ClinicalImage';

interface SpecialistsSectionProps {
  onBookSpecialist: (specialist: SpecialistProfile) => void;
}

export function SpecialistsSection({ onBookSpecialist }: SpecialistsSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 310, behavior: 'smooth' });
  };

  return (
    <section
      id="specialists"
      className="bg-[#F2F6FC] border-y border-[#E2EAF5] py-20 sm:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="flex items-center gap-3 text-[12.5px] font-medium text-[#51627E] mb-3">
              <span className="w-6 h-px bg-[#1463E0]" aria-hidden="true" />
              <span>Clinical Team</span>
            </div>
            <h2 className="text-[clamp(2rem,3.4vw,2.85rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#0D1F3C]">
              Meet Our Dental &amp; Skin
              <span className="block text-[#1463E0]">Specialists</span>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#4A5A75] max-w-[460px]">
              Licensed Nigerian clinicians focused on conservative dentistry, gum stabilization, and
              melanin-safe clinical skin care.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 sm:pb-1">
            <button
              type="button"
              onClick={() => nudge(-1)}
              className="w-10 h-10 rounded-full bg-white border border-[#DCE5F2] text-[#08244D] hover:border-[#1463E0] hover:text-[#1463E0] inline-flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll specialists left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              className="w-10 h-10 rounded-full bg-white border border-[#DCE5F2] text-[#08244D] hover:border-[#1463E0] hover:text-[#1463E0] inline-flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll specialists right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 scroll-smooth"
        >
          {SPECIALISTS.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col rounded-[22px] bg-white border border-[#E1E9F5] overflow-hidden"
            >
              <div className="relative h-[250px] bg-[#E8F0FA] overflow-hidden">
                {doc.image ? (
                  <ClinicalImage
                    src={doc.image}
                    alt={doc.imageAlt}
                    objectPosition={doc.imagePosition || 'center 18%'}
                    className="w-full h-full"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0D2E66] to-[#08244D] flex flex-col justify-between p-6 text-white">
                    <span className="text-[12px] font-medium text-[#9EC1F8]">
                      {doc.registration}
                    </span>
                    <div>
                      <span className="text-[44px] font-bold tracking-[-0.04em] leading-none text-white/95">
                        {doc.initials}
                      </span>
                      <p className="mt-2 text-[12.5px] text-[#C8D9F2]">{doc.credentials}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex-1 flex flex-col p-5">
                <p className="text-[12px] font-medium text-[#1463E0]">
                  {doc.specialty}
                </p>
                <h3 className="mt-1 text-[17.5px] font-bold tracking-[-0.02em] text-[#0D1F3C]">
                  {doc.name}
                </h3>
                <p className="mt-1.5 text-[12.5px] text-[#5A6B86]">
                  {doc.credentials}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{doc.registration}</span>
                </p>

                <p className="mt-3.5 text-[13.5px] leading-[1.58] text-[#4A5A75] flex-1">
                  {doc.focus}
                </p>

                <div className="mt-5 pt-4 border-t border-[#EDF2F9] flex items-center justify-between gap-3">
                  <span className="text-[12px] text-[#5A6B86] truncate">
                    {doc.branches.join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onBookSpecialist(doc)}
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1463E0] hover:text-[#08244D] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
