import { useEffect } from 'react';
import { X, Phone } from 'lucide-react';
import { CLINIC_INFO, CareTrack } from '../data/clinicData';
import { BookingForm } from './BookingForm';

interface BookingDrawerProps {
  open: boolean;
  initialTrack?: CareTrack;
  initialNote?: string;
  onClose: () => void;
}

export function BookingDrawer({
  open,
  initialTrack,
  initialNote,
  onClose,
}: BookingDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
    >
      <div
        className="absolute inset-0 bg-[#071A36]/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[500px] bg-white h-full overflow-y-auto flex flex-col border-l border-[#DCE5F2]">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E8EEF7] px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h2
              id="booking-drawer-title"
              className="text-[18px] font-bold tracking-[-0.02em] text-[#0D1F3C]"
            >
              Request Consultation
            </h2>
            <p className="text-[12.5px] text-[#5A6B86]">Victoria Island · Lekki Phase 1 · Ikeja GRA</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[#DCE5F2] text-[#08244D] hover:bg-[#F2F6FC] inline-flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close booking drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 p-6 sm:p-8">
          <BookingForm
            initialTrack={initialTrack}
            initialNote={initialNote}
            compact
          />

          <div className="mt-6 pt-5 border-t border-[#E8EEF7] flex items-center justify-between gap-4 text-[13px]">
            <span className="text-[#5A6B86]">Urgent dental pain today?</span>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#1463E0] hover:text-[#08244D] tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
