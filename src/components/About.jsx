import React from 'react';
import { Sparkles, MessageCircle, HeartHandshake } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content.js';
import aboutImage from '../assets/images/about_counselling_space_1793816567989.jpg';

export default function About({ onOpenBooking }) {

  return (
    <section id="about" className="py-20 md:py-28 bg-[#E8E2D7]/30 dark:bg-[#211E1A] border-y border-[#E8E2D7] dark:border-[#2E2A25]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-md border border-[#E8E2D7] dark:border-[#35302A] aspect-[4/3] sm:aspect-[4/4] lg:aspect-[4/5] bg-[#E8E2D7] dark:bg-[#26231E]">
              <img
                src={aboutImage}
                alt="A tranquil, welcoming counselling setting with warm natural light"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#51483F]/30 dark:from-[#191715]/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 bg-[#F7F3EC]/90 dark:bg-[#191715]/90 backdrop-blur-md p-4 rounded-2xl border border-[#E8E2D7] dark:border-[#3A342E]">
                <p className="text-xs uppercase tracking-wider text-[#657563] dark:text-[#A3B19A] font-semibold mb-1">
                  Location &amp; Practice
                </p>
                <p className="text-sm text-[#51483F] dark:text-[#EFEAE2] font-medium">
                  Based in {BUSINESS_INFO.location} · Offering dedicated online psychotherapy for adults
                </p>
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="space-y-3">
              <span className="text-xs tracking-wider uppercase font-semibold text-[#657563] dark:text-[#A3B19A]">
                About {BUSINESS_INFO.name}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#51483F] dark:text-[#EFEAE2] leading-tight text-balance">
                A Safe Space to Be Heard and Understood.
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-[#51483F]/85 dark:text-[#EFEAE2]/85 leading-relaxed font-light">
              <p>
                Hello and welcome. I am {BUSINESS_INFO.name}, an online psychotherapist based in {BUSINESS_INFO.location}, offering compassionate psychological support to adults.
              </p>
              <p>
                Therapy is, at its heart, a meaningful collaboration. I offer a thoughtful, respectful, and non-judgmental environment where you can safely set down the weight of everyday expectations and talk openly about what matters most to you.
              </p>
              <p>
                Whether you are working through difficult emotions, coping with significant life adjustments, or seeking a deeper understanding of your thoughts and behaviours, our sessions are designed to move at a pace that honours your unique needs.
              </p>
            </div>

            {/* Core Values */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#F7F3EC] dark:bg-[#26231E] border border-[#E8E2D7] dark:border-[#35302A]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#A3B19A]/20 dark:bg-[#A3B19A]/15 flex items-center justify-center text-[#657563] dark:text-[#A3B19A]">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#51483F] dark:text-[#EFEAE2]">
                    Warm Empathy
                  </h3>
                </div>
                <p className="text-xs text-[#51483F]/75 dark:text-[#C5BEB3] leading-relaxed">
                  Every session begins with deep listening, acceptance, and genuine care for your personal experience.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F7F3EC] dark:bg-[#26231E] border border-[#E8E2D7] dark:border-[#35302A]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#A3B19A]/20 dark:bg-[#A3B19A]/15 flex items-center justify-center text-[#657563] dark:text-[#A3B19A]">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#51483F] dark:text-[#EFEAE2]">
                    Open Collaboration
                  </h3>
                </div>
                <p className="text-xs text-[#51483F]/75 dark:text-[#C5BEB3] leading-relaxed">
                  You set the priorities; we work together to explore pathways toward emotional clarity and relief.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-colors cursor-pointer shadow-xs"
              >
                <span>Request an Initial Consultation</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
