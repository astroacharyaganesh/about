import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export type ActivePage = 'about' | 'astrologers';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: ActivePage, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E7DFD3] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar Contract: Zone 1 (Single brand text) - Zone 2 (5 concise nav links) - Zone 3 (1 primary action) */}
        <div className="flex items-center justify-between gap-8 h-20">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('about')}
            className="flex items-baseline gap-2.5 text-slate-900 group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/50 rounded-sm cursor-pointer text-left"
          >
            <span className="font-serif-vedic text-2xl sm:text-3xl font-bold tracking-tight text-[#16263B] group-hover:text-amber-800 transition-colors">
              Acharya Ganesh
            </span>
          </button>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700">
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className={`hover:text-amber-800 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer ${
                activePage === 'about'
                  ? 'text-amber-900 font-semibold underline underline-offset-8 decoration-2 decoration-amber-700'
                  : ''
              }`}
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('astrologers')}
              className={`hover:text-amber-800 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer ${
                activePage === 'astrologers'
                  ? 'text-amber-900 font-semibold underline underline-offset-8 decoration-2 decoration-amber-700'
                  : ''
              }`}
            >
              Astrologers
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about', 'expertise')}
              className="hover:text-amber-800 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
            >
              Expertise
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about', 'stories')}
              className="hover:text-amber-800 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
            >
              Client Stories
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about', 'faqs')}
              className="hover:text-amber-800 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
            >
              FAQs
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold tracking-wide uppercase text-white bg-[#16263B] hover:bg-amber-800 rounded-md transition-colors shadow-xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 cursor-pointer"
            >
              Book a Consultation
            </button>

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-amber-800 hover:bg-[#F2ECE1] rounded-md transition-colors"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E7DFD3] bg-[#FAF6EE] px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-1.5 text-base font-medium text-slate-800">
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className={`py-2.5 px-3 rounded-md text-left transition-colors ${
                activePage === 'about' ? 'bg-[#EFE7D8] text-amber-950 font-semibold' : 'hover:bg-[#EFE7D8]'
              }`}
            >
              About Acharya Ganesh
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('astrologers')}
              className={`py-2.5 px-3 rounded-md text-left transition-colors ${
                activePage === 'astrologers' ? 'bg-[#EFE7D8] text-amber-950 font-semibold' : 'hover:bg-[#EFE7D8]'
              }`}
            >
              Our Astrologers (₹750+)
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about', 'expertise')}
              className="py-2.5 px-3 rounded-md text-left hover:bg-[#EFE7D8] transition-colors"
            >
              Expertise
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about', 'stories')}
              className="py-2.5 px-3 rounded-md text-left hover:bg-[#EFE7D8] transition-colors"
            >
              Client Stories
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about', 'faqs')}
              className="py-2.5 px-3 rounded-md text-left hover:bg-[#EFE7D8] transition-colors"
            >
              FAQs
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about', 'contact')}
              className="py-2.5 px-3 rounded-md text-left hover:bg-[#EFE7D8] transition-colors"
            >
              Contact
            </button>
          </nav>
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 px-4 text-center text-sm font-semibold text-white bg-[#16263B] rounded-md hover:bg-amber-800 transition-colors flex items-center justify-center gap-1.5"
            >
              Book a Consultation
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
