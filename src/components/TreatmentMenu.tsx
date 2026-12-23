import { useState } from 'react';
import {
  ArrowRight,
  Droplets,
  HeartPulse,
  LayoutGrid,
  Layers,
  List,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  TREATMENT_CATEGORIES,
  TREATMENTS,
  TreatmentCategory,
  TreatmentItem,
} from '../data/clinicData';
import { ClinicalImage } from './ClinicalImage';

interface TreatmentMenuProps {
  activeCategory: TreatmentCategory;
  onCategoryChange: (category: TreatmentCategory) => void;
  onSelectTreatment: (treatment: TreatmentItem) => void;
  onBookClick: () => void;
}

const ICON_MAP = {
  shield: ShieldCheck,
  sparkle: Sparkles,
  layers: Layers,
  scan: ScanLine,
  droplet: Droplets,
  heart: HeartPulse,
};

export function TreatmentMenu({
  activeCategory,
  onCategoryChange,
  onSelectTreatment,
  onBookClick,
}: TreatmentMenuProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filtered =
    activeCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  return (
    <section id="treatments" className="bg-white py-20 sm:py-24 scroll-mt-[72px]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Split Header matching reference "Explore Our Most Popular Treatments" */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9 sm:mb-11">
          <div>
            <div className="flex items-center gap-3 text-[12.5px] font-medium text-[#51627E] mb-3">
              <span className="w-6 h-px bg-[#1463E0]" aria-hidden="true" />
              <span>Treatment Menu &amp; Fees</span>
            </div>
            <h2 className="text-[clamp(2rem,3.6vw,2.95rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#0D1F3C]">
              Explore Our Clinical
              <span className="block text-[#1463E0]">Treatments</span>
            </h2>
          </div>

          <p className="text-[15px] leading-[1.65] text-[#4A5A75] max-w-[390px]">
            Filter by care area to review treatment scope, visit duration, recovery expectations,
            and starting Naira fees. Select any item for full preparation notes.
          </p>
        </div>

        {/* Interactive Filter Tabs + View Switch */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-9">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter treatments by category"
          >
            {TREATMENT_CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`h-[40px] px-4 sm:px-5 rounded-full text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1463E0] ${
                    isActive
                      ? 'bg-[#1463E0] text-white border border-[#1463E0]'
                      : 'bg-white text-[#3B4C66] border border-[#DCE5F2] hover:border-[#1463E0]/50 hover:text-[#08244D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
            <span className="text-[13px] text-[#5A6B86] tabular-nums whitespace-nowrap">
              {filtered.length} {filtered.length === 1 ? 'treatment' : 'treatments'}
            </span>
            <div className="inline-flex items-center p-1 rounded-full bg-[#F2F6FC] border border-[#DCE5F2]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 h-[32px] px-3 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#08244D] shadow-xs'
                    : 'text-[#5A6B86] hover:text-[#08244D]'
                }`}
                aria-pressed={viewMode === 'grid'}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 h-[32px] px-3 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'list'
                    ? 'bg-white text-[#08244D] shadow-xs'
                    : 'text-[#5A6B86] hover:text-[#08244D]'
                }`}
                aria-pressed={viewMode === 'list'}
              >
                <List className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Fee List</span>
              </button>
            </div>
          </div>
        </div>

        {/* Grid View matching reference 4-column card layout */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((item) => {
              const Icon = ICON_MAP[item.iconKey];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTreatment(item)}
                  className="group flex flex-col text-left rounded-[22px] bg-[#F6F9FE] hover:bg-white border border-[#E1E9F5] hover:border-[#1463E0]/40 overflow-hidden transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1463E0]"
                >
                  {/* Visual Media Header */}
                  <div className="relative h-[182px] w-full overflow-hidden bg-[#EAF1FB]">
                    {item.image ? (
                      <ClinicalImage
                        src={item.image}
                        alt={item.imageAlt}
                        objectPosition={item.imagePosition || 'center center'}
                        className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      /* Restrained architectural clinical plate for treatments without a photo */
                      <div className="w-full h-full bg-gradient-to-br from-[#EDF3FC] to-[#DCE8FA] p-5 flex flex-col justify-between relative">
                        <div
                          className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full border border-[#1463E0]/12"
                          aria-hidden="true"
                        />
                        <div
                          className="absolute right-6 top-6 w-12 h-12 rounded-full border border-[#1463E0]/10"
                          aria-hidden="true"
                        />
                        <span className="w-10 h-10 rounded-xl bg-white text-[#1463E0] inline-flex items-center justify-center border border-[#DCE5F2]">
                          <Icon className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
                        </span>
                        <p className="text-[12.5px] font-medium text-[#3B557E] tracking-[-0.01em] relative z-10">
                          {item.category}
                        </p>
                      </div>
                    )}

                    {item.featured && (
                      <span className="absolute top-3 left-3 bg-white/95 text-[#08244D] text-[11.5px] font-semibold px-2.5 py-1 rounded-full border border-[#DCE5F2]">
                        Frequently Booked
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 flex flex-col p-5">
                    <div className="text-[12px] font-medium text-[#5A6B86] mb-1.5">
                      {item.duration}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{item.downtime}</span>
                    </div>

                    <h3 className="text-[16px] font-bold tracking-[-0.015em] text-[#0D1F3C] leading-snug group-hover:text-[#1463E0] transition-colors">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4A5A75] flex-1">
                      {item.shortPurpose}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#E1E9F5] flex items-center justify-between gap-3">
                      <span
                        className={`text-[13.5px] font-semibold tabular-nums ${
                          item.feeLabel === 'Consultation Required'
                            ? 'text-[#3B4C66]'
                            : 'text-[#08244D]'
                        }`}
                      >
                        {item.feeLabel}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white border border-[#DCE5F2] text-[#08244D] group-hover:bg-[#1463E0] group-hover:border-[#1463E0] group-hover:text-white inline-flex items-center justify-center transition-colors shrink-0">
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          /* Clean Structured Clinical Fee Rows */
          <div className="border-t border-[#DCE5F2] divide-y divide-[#DCE5F2]">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTreatment(item)}
                className="group w-full text-left py-5 px-2 sm:px-4 hover:bg-[#F6F9FE] transition-colors grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1463E0]"
              >
                <div className="md:col-span-5">
                  <p className="text-[12px] font-medium text-[#5A6B86] mb-1">{item.category}</p>
                  <h3 className="text-[16px] font-bold text-[#0D1F3C] group-hover:text-[#1463E0] transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#4A5A75] leading-relaxed">
                    {item.shortPurpose}
                  </p>
                </div>

                <div className="md:col-span-3 text-[13.5px] text-[#3B4C66] tabular-nums">
                  <span>{item.duration}</span>
                  <span className="mx-2 text-[#B8C6DA]" aria-hidden="true">·</span>
                  <span className="text-[#5A6B86]">{item.downtime}</span>
                </div>

                <div className="md:col-span-3 md:text-right text-[14.5px] font-semibold text-[#08244D] tabular-nums">
                  {item.feeLabel}
                </div>

                <div className="hidden md:flex md:col-span-1 justify-end">
                  <span className="w-8 h-8 rounded-full border border-[#DCE5F2] bg-white text-[#08244D] group-hover:bg-[#1463E0] group-hover:border-[#1463E0] group-hover:text-white inline-flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Bottom CTA matching reference "View All Services" pill */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onBookClick}
            className="group inline-flex items-center gap-2.5 h-[48px] px-6 rounded-full bg-[#1463E0] hover:bg-[#0E4FB8] text-white text-[14px] font-semibold transition-colors cursor-pointer"
          >
            <span>Request Written Treatment Estimate</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <p className="text-[12.5px] text-[#5A6B86] w-full text-center">
            Fees shown are indicative starting guides in Naira. Final quotes are confirmed in writing after clinical examination.
          </p>
        </div>
      </div>
    </section>
  );
}
