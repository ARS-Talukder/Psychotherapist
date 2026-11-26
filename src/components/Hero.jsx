import React from 'react';
import { ArrowRight, Video, ShieldCheck, Heart } from 'lucide-react';
import heroImage from '../assets/images/hero_therapy_space_1793816567121.jpg';
import { BUSINESS_INFO } from '../data/content.js';

export default function Hero({ onOpenBooking }) {

  return (
    <section id="home" className="pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs tracking-wider uppercase font-medium text-[#657563] dark:text-[#A3B19A]">
                <span>{BUSINESS_INFO.title}</span>
                <span aria-hidden="true">·</span>
                <span>{BUSINESS_INFO.location}</span>
                <span aria-hidden="true">·</span>
                <span>Worldwide via Video</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#51483F] dark:text-[#EFEAE2] leading-[1.15] tracking-tight text-balance">
                Find Your Space to Feel, Heal &amp; Grow.
              </h1>

              <p className="text-lg sm:text-xl text-[#51483F]/80 dark:text-[#EFEAE2]/80 leading-relaxed max-w-2xl font-light">
                Compassionate online psychological support in a safe and welcoming space, where you can explore your feelings, navigate life's challenges, and focus on your wellbeing.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#about"
                className="inline-flex items-center justify-center px-7 py-3.5 text-base font-medium text-[#51483F] dark:text-[#EFEAE2] hover:text-[#657563] dark:hover:text-[#A3B19A] bg-[#E8E2D7]/60 hover:bg-[#E8E2D7] dark:bg-[#2A2621] dark:hover:bg-[#35302A] rounded-full transition-colors whitespace-nowrap"
              >
                Learn More
              </a>
            </div>

            {/* Reassuring Pillars (Zero-pill clean layout) */}
            <div className="pt-6 border-t border-[#E8E2D7] dark:border-[#2E2A25] grid grid-cols-1 sm:grid-cols-3 gap-6 text-[#51483F]/90 dark:text-[#EFEAE2]/90">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E8E2D7]/80 dark:bg-[#2A2621] flex items-center justify-center text-[#657563] dark:text-[#A3B19A] shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#51483F] dark:text-[#EFEAE2]">Safe &amp; Confidential</h4>
                  <p className="text-xs text-[#51483F]/70 dark:text-[#C5BEB3] leading-relaxed mt-0.5">
                    Professional privacy and respectful, non-judgmental dialogue.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E8E2D7]/80 dark:bg-[#2A2621] flex items-center justify-center text-[#657563] dark:text-[#A3B19A] shrink-0 mt-0.5">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#51483F] dark:text-[#EFEAE2]">Online Flexibility</h4>
                  <p className="text-xs text-[#51483F]/70 dark:text-[#C5BEB3] leading-relaxed mt-0.5">
                    Connect from anywhere across {BUSINESS_INFO.regionScope}.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E8E2D7]/80 dark:bg-[#2A2621] flex items-center justify-center text-[#657563] dark:text-[#A3B19A] shrink-0 mt-0.5">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#51483F] dark:text-[#EFEAE2]">Gentle Pacing</h4>
                  <p className="text-xs text-[#51483F]/70 dark:text-[#C5BEB3] leading-relaxed mt-0.5">
                    Individual exploration tailored to your comfort and rhythm.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Serene Calming Imagery */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#E8E2D7] dark:border-[#35302A] aspect-[4/3] lg:aspect-[4/5] bg-[#E8E2D7] dark:bg-[#23201C]">
                <img
                  src={heroImage}
                  alt="Serene and calming therapy space with soft natural sunlight and peaceful interior"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-102"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />

                {/* Subtle calm caption badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#F7F3EC]/90 dark:bg-[#191715]/90 backdrop-blur-md p-4 rounded-2xl border border-[#E8E2D7]/80 dark:border-[#3A342E]">
                  <p className="font-serif italic text-sm text-[#51483F] dark:text-[#EFEAE2] leading-snug">
                    "A quiet space to pause, reflect, and gently reconnect with yourself."
                  </p>
                  <p className="text-[11px] font-medium text-[#657563] dark:text-[#A3B19A] mt-1 uppercase tracking-wider">
                    {BUSINESS_INFO.name} · {BUSINESS_INFO.city} &amp; Online
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
