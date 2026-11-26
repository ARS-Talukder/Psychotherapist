import React from 'react';
import { HOW_IT_WORKS_STEPS, BUSINESS_INFO } from '../data/content.js';
import { ArrowRight, Video, Calendar, Shield } from 'lucide-react';
import calmLandscapeImage from '../assets/images/peaceful_mediterranean_calm_1793816567168.jpg';

export default function HowItWorks({ onOpenBooking }) {

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-[#E8E2D7]/20 dark:bg-[#1F1C19] border-t border-[#E8E2D7] dark:border-[#2E2A25]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs tracking-wider uppercase font-semibold text-[#657563] dark:text-[#A3B19A]">
            Simple Process
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#51483F] dark:text-[#EFEAE2] leading-tight text-balance">
            How Online Psychotherapy Works
          </h2>
          <p className="text-base sm:text-lg text-[#51483F]/80 dark:text-[#EFEAE2]/80 leading-relaxed font-light">
            Beginning counselling is a gentle and transparent process. Here is what to expect from your first enquiry.
          </p>
        </div>

        {/* 3-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {HOW_IT_WORKS_STEPS.map((item, index) => (
            <div
              key={item.step}
              className="bg-[#F7F3EC] dark:bg-[#26231E] p-8 rounded-3xl border border-[#E8E2D7] dark:border-[#35302A] relative flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif text-3xl font-bold text-[#A3B19A] dark:text-[#8FA286]">
                    {item.step}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#E8E2D7]/80 dark:bg-[#322D27] flex items-center justify-center text-[#657563] dark:text-[#A3B19A]">
                    {index === 0 && <Calendar className="w-4 h-4" />}
                    {index === 1 && <Video className="w-4 h-4" />}
                    {index === 2 && <Shield className="w-4 h-4" />}
                  </div>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#51483F] dark:text-[#EFEAE2] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs uppercase tracking-wider text-[#657563] dark:text-[#A3B19A] font-medium mb-4">
                  {item.subtitle}
                </p>
                <p className="text-sm text-[#51483F]/80 dark:text-[#EFEAE2]/80 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E8E2D7]/60 dark:border-[#35302A] text-xs text-[#51483F]/70 dark:text-[#C5BEB3]">
                {index === 0 && "No commitment needed to send an initial note."}
                {index === 1 && "Typically 25–30 minutes via Google Meet or Zoom."}
                {index === 2 && "Flexible weekly or fortnightly session options."}
              </div>
            </div>
          ))}
        </div>

        {/* Peaceful Visual Rest Section with Calming Quote & Coastal Backdrop */}
        <div className="relative rounded-3xl overflow-hidden border border-[#E8E2D7] dark:border-[#35302A] shadow-sm">
          <img
            src={calmLandscapeImage}
            alt="Peaceful sunrise over calm coastal waters with gentle morning waves"
            className="w-full h-72 sm:h-80 md:h-96 object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Measured Scrim for WCAG AA readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#51483F]/85 via-[#51483F]/65 to-[#51483F]/40 dark:from-[#191715]/90 dark:via-[#191715]/70 dark:to-[#191715]/45 flex items-center">
            <div className="max-w-2xl px-8 sm:px-12 py-8 text-white space-y-4">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#E8E2D7]">
                Gentle Support from {BUSINESS_INFO.city} &amp; Online
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight">
                "Taking the first step can feel daunting. You do not have to carry everything by yourself."
              </h3>
              <p className="text-sm sm:text-base text-white/90 font-light leading-relaxed">
                Connect from the security of your home, wherever you are in the world.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#51483F] bg-[#F7F3EC] hover:bg-white rounded-full transition-colors cursor-pointer shadow-sm"
                >
                  <span>Start with an Initial Note</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
