import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClassScheduleSection } from './components/ClassScheduleSection';
import { MembershipSection } from './components/MembershipSection';
import { FitnessCalculator } from './components/FitnessCalculator';
import { TrainersSection } from './components/TrainersSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { DayPassModal } from './components/DayPassModal';
import { BookingModal } from './components/BookingModal';

import { ClassSession, Trainer, MembershipPlan } from './types';

export default function App() {
  const [isDayPassOpen, setIsDayPassOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('overview');

  // Booking Modal state
  const [bookingItem, setBookingItem] = useState<{
    type: 'class' | 'trainer' | 'membership';
    classSession?: ClassSession;
    trainer?: Trainer;
    plan?: MembershipPlan;
    isAnnual?: boolean;
  } | null>(null);

  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleBookClass = (session: ClassSession) => {
    setBookingItem({
      type: 'class',
      classSession: session,
    });
  };

  const handleBookTrainer = (trainer: Trainer) => {
    setBookingItem({
      type: 'trainer',
      trainer,
    });
  };

  const handleSelectPlan = (plan: MembershipPlan, isAnnual: boolean) => {
    setBookingItem({
      type: 'membership',
      plan,
      isAnnual,
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-blue-600 selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        onOpenDayPass={() => setIsDayPassOpen(true)}
        onNavigateSection={handleNavigateSection}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero
          onOpenDayPass={() => setIsDayPassOpen(true)}
          onExploreClasses={() => handleNavigateSection('classes')}
          onOpenCalculator={() => handleNavigateSection('calculator')}
        />

        {/* Live Class Schedule */}
        <ClassScheduleSection onBookClass={handleBookClass} />

        {/* Membership Plans & Pricing Matrix */}
        <MembershipSection onSelectPlan={handleSelectPlan} />

        {/* Interactive Macro, BMI & Workout Target Calculator */}
        <FitnessCalculator />

        {/* Master Trainers & Coaching Staff */}
        <TrainersSection onBookTrainer={handleBookTrainer} />

        {/* Facilities & Equipment Zones */}
        <FacilitiesSection />

        {/* Verified Member Testimonials & Transformation Results */}
        <TestimonialsSection />
      </main>

      {/* Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenDayPass={() => setIsDayPassOpen(true)}
      />

      {/* Modals */}
      <DayPassModal
        isOpen={isDayPassOpen}
        onClose={() => setIsDayPassOpen(false)}
      />

      <BookingModal
        isOpen={bookingItem !== null}
        onClose={() => setBookingItem(null)}
        bookingItem={bookingItem}
      />
    </div>
  );
}
