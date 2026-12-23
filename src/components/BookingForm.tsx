import { useState, FormEvent, useEffect } from 'react';
import { CheckCircle2, MessageCircle, Phone, RotateCcw, Lock } from 'lucide-react';
import {
  BranchName,
  CLINIC_INFO,
  CareTrack,
  buildWhatsAppLink,
} from '../data/clinicData';

const CARE_TRACKS: CareTrack[] = [
  'Dental Checkup',
  'Whitening / Veneers',
  'Skin / Aesthetics',
  'Emergency Relief',
];

const BRANCHES: BranchName[] = ['Victoria Island', 'Lekki Phase 1', 'Ikeja GRA'];

const DAY_WINDOWS = [
  'Weekday Morning (9:00 AM – 12:00 PM)',
  'Weekday Afternoon (12:00 PM – 4:00 PM)',
  'Weekday Late (4:00 PM – 6:00 PM)',
  'Saturday Slot (9:00 AM – 3:30 PM)',
];

export interface SavedBooking {
  reference: string;
  patientName: string;
  phone: string;
  branch: BranchName;
  careTrack: CareTrack;
  preferredWindow: string;
  note: string;
  submittedAt: string;
}

interface BookingFormProps {
  initialTrack?: CareTrack;
  initialNote?: string;
  compact?: boolean;
  onSuccess?: (booking: SavedBooking) => void;
}

export function BookingForm({
  initialTrack = 'Dental Checkup',
  initialNote = '',
  compact = false,
  onSuccess,
}: BookingFormProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [branch, setBranch] = useState<BranchName>('Victoria Island');
  const [careTrack, setCareTrack] = useState<CareTrack>(initialTrack);
  const [preferredWindow, setPreferredWindow] = useState(DAY_WINDOWS[0]);
  const [note, setNote] = useState(initialNote);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [confirmation, setConfirmation] = useState<SavedBooking | null>(null);

  useEffect(() => {
    setCareTrack(initialTrack);
  }, [initialTrack]);

  useEffect(() => {
    if (initialNote) setNote(initialNote);
  }, [initialNote]);

  const validate = () => {
    const next: { name?: string; phone?: string } = {};
    if (patientName.trim().length < 2) {
      next.name = 'Please enter the patient’s full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Enter a valid phone or WhatsApp number (e.g. 08139496263).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const rand = String(Math.floor(1000 + Math.random() * 9000));
    const booking: SavedBooking = {
      reference: `OP-${rand}`,
      patientName: patientName.trim(),
      phone: phone.trim(),
      branch,
      careTrack,
      preferredWindow,
      note: note.trim(),
      submittedAt: new Date().toLocaleString('en-NG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    try {
      const raw = localStorage.getItem('opssy_booking_requests');
      const existing: SavedBooking[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem('opssy_booking_requests', JSON.stringify([booking, ...existing].slice(0, 5)));
    } catch {
      // ignore storage unavailability
    }

    setConfirmation(booking);
    onSuccess?.(booking);
  };

  if (confirmation) {
    const waMessage = [
      `Hello opssy dental & skins,`,
      `I would like to confirm appointment request ${confirmation.reference}.`,
      `Name: ${confirmation.patientName}`,
      `Phone: ${confirmation.phone}`,
      `Branch: ${confirmation.branch}`,
      `Care Track: ${confirmation.careTrack}`,
      `Preferred Window: ${confirmation.preferredWindow}`,
      confirmation.note ? `Notes: ${confirmation.note}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return (
      <div className="rounded-[22px] bg-[#F2F6FC] border border-[#DCE5F2] p-6 sm:p-8">
        <div className="flex items-start gap-3.5">
          <span className="w-10 h-10 rounded-full bg-[#1463E0] text-white inline-flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold text-[#1463E0] tabular-nums">
              Request logged · Ref {confirmation.reference}
            </p>
            <h3 className="mt-1 text-[20px] font-bold tracking-[-0.02em] text-[#0D1F3C]">
              Thank you, {confirmation.patientName}.
            </h3>
            <p className="mt-1.5 text-[14px] leading-[1.6] text-[#4A5A75]">
              Our front desk will reach out on <span className="font-semibold text-[#0D1F3C] tabular-nums">{confirmation.phone}</span> to confirm your exact time slot. For immediate confirmation, you can send these details directly on WhatsApp.
            </p>
          </div>
        </div>

        <dl className="mt-6 pt-5 border-t border-[#DCE5F2] grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
          <div>
            <dt className="text-[#687893] text-[12px]">Branch</dt>
            <dd className="font-semibold text-[#0D1F3C] mt-0.5">{confirmation.branch}</dd>
          </div>
          <div>
            <dt className="text-[#687893] text-[12px]">Care Track</dt>
            <dd className="font-semibold text-[#0D1F3C] mt-0.5">{confirmation.careTrack}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[#687893] text-[12px]">Preferred Day / Window</dt>
            <dd className="font-semibold text-[#0D1F3C] mt-0.5">{confirmation.preferredWindow}</dd>
          </div>
          {confirmation.note && (
            <div className="sm:col-span-2">
              <dt className="text-[#687893] text-[12px]">Additional Note</dt>
              <dd className="text-[#3B4C66] mt-0.5">{confirmation.note}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href={buildWhatsAppLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 h-[48px] px-5 rounded-full bg-[#1463E0] hover:bg-[#0E4FB8] text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp</span>
          </a>
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 h-[48px] px-5 rounded-full bg-white hover:bg-[#FAFBFD] border border-[#DCE5F2] text-[#08244D] text-[14px] font-semibold transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#1463E0]" />
            <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setPatientName('');
            setPhone('');
            setNote('');
          }}
          className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5A6B86] hover:text-[#1463E0] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Submit another request</span>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label
            htmlFor={`name-${compact ? 'drawer' : 'inline'}`}
            className="block text-[13px] font-semibold text-[#0D1F3C] mb-1.5"
          >
            Patient Name
          </label>
          <input
            id={`name-${compact ? 'drawer' : 'inline'}`}
            type="text"
            autoComplete="name"
            placeholder="e.g. Amina Bello"
            value={patientName}
            onChange={(e) => {
              setPatientName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            className={`w-full h-[46px] px-4 rounded-xl bg-white border text-[14.5px] text-[#0D1F3C] placeholder:text-[#8E9CB3] focus:outline-none focus:ring-2 focus:ring-[#1463E0]/25 focus:border-[#1463E0] transition-colors ${
              errors.name ? 'border-[#C62828]' : 'border-[#D5E0EF]'
            }`}
          />
          {errors.name && (
            <p className="mt-1.5 text-[12px] font-medium text-[#B71C1C]" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`phone-${compact ? 'drawer' : 'inline'}`}
            className="block text-[13px] font-semibold text-[#0D1F3C] mb-1.5"
          >
            Phone / WhatsApp
          </label>
          <input
            id={`phone-${compact ? 'drawer' : 'inline'}`}
            type="tel"
            autoComplete="tel"
            placeholder="e.g. 0813 949 6263"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            className={`w-full h-[46px] px-4 rounded-xl bg-white border text-[14.5px] text-[#0D1F3C] placeholder:text-[#8E9CB3] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1463E0]/25 focus:border-[#1463E0] transition-colors ${
              errors.phone ? 'border-[#C62828]' : 'border-[#D5E0EF]'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-[12px] font-medium text-[#B71C1C]" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Care Track Segmented Selector */}
      <div>
        <span className="block text-[13px] font-semibold text-[#0D1F3C] mb-2">Care Track</span>
        <div className="grid grid-cols-2 gap-2">
          {CARE_TRACKS.map((track) => {
            const active = careTrack === track;
            return (
              <button
                key={track}
                type="button"
                onClick={() => setCareTrack(track)}
                className={`h-[42px] px-3 rounded-xl text-[13px] font-medium border transition-colors cursor-pointer text-center ${
                  active
                    ? 'bg-[#1463E0] border-[#1463E0] text-white'
                    : 'bg-white border-[#D5E0EF] text-[#3B4C66] hover:border-[#1463E0]/50 hover:text-[#08244D]'
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label
            htmlFor={`branch-${compact ? 'drawer' : 'inline'}`}
            className="block text-[13px] font-semibold text-[#0D1F3C] mb-1.5"
          >
            Preferred Clinic Location
          </label>
          <select
            id={`branch-${compact ? 'drawer' : 'inline'}`}
            value={branch}
            onChange={(e) => setBranch(e.target.value as BranchName)}
            className="w-full h-[46px] px-3.5 rounded-xl bg-white border border-[#D5E0EF] text-[14px] text-[#0D1F3C] focus:outline-none focus:ring-2 focus:ring-[#1463E0]/25 focus:border-[#1463E0] transition-colors"
          >
            {BRANCHES.map((b) => (
              <option key={b} value={b}>
                {b}, Lagos
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`window-${compact ? 'drawer' : 'inline'}`}
            className="block text-[13px] font-semibold text-[#0D1F3C] mb-1.5"
          >
            Preferred Day / Window
          </label>
          <select
            id={`window-${compact ? 'drawer' : 'inline'}`}
            value={preferredWindow}
            onChange={(e) => setPreferredWindow(e.target.value)}
            className="w-full h-[46px] px-3.5 rounded-xl bg-white border border-[#D5E0EF] text-[14px] text-[#0D1F3C] focus:outline-none focus:ring-2 focus:ring-[#1463E0]/25 focus:border-[#1463E0] transition-colors"
          >
            {DAY_WINDOWS.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`note-${compact ? 'drawer' : 'inline'}`}
          className="block text-[13px] font-semibold text-[#0D1F3C] mb-1.5"
        >
          Symptoms, goals, or HMO provider <span className="font-normal text-[#687893]">(optional)</span>
        </label>
        <textarea
          id={`note-${compact ? 'drawer' : 'inline'}`}
          rows={compact ? 2 : 3}
          placeholder="Example: Sensitive lower molar for 3 days, or Hygeia HMO routine checkup..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-white border border-[#D5E0EF] text-[14px] text-[#0D1F3C] placeholder:text-[#8E9CB3] focus:outline-none focus:ring-2 focus:ring-[#1463E0]/25 focus:border-[#1463E0] transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full h-[50px] rounded-full bg-[#1463E0] hover:bg-[#0E4FB8] text-white text-[14.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1463E0]"
      >
        Submit Appointment Request
      </button>

      <p className="flex items-start gap-2 text-[12px] leading-[1.5] text-[#687893]">
        <Lock className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#5A6B86]" aria-hidden="true" />
        <span>
          Privacy note: Details are used strictly by our reception team to schedule your visit and
          are never shared with third parties. Demo requests are stored locally in your browser
          with optional WhatsApp handoff.
        </span>
      </p>
    </form>
  );
}
