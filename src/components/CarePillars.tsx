import { Shield, Sparkles, Droplets, ArrowRight } from 'lucide-react';
import { CLINIC_ASSETS, TreatmentCategory } from '../data/clinicData';
import { ClinicalImage } from './ClinicalImage';

interface CarePillarsProps {
  onSelectCategory: (category: TreatmentCategory) => void;
  onBookClick: () => void;
}

const PILLARS: {
  title: string;
  subtitle: string;
  category: TreatmentCategory;
  image: string | null;
  imageAlt: string;
  icon: typeof Shield;
  imagePosition?: string;
}[] = [
  {
    title: 'General Dentistry',
    subtitle: 'Routine exams, scaling, gum care, and emergency relief.',
    category: 'Preventive & General',
    image: CLINIC_ASSETS.checkupPhoto,
    imageAlt: 'Routine dental examination with dentist and patient',
    icon: Shield,
    imagePosition: 'center 20%',
  },
  {
    title: 'Whitening & Veneers',
    subtitle: 'Supervised LED whitening, bonding, and ceramic veneers.',
    category: 'Restorative & Aligners',
    image: CLINIC_ASSETS.whiteningSuite,
    imageAlt: 'Patients receiving in-chair LED teeth whitening',
    icon: Sparkles,
    imagePosition: 'center 32%',
  },
  {
    title: 'Skin & Aesthetics',
    subtitle: 'Medical facials, melanin-safe peels, and microneedling.',
    category: 'Skin & Aesthetics',
    image: null,
    imageAlt: 'Clinical skin aesthetics care',
    icon: Droplets,
  },
];

export function CarePillars({ onSelectCategory, onBookClick }: CarePillarsProps) {
  const handleSelect = (category: TreatmentCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('treatments');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Intro Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-[12.5px] font-medium text-[#51627E] mb-3">
              <span className="w-6 h-px bg-[#1463E0]" aria-hidden="true" />
              <span>Clinical Focus</span>
            </div>
            <h2 className="text-[clamp(1.9rem,3.2vw,2.6rem)] font-bold tracking-[-0.03em] leading-[1.1] text-[#0D1F3C]">
              What Brings You
              <span className="block text-[#1463E0]">To Our Clinic?</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#4A5A75] max-w-[340px]">
              Whether you need a routine six-month cleaning, natural shade brightening, or a
              structured skin plan suited to Lagos weather, choose a focus below to view options.
            </p>
            <button
              type="button"
              onClick={onBookClick}
              className="group mt-7 inline-flex items-center gap-3 h-[48px] pl-6 pr-2 rounded-full bg-[#1463E0] hover:bg-[#0E4FB8] text-white text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Book Consultation</span>
              <span className="w-8 h-8 rounded-full bg-white text-[#1463E0] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>

          {/* Right 3 Portrait Care Cards matching reference column 2 */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <button
                  key={pillar.title}
                  type="button"
                  onClick={() => handleSelect(pillar.category)}
                  className="group relative rounded-[22px] overflow-hidden text-left h-[320px] sm:h-[340px] flex flex-col justify-between p-5 border border-[#DCE5F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1463E0]"
                >
                  {pillar.image ? (
                    <>
                      <ClinicalImage
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        objectPosition={pillar.imagePosition}
                        className="absolute inset-0 w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#071A36]/92 via-[#071A36]/38 to-[#071A36]/10"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    /* Clean architectural deep-navy surface for Skin & Aesthetics (no mismatched stock photo) */
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-[#0F3F8E] via-[#0B2D69] to-[#071A36]"
                      aria-hidden="true"
                    >
                      <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full border border-white/12" />
                      <div className="absolute -right-4 top-8 w-28 h-28 rounded-full border border-white/10" />
                      <div className="absolute left-6 right-6 top-1/2 h-px bg-white/10" />
                    </div>
                  )}

                  <span className="relative z-10 w-10 h-10 rounded-xl bg-white/95 text-[#1463E0] inline-flex items-center justify-center">
                    <Icon className="w-[18px] h-[18px] stroke-[1.9]" aria-hidden="true" />
                  </span>

                  <div className="relative z-10">
                    <h3 className="text-[19px] font-bold tracking-[-0.02em] text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.5] text-[#D7E3F5]">
                      {pillar.subtitle}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white/95 group-hover:text-[#9EC1F8] transition-colors">
                      <span>View treatments</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
