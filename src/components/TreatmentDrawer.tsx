import { useEffect } from 'react';
import { ArrowRight, Check, Clock, Info, X } from 'lucide-react';
import { TreatmentItem } from '../data/clinicData';
import { ClinicalImage } from './ClinicalImage';

interface TreatmentDrawerProps {
  treatment: TreatmentItem | null;
  onClose: () => void;
  onBookTreatment: (treatment: TreatmentItem) => void;
}

export function TreatmentDrawer({
  treatment,
  onClose,
  onBookTreatment,
}: TreatmentDrawerProps) {
  useEffect(() => {
    if (!treatment) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [treatment, onClose]);

  if (!treatment) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="treatment-drawer-title"
    >
      <div
        className="absolute inset-0 bg-[#071A36]/45 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[500px] bg-white h-full overflow-y-auto flex flex-col border-l border-[#DCE5F2]">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E8EEF7] px-6 py-4 flex items-center justify-between gap-4">
          <span className="text-[12.5px] font-semibold text-[#1463E0]">{treatment.category}</span>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[#DCE5F2] text-[#08244D] hover:bg-[#F2F6FC] inline-flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close treatment details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 p-6 sm:p-8 space-y-6">
          {treatment.image && (
            <div className="rounded-[20px] overflow-hidden border border-[#E1E9F5] h-[220px] bg-[#EEF4FC]">
              <ClinicalImage
                src={treatment.image}
                alt={treatment.imageAlt}
                objectPosition={treatment.imagePosition || 'center center'}
                className="w-full h-full"
              />
            </div>
          )}

          <div>
            <h2
              id="treatment-drawer-title"
              className="text-[24px] sm:text-[26px] font-bold tracking-[-0.025em] leading-[1.18] text-[#0D1F3C]"
            >
              {treatment.name}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.68] text-[#4A5A75]">
              {treatment.detailedDescription}
            </p>
          </div>

          {/* Structured Key Specifications */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#F2F6FC] border border-[#E1E9F5] p-4">
              <div className="flex items-center gap-1.5 text-[12px] text-[#5A6B86]">
                <Clock className="w-3.5 h-3.5 text-[#1463E0]" aria-hidden="true" />
                <span>Approximate Visit</span>
              </div>
              <p className="mt-1.5 text-[15px] font-bold text-[#0D1F3C] tabular-nums">
                {treatment.duration}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F2F6FC] border border-[#E1E9F5] p-4">
              <span className="text-[12px] text-[#5A6B86] block">Recovery / Downtime</span>
              <p className="mt-1.5 text-[15px] font-bold text-[#0D1F3C]">
                {treatment.downtime}
              </p>
            </div>
          </div>

          {/* Fee Card */}
          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-5">
            <p className="text-[12px] font-medium text-[#5A6B86]">Fee Guidance</p>
            <p className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[#08244D] tabular-nums">
              {treatment.feeLabel}
            </p>
            <p className="mt-1.5 text-[13px] leading-[1.55] text-[#4A5A75]">{treatment.feeNote}</p>
          </div>

          {/* What's Included */}
          <div>
            <h3 className="text-[14px] font-bold text-[#0D1F3C] mb-3">What This Visit Includes</h3>
            <ul className="space-y-2.5">
              {treatment.includes.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[14px] text-[#3B4C66]">
                  <span className="w-5 h-5 rounded-full bg-[#E8F1FD] text-[#1463E0] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Prep Note */}
          <div className="rounded-2xl bg-[#F6F9FE] border border-[#E1E9F5] p-4 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#1463E0] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[12.5px] font-semibold text-[#0D1F3C]">Before You Arrive</p>
              <p className="mt-0.5 text-[13px] leading-[1.55] text-[#4A5A75]">
                {treatment.prepNote}
              </p>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-[#E8EEF7] p-5 sm:px-8">
          <button
            type="button"
            onClick={() => onBookTreatment(treatment)}
            className="w-full h-[50px] rounded-full bg-[#1463E0] hover:bg-[#0E4FB8] text-white text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Book This Treatment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
