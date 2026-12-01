import React, { useState, useMemo } from 'react';
import {
  Award,
  Users,
  Lock,
  Sparkles,
  Calendar,
  BookOpen,
  HeartHandshake,
  Target,
  Leaf,
  ShieldCheck,
  Headphones,
  GraduationCap,
  Star,
  Settings,
  ArrowRight,
  CheckCircle,
  Shield,
  Infinity as InfinityIcon,
  MessageCircle,
  Clock,
  CalendarDays,
  MapPin,
  Phone,
  Video,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import {
  ASTROLOGERS_LIST,
  CONSULTATION_PACKAGES,
  FOUNDER_HIGHLIGHT,
  COMMITMENT_ITEMS,
  TRUST_PILLARS,
  AstrologerProfile,
  SpecialtyCategory,
} from '../data/astrologersData';
import { AstrologerProfileModal } from './AstrologerProfileModal';

interface AstrologersPageProps {
  onBookAstrologer: (astrologerName: string, sessionPackage?: string) => void;
  onNavigateAbout: () => void;
}

const SPECIALTY_TABS: SpecialtyCategory[] = [
  'All',
  'Match Making & Marriage',
  'Career & Business',
  'Family & Health',
  'Finance & Vastu',
];

export const AstrologersPage: React.FC<AstrologersPageProps> = ({
  onBookAstrologer,
  onNavigateAbout,
}) => {
  const [selectedSpecialty, setSelectedSpecialty] = useState<SpecialtyCategory>('All');
  const [activeProfile, setActiveProfile] = useState<AstrologerProfile | null>(null);

  const filteredAstrologers = useMemo(() => {
    if (selectedSpecialty === 'All') return ASTROLOGERS_LIST;
    return ASTROLOGERS_LIST.filter((astro) =>
      astro.specialties.includes(selectedSpecialty)
    );
  }, [selectedSpecialty]);

  const handleWhatsAppTeam = () => {
    const text = encodeURIComponent(
      'Namaste Acharya Ganesh Team, I am visiting the Astrologers page and would like to book a consultation with your certified astrology team.'
    );
    window.open(`https://wa.me/917300004325?text=${text}`, '_blank');
  };

  return (
    <div className="bg-[#FDF7EB] text-[#1A202C]">
      {/* SECTION 1: Cosmic Navy Hero Banner matching reference */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A172B] via-[#122645] to-[#0B1A30] text-white border-b-2 border-[#D4AF37]/40">
        {/* Subtle radial golden cosmic glow */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage:
              'radial-gradient(circle at 55% 42%, rgba(229, 169, 60, 0.22) 0%, transparent 52%), radial-gradient(circle at 15% 20%, rgba(212, 175, 55, 0.12) 0%, transparent 40%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 lg:py-14 relative z-10">
          {/* Subtle Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-300 mb-6">
            <button
              type="button"
              onClick={onNavigateAbout}
              className="hover:text-[#F3C86B] transition-colors cursor-pointer"
            >
              Acharya Ganesh
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#F3C86B] font-medium">Meet Our Astrologers</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Column: Headline, Subheading & 4 Trust Feature Boxes (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-1.5">
                <div className="text-xl sm:text-2xl font-serif-vedic font-semibold text-amber-100 tracking-wide">
                  Meet Our
                </div>
                <h1 className="font-serif-vedic text-5xl sm:text-6xl font-bold tracking-tight text-[#F3C86B] leading-[1.02]">
                  Astrologers
                </h1>
              </div>

              <div className="inline-block bg-gradient-to-r from-[#E6B34B] to-[#C88E26] text-[#0F1F38] font-bold text-xs sm:text-sm px-4 py-2 rounded-md shadow-sm tracking-wide">
                A Trusted &amp; Trained Consultation Team
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-md font-sans-clean">
                Get personalised guidance from Hanish Bagga and our certified team of Vedic Astrology experts.
              </p>

              {/* 4 Trust Icon Boxes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                <div className="bg-[#0C192E]/85 border border-[#D4AF37]/45 rounded-lg p-3 text-center space-y-1.5">
                  <Award className="w-5 h-5 text-[#F3C86B] mx-auto" />
                  <div className="text-[11px] font-medium text-slate-100 leading-tight">
                    Trained &amp; Certified
                  </div>
                </div>
                <div className="bg-[#0C192E]/85 border border-[#D4AF37]/45 rounded-lg p-3 text-center space-y-1.5">
                  <Users className="w-5 h-5 text-[#F3C86B] mx-auto" />
                  <div className="text-[11px] font-medium text-slate-100 leading-tight">
                    Real Experience
                  </div>
                </div>
                <div className="bg-[#0C192E]/85 border border-[#D4AF37]/45 rounded-lg p-3 text-center space-y-1.5">
                  <Lock className="w-5 h-5 text-[#F3C86B] mx-auto" />
                  <div className="text-[11px] font-medium text-slate-100 leading-tight">
                    Confidential Consultations
                  </div>
                </div>
                <div className="bg-[#0C192E]/85 border border-[#D4AF37]/45 rounded-lg p-3 text-center space-y-1.5">
                  <Sparkles className="w-5 h-5 text-[#F3C86B] mx-auto" />
                  <div className="text-[11px] font-medium text-slate-100 leading-tight">
                    Practical Remedies
                  </div>
                </div>
              </div>
            </div>

            {/* Center Column: Founder Portrait with Celestial Zodiac Wheel Framing (3.5 -> 3 cols) */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="relative w-64 sm:w-72 lg:w-full max-w-[290px]">
                {/* Subtle golden celestial ring behind portrait */}
                <div className="absolute -inset-3 rounded-full border border-[#F3C86B]/30 pointer-events-none" />
                <div className="absolute -inset-6 rounded-full border border-dashed border-[#F3C86B]/20 pointer-events-none" />
                <div className="relative rounded-2xl overflow-hidden border-2 border-[#E5B756]/70 shadow-2xl bg-[#102038]">
                  <img
                    src={FOUNDER_HIGHLIGHT.image}
                    alt="Hanish Bagga — Founder & Lead Astrologer"
                    className="w-full h-auto object-cover aspect-[4/4]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091324]/90 via-[#091324]/40 to-transparent px-4 py-3 text-center">
                    <div className="text-[11px] uppercase tracking-widest text-[#F3C86B] font-semibold">
                      आचार्य गणेश · Mentor
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Hanish Bagga Parchment Bio Card (4 cols) */}
            <div className="lg:col-span-4">
              <div className="bg-[#FDF5E2] text-[#1A202C] rounded-2xl border-2 border-[#D8B364] p-5 sm:p-6 shadow-2xl space-y-4">
                <div className="text-center space-y-2">
                  <h2 className="font-serif-vedic text-3xl font-bold text-[#7B111E] leading-none">
                    {FOUNDER_HIGHLIGHT.name}
                  </h2>
                  <div className="bg-[#7B111E] text-white text-xs font-semibold uppercase tracking-wider py-1.5 px-4 rounded-md">
                    {FOUNDER_HIGHLIGHT.title}
                  </div>
                </div>

                <div className="space-y-2.5 pt-1 text-xs sm:text-sm font-medium text-slate-800">
                  <div className="flex items-center gap-3 pb-2 border-b border-[#E8D5AE]">
                    <Calendar className="w-4 h-4 text-[#7B111E] shrink-0" />
                    <span className="tabular-nums">{FOUNDER_HIGHLIGHT.stats[0]}</span>
                  </div>
                  <div className="flex items-center gap-3 pb-2 border-b border-[#E8D5AE]">
                    <BookOpen className="w-4 h-4 text-[#7B111E] shrink-0" />
                    <span>{FOUNDER_HIGHLIGHT.stats[1]}</span>
                  </div>
                  <div className="flex items-center gap-3 pb-2 border-b border-[#E8D5AE]">
                    <Users className="w-4 h-4 text-[#7B111E] shrink-0" />
                    <span className="tabular-nums">{FOUNDER_HIGHLIGHT.stats[2]}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <HeartHandshake className="w-4 h-4 text-[#7B111E] shrink-0" />
                    <span className="tabular-nums">{FOUNDER_HIGHLIGHT.stats[3]}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onBookAstrologer(
                      'Hanish Bagga (Founder & Lead Astrologer)',
                      'Hanish Bagga Priority Session'
                    )
                  }
                  className="w-full py-2.5 px-4 rounded-md bg-[#0F1F38] hover:bg-[#7B111E] text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Request Priority Consultation
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Our Commitment Bar */}
      <section className="bg-[#FAF0DC] border-b border-[#E5D0A5] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="font-serif-vedic text-xl sm:text-2xl font-bold text-[#7B111E] shrink-0 text-center lg:text-left">
              Our Commitment
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 flex-1 lg:pl-6 lg:border-l border-[#DFC798]">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                <Target className="w-5 h-5 text-[#7B111E] shrink-0" />
                <span>{COMMITMENT_ITEMS[0]}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                <Leaf className="w-5 h-5 text-[#7B111E] shrink-0" />
                <span>{COMMITMENT_ITEMS[1]}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                <ShieldCheck className="w-5 h-5 text-[#7B111E] shrink-0" />
                <span>{COMMITMENT_ITEMS[2]}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                <Headphones className="w-5 h-5 text-[#7B111E] shrink-0" />
                <span>{COMMITMENT_ITEMS[3]}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Our Expert Astrology Team (4-Column Grid) */}
      <section id="expert-team" className="py-14 sm:py-20 bg-[#FDF7EB] border-b border-[#E7D8B9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Decorative Title */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-3">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block w-16 h-px bg-[#D4AF37]" />
              <h2 className="font-serif-vedic text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7B111E]">
                Our Expert Astrology Team
              </h2>
              <span className="hidden sm:block w-16 h-px bg-[#D4AF37]" />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-sans-clean">
              A team of experienced and trained astrologers, personally mentored and guided by Hanish Bagga, to provide reliable and result-oriented consultations.
            </p>
          </div>

          {/* Interactive Specialty Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-[#F4E7CE] rounded-xl border border-[#DFC798] max-w-3xl mx-auto mb-10">
            {SPECIALTY_TABS.map((tab) => {
              const isActive = selectedSpecialty === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedSpecialty(tab)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#7B111E] text-white shadow-xs'
                      : 'text-slate-800 hover:bg-white/70'
                  }`}
                >
                  {tab === 'All' ? 'All Experts' : tab}
                </button>
              );
            })}
          </div>

          {/* 4-Column Astrologer Cards Grid */}
          {filteredAstrologers.length === 0 ? (
            <div className="bg-[#FAF1DF] border border-[#E2C98F] rounded-2xl p-10 text-center space-y-4">
              <div className="font-serif-vedic text-2xl font-bold text-[#7B111E]">
                No specialists found for this filter
              </div>
              <button
                type="button"
                onClick={() => setSelectedSpecialty('All')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#7B111E] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Show All Team Astrologers
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {filteredAstrologers.map((astro) => (
                <article
                  key={astro.id}
                  className="bg-[#FFFDF7] rounded-2xl border-2 border-[#DEC182] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#B88933] transition-all group"
                >
                  <div>
                    {/* Portrait with Top-Right "Team Astrologer" Ribbon */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-900">
                      <img
                        src={astro.image}
                        alt={`${astro.name} — ${astro.role}`}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2.5 right-2.5 bg-[#E6B54C] text-[#1A1405] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-sm">
                        Team Astrologer
                      </div>
                    </div>

                    {/* Crimson Name Banner overlapping slightly / clean edge */}
                    <div className="px-4 -mt-4 relative z-10">
                      <div className="bg-gradient-to-r from-[#7B111E] to-[#981B2B] text-white text-center py-2 px-3 rounded-lg shadow-sm border border-[#E5B85C]/50">
                        <h3 className="font-serif-vedic text-xl font-bold tracking-wide text-white">
                          {astro.name}
                        </h3>
                      </div>
                    </div>

                    {/* 3 Clean Credential Rows matching reference */}
                    <div className="p-5 space-y-3 text-xs sm:text-sm text-slate-800">
                      <div className="flex items-start gap-2.5">
                        <GraduationCap className="w-4 h-4 text-[#7B111E] shrink-0 mt-0.5" />
                        <span className="font-semibold text-slate-900">{astro.role}</span>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Star className="w-4 h-4 text-[#C68A1E] fill-[#C68A1E] shrink-0 mt-0.5" />
                        <span className="tabular-nums font-medium">{astro.experienceYears}</span>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Settings className="w-4 h-4 text-[#7B111E] shrink-0 mt-0.5" />
                        <span className="text-slate-700 leading-snug">
                          <strong className="text-slate-900">Expertise:</strong> {astro.expertiseLine}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer CTAs */}
                  <div className="px-5 pb-5 pt-1 space-y-2">
                    <button
                      type="button"
                      onClick={() => onBookAstrologer(astro.name)}
                      className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#7B111E] to-[#951928] hover:from-[#5E0C16] hover:to-[#7B111E] text-white text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
                    >
                      Book Consultation
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveProfile(astro)}
                      className="w-full py-1.5 text-[11px] font-semibold text-[#7B111E] hover:text-[#5E0C16] underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      View Credentials &amp; Reviews ({astro.rating} ★)
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: Why Our Astrologers Are Trusted (Crimson Maroon Band) */}
      <section className="bg-gradient-to-r from-[#5D0C15] via-[#7B111E] to-[#5D0C15] text-white py-10 sm:py-12 border-y-2 border-[#D4AF37]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Heading */}
            <div className="lg:col-span-3 text-center lg:text-left">
              <h2 className="font-serif-vedic text-2xl sm:text-3xl font-bold text-[#F7D78A] leading-tight text-balance">
                Why Our Astrologers Are Trusted
              </h2>
            </div>

            {/* 5 Pillars */}
            <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-center">
              <div className="flex flex-col items-center space-y-2.5">
                <div className="w-11 h-11 rounded-full bg-white/10 border border-[#F3C86B]/50 flex items-center justify-center text-[#F3C86B]">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-xs font-medium text-amber-50 leading-snug">
                  {TRUST_PILLARS[0]}
                </div>
              </div>

              <div className="flex flex-col items-center space-y-2.5">
                <div className="w-11 h-11 rounded-full bg-white/10 border border-[#F3C86B]/50 flex items-center justify-center text-[#F3C86B]">
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-xs font-medium text-amber-50 leading-snug">
                  {TRUST_PILLARS[1]}
                </div>
              </div>

              <div className="flex flex-col items-center space-y-2.5">
                <div className="w-11 h-11 rounded-full bg-white/10 border border-[#F3C86B]/50 flex items-center justify-center text-[#F3C86B]">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="text-xs font-medium text-amber-50 leading-snug">
                  {TRUST_PILLARS[2]}
                </div>
              </div>

              <div className="flex flex-col items-center space-y-2.5">
                <div className="w-11 h-11 rounded-full bg-white/10 border border-[#F3C86B]/50 flex items-center justify-center text-[#F3C86B]">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="text-xs font-medium text-amber-50 leading-snug">
                  {TRUST_PILLARS[3]}
                </div>
              </div>

              <div className="flex flex-col items-center space-y-2.5 col-span-2 sm:col-span-1">
                <div className="w-11 h-11 rounded-full bg-white/10 border border-[#F3C86B]/50 flex items-center justify-center text-[#F3C86B]">
                  <InfinityIcon className="w-5 h-5" />
                </div>
                <div className="text-xs font-medium text-amber-50 leading-snug">
                  {TRUST_PILLARS[4]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Choose Your Consultation (3 Pricing Tiers + Modes Strip) */}
      <section className="py-14 sm:py-20 bg-[#FDF7EB] border-b border-[#E7D8B9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block w-14 h-px bg-[#D4AF37]" />
              <h2 className="font-serif-vedic text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7B111E]">
                Choose Your Consultation
              </h2>
              <span className="hidden sm:block w-14 h-px bg-[#D4AF37]" />
            </div>
            <p className="mt-2.5 text-sm text-slate-600">
              Select a session option tailored to your question and budget—guided by our certified team.
            </p>
          </div>

          {/* 3 Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {CONSULTATION_PACKAGES.map((pkg, idx) => {
              const icons = [
                <MessageCircle className="w-6 h-6 text-[#7B111E]" key="q" />,
                <Clock className="w-6 h-6 text-[#7B111E]" key="30" />,
                <CalendarDays className="w-6 h-6 text-[#7B111E]" key="45" />,
              ];

              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl bg-[#FFFDF7] border-2 p-6 sm:p-7 flex flex-col justify-between text-center transition-all shadow-xs hover:shadow-md ${
                    pkg.badge
                      ? 'border-[#C9963B] ring-1 ring-[#C9963B]/30'
                      : 'border-[#E2C98F] hover:border-[#C9963B]'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-2.5">
                      {icons[idx]}
                      <h3 className="font-serif-vedic text-xl sm:text-2xl font-bold text-[#1A202C]">
                        {pkg.title}
                      </h3>
                    </div>

                    {/* Golden Highlight Price Pill */}
                    <div className="bg-gradient-to-r from-[#F3DFB1] via-[#E9C982] to-[#F3DFB1] border border-[#D4AF37]/60 rounded-lg py-2.5 px-4 shadow-2xs">
                      <span className="font-serif-vedic text-2xl sm:text-3xl font-bold text-[#7B111E] tabular-nums">
                        {pkg.price}
                      </span>{' '}
                      <span className="text-xs sm:text-sm font-bold text-[#7B111E]">
                        {pkg.gstNote}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans-clean">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EFE3C8]">
                    <button
                      type="button"
                      onClick={() =>
                        onBookAstrologer(
                          'Acharya Ganesh Team (Best Match)',
                          `${pkg.title} — ${pkg.price} ${pkg.gstNote}`
                        )
                      }
                      className="w-full py-2.5 px-4 rounded-lg bg-[#7B111E] hover:bg-[#5E0C16] text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Select {pkg.price} Session
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Consultation Modes Row */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-7 text-xs sm:text-sm font-semibold text-slate-800">
            <span className="bg-[#7B111E] text-white px-4 py-1.5 rounded-md text-xs uppercase tracking-wider">
              Consultation Modes:
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#7B111E]" />
              Office (Indirapuram)
            </span>
            <span aria-hidden="true" className="text-slate-300 hidden sm:inline">·</span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#7B111E]" />
              Phone
            </span>
            <span aria-hidden="true" className="text-slate-300 hidden sm:inline">·</span>
            <span className="flex items-center gap-2">
              <Video className="w-4 h-4 text-[#7B111E]" />
              Video
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 6: Bottom "Trusted by Thousands" Banner */}
      <section className="relative bg-gradient-to-br from-[#0A172B] via-[#13284A] to-[#0B172B] text-white py-12 sm:py-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 30%, rgba(230, 179, 75, 0.25) 0%, transparent 50%), radial-gradient(circle at 15% 80%, rgba(230, 179, 75, 0.18) 0%, transparent 45%)',
          }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
          {/* Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-center text-center">
            <div className="lg:text-left">
              <div className="font-serif-vedic text-2xl sm:text-3xl font-bold text-[#F3C86B] leading-tight">
                Trusted by Thousands
              </div>
            </div>

            <div className="space-y-1">
              <Users className="w-6 h-6 text-[#F3C86B] mx-auto" />
              <div className="font-serif-vedic text-2xl font-bold text-[#F3C86B] tabular-nums">
                40,000+
              </div>
              <div className="text-xs text-slate-300">Consultations</div>
            </div>

            <div className="space-y-1">
              <HeartHandshake className="w-6 h-6 text-[#F3C86B] mx-auto" />
              <div className="font-serif-vedic text-2xl font-bold text-[#F3C86B] tabular-nums">
                3 Lakh+
              </div>
              <div className="text-xs text-slate-300">Lives Touched</div>
            </div>

            <div className="space-y-1">
              <Award className="w-6 h-6 text-[#F3C86B] mx-auto" />
              <div className="font-serif-vedic text-2xl font-bold text-[#F3C86B] tabular-nums">
                17+
              </div>
              <div className="text-xs text-slate-300">Years of Expertise</div>
            </div>

            {/* Google Rating Card */}
            <div className="bg-white text-slate-900 rounded-xl px-4 py-3 shadow-lg text-left flex items-center justify-center sm:justify-start gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-lg text-[#4285F4] shrink-0">
                G
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-600">Google Reviews</div>
                <div className="text-sm font-bold text-slate-900 tabular-nums flex items-center gap-1">
                  4.9/5
                  <span className="text-amber-500 text-xs">★★★★★</span>
                </div>
                <div className="text-[10px] text-slate-500 tabular-nums">(4,000+ Reviews)</div>
              </div>
            </div>
          </div>

          {/* Primary Golden CTA Button & WhatsApp Option */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onBookAstrologer('Acharya Ganesh Team (Best Match)')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#E6B34B] via-[#F3C86B] to-[#D99B26] hover:from-[#F3C86B] hover:to-[#E6B34B] text-[#1A1405] font-bold text-sm sm:text-base tracking-wide shadow-xl flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <CalendarDays className="w-5 h-5" />
              Book Your Consultation Now
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleWhatsAppTeam}
              className="w-full sm:w-auto px-6 py-4 rounded-xl border border-white/25 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#4ADE80]" />
              Chat With Calling Team
            </button>
          </div>
        </div>
      </section>

      {/* Detailed Astrologer Profile Modal */}
      <AstrologerProfileModal
        astrologer={activeProfile}
        onClose={() => setActiveProfile(null)}
        onBookAstrologer={(astro) => onBookAstrologer(astro.name)}
      />
    </div>
  );
};
