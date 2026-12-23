import { useState } from 'react';
import {
  CareTrack,
  SpecialistProfile,
  TreatmentCategory,
  TreatmentItem,
} from './data/clinicData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ClinicOverview } from './components/ClinicOverview';
import { TreatmentMenu } from './components/TreatmentMenu';
import { CarePillars } from './components/CarePillars';
import { SpecialistsSection } from './components/SpecialistsSection';
import { PatientStandardsSection } from './components/PatientStandardsSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { TreatmentDrawer } from './components/TreatmentDrawer';
import { BookingDrawer } from './components/BookingDrawer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('All');
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentItem | null>(null);
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);
  const [bookingTrack, setBookingTrack] = useState<CareTrack>('Dental Checkup');
  const [bookingNote, setBookingNote] = useState('');

  const openGeneralBooking = () => {
    setBookingTrack('Dental Checkup');
    setBookingNote('');
    setBookingDrawerOpen(true);
  };

  const handleBookTreatment = (treatment: TreatmentItem) => {
    setSelectedTreatment(null);
    setBookingTrack(treatment.careTrack);
    setBookingNote(`Interested in: ${treatment.name} (${treatment.feeLabel})`);
    setBookingDrawerOpen(true);
  };

  const handleBookSpecialist = (specialist: SpecialistProfile) => {
    const inferredTrack: CareTrack =
      specialist.id === 'dr-chidi-nnadi'
        ? 'Skin / Aesthetics'
        : specialist.id === 'dr-tobi-adeyemi'
          ? 'Whitening / Veneers'
          : 'Dental Checkup';
    setBookingTrack(inferredTrack);
    setBookingNote(`Preferred clinician: ${specialist.name} (${specialist.specialty})`);
    setBookingDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0D1F3C] flex flex-col">
      <Header onBookClick={openGeneralBooking} />

      <main className="flex-1">
        <HeroSection onBookClick={openGeneralBooking} />
        <ClinicOverview />
        <TreatmentMenu
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectTreatment={setSelectedTreatment}
          onBookClick={openGeneralBooking}
        />
        <CarePillars
          onSelectCategory={setActiveCategory}
          onBookClick={openGeneralBooking}
        />
        <SpecialistsSection onBookSpecialist={handleBookSpecialist} />
        <PatientStandardsSection />
        <BookingSection initialTrack={bookingTrack} initialNote={bookingNote} />
      </main>

      <Footer onBookClick={openGeneralBooking} />

      <TreatmentDrawer
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
        onBookTreatment={handleBookTreatment}
      />

      <BookingDrawer
        open={bookingDrawerOpen}
        initialTrack={bookingTrack}
        initialNote={bookingNote}
        onClose={() => setBookingDrawerOpen(false)}
      />
    </div>
  );
}
