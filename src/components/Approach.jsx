import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight } from 'lucide-react';
import { APPROACH_AREAS } from '../data/content.js';

export default function Approach({ onOpenBooking }) {
  const [activeAreaId, setActiveAreaId] = useState(APPROACH_AREAS[0].id);

  const activeArea = APPROACH_AREAS.find((a) => a.id === activeAreaId) || APPROACH_AREAS[0];

  return (
    <section id="approach" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs tracking-wider uppercase font-semibold text-[#657563] dark:text-[#A3B19A]">
            Areas of Support
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#51483F] dark:text-[#EFEAE2] leading-tight text-balance">
            Thoughtful Pathways for Your Wellbeing
          </h2>
          <p className="text-base sm:text-lg text-[#51483F]/80 dark:text-[#EFEAE2]/80 leading-relaxed font-light">
            Therapy is not a one-size-fits-all formula. Here are the broad areas of life and emotional exploration where we can work together.
          </p>
        </div>

        {/* Interactive Segmented Area Selector */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {APPROACH_AREAS.map((area) => {
            const isActive = area.id === activeAreaId;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setActiveAreaId(area.id)}
                className={`p-5 rounded-2xl text-left transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? 'bg-[#657563] dark:bg-[#8FA286] text-white dark:text-[#161513] border-[#657563] dark:border-[#8FA286] shadow-md -translate-y-0.5'
                    : 'bg-[#F7F3EC] dark:bg-[#24211D] text-[#51483F] dark:text-[#EFEAE2] border-[#E8E2D7] dark:border-[#35302A] hover:bg-[#E8E2D7]/50 dark:hover:bg-[#2D2924]'
                }`}
              >
                <span
                  className={`block text-xs uppercase tracking-wider mb-1 font-medium ${
                    isActive ? 'text-white/80 dark:text-[#161513]/75' : 'text-[#657563] dark:text-[#A3B19A]'
                  }`}
                >
                  Area
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  {area.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Detailed Active Card Showcase */}
        <div className="bg-[#E8E2D7]/40 dark:bg-[#23201C] rounded-3xl p-8 sm:p-12 border border-[#E8E2D7] dark:border-[#35302A] transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#657563] dark:text-[#A3B19A] uppercase">
                <Sparkles className="w-4 h-4" />
                <span>Exploration Focus</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#51483F] dark:text-[#EFEAE2] font-semibold">
                {activeArea.title}
              </h3>
              <p className="text-base text-[#51483F]/85 dark:text-[#EFEAE2]/85 leading-relaxed font-light">
                {activeArea.description}
              </p>

              <div className="pt-2 space-y-3">
                <p className="text-xs uppercase tracking-wider font-semibold text-[#51483F]/70 dark:text-[#C5BEB3]">
                  What we might explore together:
                </p>
                <ul className="space-y-2.5">
                  {activeArea.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#51483F]/90 dark:text-[#EFEAE2]/90">
                      <div className="w-5 h-5 rounded-full bg-[#657563]/15 dark:bg-[#A3B19A]/20 text-[#657563] dark:text-[#A3B19A] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F7F3EC] dark:bg-[#191715] p-6 sm:p-8 rounded-2xl border border-[#E8E2D7] dark:border-[#35302A] space-y-4">
              <h4 className="font-serif text-xl text-[#51483F] dark:text-[#EFEAE2] font-semibold">
                Ready to talk about {activeArea.title.toLowerCase()}?
              </h4>
              <p className="text-xs sm:text-sm text-[#51483F]/80 dark:text-[#C5BEB3] leading-relaxed font-light">
                Every conversation is confidential, gently paced, and tailored entirely to your personal comfort and boundaries.
              </p>
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-colors cursor-pointer shadow-xs"
              >
                <span>Book Initial Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
