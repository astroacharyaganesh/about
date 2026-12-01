import React, { useState, useEffect } from 'react';
import { Navbar, ActivePage } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AtAGlanceStrip } from './components/AtAGlanceStrip';
import { JourneySection } from './components/JourneySection';
import { VisionMissionSection } from './components/VisionMissionSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { AchievementsSection } from './components/AchievementsSection';
import { WhyTrustSection } from './components/WhyTrustSection';
import { ClientStoriesSection } from './components/ClientStoriesSection';
import { LearnSection } from './components/LearnSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { ReviewsModal } from './components/ReviewsModal';
import { AstrologersPage } from './components/AstrologersPage';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#astrologers') {
      return 'astrologers';
    }
    return 'about';
  });

  const [bookingState, setBookingState] = useState<{
    isOpen: boolean;
    astrologer: string;
    fee: string;
  }>({
    isOpen: false,
    astrologer: '',
    fee: '',
  });

  const [reviewsModalState, setReviewsModalState] = useState<{
    isOpen: boolean;
    tab: 'google' | 'students';
  }>({
    isOpen: false,
    tab: 'google',
  });

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#astrologers') {
        setActivePage('astrologers');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);

    if (page === 'astrologers') {
      window.history.replaceState(null, '', '#astrologers');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId) {
      window.history.replaceState(null, '', `#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.history.replaceState(null, '', '#about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openBooking = (astrologer = '', fee = '') => {
    setBookingState({ isOpen: true, astrologer, fee });
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A202C] flex flex-col font-sans-clean selection:bg-amber-700/20 selection:text-amber-950">
      {/* 1-row 3-zone Top Bar Contract Navigation */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenBooking={() => openBooking()}
      />

      <main className="flex-1">
        {activePage === 'astrologers' ? (
          <AstrologersPage
            onBookAstrologer={(name, fee) => openBooking(name, fee)}
            onNavigateAbout={() => handleNavigate('about')}
          />
        ) : (
          <>
            {/* SECTION 1: Hero */}
            <HeroSection onOpenBooking={() => openBooking('Acharya Ganesh (Hanish Bagga)', '₹5,100')} />

            {/* SECTION 2: At a Glance (Quick-facts strip) */}
            <AtAGlanceStrip />

            {/* SECTION 3: Journey */}
            <JourneySection />

            {/* SECTION 4: Vision & Mission */}
            <VisionMissionSection />

            {/* SECTION 5: Experience & Expertise */}
            <ExpertiseSection onOpenBooking={() => openBooking()} />

            {/* SECTION 6: Achievements in Numbers */}
            <AchievementsSection />

            {/* SECTION 7: Why Trust Acharya Ganesh */}
            <WhyTrustSection onViewAstrologers={() => handleNavigate('astrologers')} />

            {/* SECTION 8: Client Stories (Testimonials) */}
            <ClientStoriesSection
              onOpenReviews={(tab) => setReviewsModalState({ isOpen: true, tab })}
              onOpenBooking={() => openBooking()}
            />

            {/* SECTION 9: Learn With Him */}
            <LearnSection />

            {/* SECTION 10: FAQ */}
            <FaqSection onOpenBooking={() => openBooking()} />

            {/* SECTION 11: Contact & Social Media */}
            <ContactSection onOpenBooking={() => openBooking()} />
          </>
        )}
      </main>

      {/* Footer & Disclaimer */}
      <Footer onNavigate={handleNavigate} />

      {/* Interactive Booking Consultation Modal */}
      <BookingModal
        isOpen={bookingState.isOpen}
        onClose={() => setBookingState({ isOpen: false, astrologer: '', fee: '' })}
        selectedAstrologer={bookingState.astrologer}
        selectedFee={bookingState.fee}
      />

      {/* Interactive Verified Reviews & Student Video Reviews Modal */}
      <ReviewsModal
        isOpen={reviewsModalState.isOpen}
        onClose={() => setReviewsModalState({ isOpen: false, tab: 'google' })}
        initialTab={reviewsModalState.tab}
      />
    </div>
  );
}
