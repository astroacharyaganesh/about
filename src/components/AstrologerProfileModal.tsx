import React from 'react';
import {
  X,
  Star,
  ShieldCheck,
  CheckCircle2,
  Languages,
  Clock,
  ArrowRight,
  MessageCircle,
  BookOpen,
} from 'lucide-react';
import { AstrologerProfile } from '../data/astrologersData';

interface AstrologerProfileModalProps {
  astrologer: AstrologerProfile | null;
  onClose: () => void;
  onBookAstrologer: (astrologer: AstrologerProfile, selectedPackage?: string) => void;
}

export const AstrologerProfileModal: React.FC<AstrologerProfileModalProps> = ({
  astrologer,
  onClose,
  onBookAstrologer,
}) => {
  if (!astrologer) return null;

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Namaste Acharya Ganesh Team,\nI viewed ${astrologer.name}'s profile on the Astrologers page and would like to book a consultation slot.`
    );
    window.open(`https://wa.me/917300004325?text=${text}`, '_blank');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div className="relative w-full max-w-3xl bg-[#FDF7EB] border border-[#E2C98F] rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F1F38] text-white border-b border-[#D4AF37]/30">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#F3C86B] font-semibold">
            <ShieldCheck className="w-4 h-4" />
            Verified Acharya Ganesh Consultation Team
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors focus-visible:outline-none cursor-pointer"
            aria-label="Close astrologer profile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[78vh] overflow-y-auto p-6 sm:p-8 space-y-7">
          {/* Profile Summary Header */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-5">
              <div className="rounded-xl overflow-hidden border-2 border-[#D4AF37]/60 bg-stone-900 shadow-sm">
                <img
                  src={astrologer.image}
                  alt={astrologer.name}
                  className="w-full h-auto object-cover aspect-[4/3]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div className="text-xs font-semibold text-[#7B111E] uppercase tracking-wider">
                {astrologer.mentorshipCredential}
              </div>
              <h3 className="font-serif-vedic text-2xl sm:text-3xl font-bold text-[#0F1F38] leading-tight">
                {astrologer.name}
              </h3>
              <p className="text-sm font-medium text-slate-700">{astrologer.role}</p>

              {/* Key Quantitative Stats */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-700 pt-1 border-t border-[#E6D6B8]">
                <span className="font-semibold text-slate-900 tabular-nums">
                  {astrologer.experienceYears}
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="tabular-nums">{astrologer.chartsAnalysed} Charts Read</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-amber-800 tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  {astrologer.rating} ({astrologer.reviewCount})
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Languages className="w-3.5 h-3.5 text-[#7B111E]" />
                  {astrologer.languages.join(' · ')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#7B111E]" />
                  {astrologer.availability}
                </span>
              </div>

              {/* Fee Summary Box */}
              <div className="bg-[#FAF1DF] border border-[#E2C98F] rounded-lg px-4 py-2.5 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-600 block font-semibold">
                    Consultation Options
                  </span>
                  <span className="font-serif-vedic text-xl font-bold text-[#7B111E] tabular-nums">
                    Starts at ₹750 + GST
                  </span>
                  <span className="text-[11px] text-slate-600 block">
                    One Question · 30-Min (₹2,500) · 45-Min (₹4,500)
                  </span>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onBookAstrologer(astrologer);
                  }}
                  className="px-4 py-2 rounded-md bg-[#7B111E] hover:bg-[#5E0C16] text-white text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Select Slot
                </button>
              </div>
            </div>
          </div>

          {/* Full Biography & Methodology */}
          <div className="space-y-4 pt-2 border-t border-[#E6D6B8]">
            <div>
              <h4 className="font-serif-vedic text-xl font-bold text-[#0F1F38] mb-1.5">
                Background & Mentorship Under Hanish Bagga
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed font-sans-clean">
                {astrologer.fullBio}
              </p>
            </div>

            <div className="bg-[#FAF1DF] p-4 sm:p-5 rounded-xl border border-[#E2C98F] space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#7B111E] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                How {astrologer.shortName} Studies Your Chart
              </div>
              {astrologer.methodologyHighlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#7B111E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real Sample Case Study */}
          <div className="bg-white/80 p-5 rounded-xl border border-[#E2C98F] space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#7B111E]">
              Real-Life Case: {astrologer.sampleCase.title}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {astrologer.sampleCase.detail}
            </p>
            <div className="text-xs sm:text-sm font-semibold text-emerald-900 pt-1">
              Outcome: <span className="font-medium text-slate-800">{astrologer.sampleCase.outcome}</span>
            </div>
          </div>

          {/* Verified Client Reviews */}
          <div className="space-y-3">
            <h4 className="font-serif-vedic text-xl font-bold text-[#0F1F38]">
              Client Feedback for {astrologer.shortName}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {astrologer.reviews.map((rev, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-xl border border-[#E6D6B8] space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-900">
                      {rev.clientName} · <span className="font-normal text-slate-500">{rev.city}</span>
                    </span>
                    <span className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-500" />
                      ))}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-6 py-4 bg-[#FAF1DF] border-t border-[#E2C98F] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-700 text-center sm:text-left font-medium">
            Office (Indirapuram) · Phone · Video Consultations
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={handleWhatsApp}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-md border border-emerald-700/40 text-emerald-900 hover:bg-emerald-50 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Team
            </button>
            <button
              onClick={() => {
                onClose();
                onBookAstrologer(astrologer);
              }}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-md bg-[#7B111E] hover:bg-[#5E0C16] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Consultation
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
