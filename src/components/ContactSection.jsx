import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, Send, CheckCircle2, Clock, MapPin, AlertCircle, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content.js';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Emotional Wellbeing',
    preferredTime: 'Flexible',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please share a brief note about what brings you to seek therapy.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = `Please write at least a few words so ${BUSINESS_INFO.firstName} can understand your enquiry.`;
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Smooth frontend submission simulation with explicit confirmation state
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      topic: 'Emotional Wellbeing',
      preferredTime: 'Flexible',
      message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  // Pre-formatted mailto link with the form content
  const mailtoLink = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Consultation Enquiry - ${formData.name || 'Website Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'Not specified'}\nTopic: ${formData.topic}\nPreferred Time: ${formData.preferredTime}\n\nMessage:\n${formData.message}`
  )}`;

  const whatsappMessageLink = `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.firstName}, I would like to inquire about an initial online consultation.\n\nName: ${formData.name || ''}\nEmail: ${formData.email || ''}\nArea of support: ${formData.topic || ''}\nMessage: ${formData.message || ''}`
  )}`;

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#E8E2D7]/30 dark:bg-[#211E1A] border-t border-[#E8E2D7] dark:border-[#2E2A25]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs tracking-wider uppercase font-semibold text-[#657563] dark:text-[#A3B19A]">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#51483F] dark:text-[#EFEAE2] leading-tight text-balance">
            Begin Your Consultation Enquiry
          </h2>
          <p className="text-base sm:text-lg text-[#51483F]/80 dark:text-[#EFEAE2]/80 leading-relaxed font-light">
            Reaching out is completely obligation-free. Fill in the form below, send an email, or connect directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Contact Details & Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#F7F3EC] dark:bg-[#26231E] p-8 rounded-3xl border border-[#E8E2D7] dark:border-[#35302A] space-y-6">
              <h3 className="font-serif text-2xl font-semibold text-[#51483F] dark:text-[#EFEAE2]">
                Direct Contacts
              </h3>
              <p className="text-sm text-[#51483F]/80 dark:text-[#C5BEB3] leading-relaxed font-light">
                {BUSINESS_INFO.firstName} reviews all messages personally and aims to reply within 24 to 48 hours during business days.
              </p>

              <div className="space-y-4 pt-2">
                {/* Email */}
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-[#E8E2D7]/40 dark:bg-[#1E1C19] hover:bg-[#E8E2D7] dark:hover:bg-[#2F2B25] transition-colors border border-[#E8E2D7]/60 dark:border-[#35302A] group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#657563] dark:bg-[#8FA286] text-white dark:text-[#161513] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#657563] dark:text-[#A3B19A] font-medium">
                      Email Enquiry
                    </div>
                    <div className="text-sm font-semibold text-[#51483F] dark:text-[#EFEAE2] group-hover:text-[#657563] dark:group-hover:text-[#A3B19A] break-all">
                      {BUSINESS_INFO.email}
                    </div>
                  </div>
                </a>

                {/* Telephone */}
                <a
                  href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-[#E8E2D7]/40 dark:bg-[#1E1C19] hover:bg-[#E8E2D7] dark:hover:bg-[#2F2B25] transition-colors border border-[#E8E2D7]/60 dark:border-[#35302A] group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#657563] dark:bg-[#8FA286] text-white dark:text-[#161513] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#657563] dark:text-[#A3B19A] font-medium">
                      Telephone
                    </div>
                    <div className="text-sm font-semibold text-[#51483F] dark:text-[#EFEAE2] group-hover:text-[#657563] dark:group-hover:text-[#A3B19A]">
                      {BUSINESS_INFO.phoneDisplay}
                    </div>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-[#E8E2D7]/40 dark:bg-[#1E1C19] hover:bg-[#E8E2D7] dark:hover:bg-[#2F2B25] transition-colors border border-[#E8E2D7]/60 dark:border-[#35302A] group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-wider text-[#657563] dark:text-[#A3B19A] font-medium">
                        WhatsApp Message
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#51483F]/60 dark:text-[#C5BEB3] group-hover:text-[#657563] dark:group-hover:text-[#A3B19A]" />
                    </div>
                    <div className="text-sm font-semibold text-[#51483F] dark:text-[#EFEAE2] group-hover:text-[#657563] dark:group-hover:text-[#A3B19A]">
                      Chat on WhatsApp ({BUSINESS_INFO.phoneDisplay})
                    </div>
                  </div>
                </a>
              </div>

              {/* Practical Practice Details */}
              <div className="pt-4 border-t border-[#E8E2D7] dark:border-[#35302A] space-y-3 text-xs text-[#51483F]/80 dark:text-[#C5BEB3]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#657563] dark:text-[#A3B19A] shrink-0" />
                  <span>{BUSINESS_INFO.location} · Worldwide Online Consultations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#657563] dark:text-[#A3B19A] shrink-0" />
                  <span>Monday to Friday (Appointments coordinated across timezones)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F3EC] dark:bg-[#26231E] p-8 sm:p-10 rounded-3xl border border-[#E8E2D7] dark:border-[#35302A] shadow-xs">
              {isSubmitted ? (
                <div className="space-y-6 py-6 text-center animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#657563]/15 dark:bg-[#A3B19A]/20 text-[#657563] dark:text-[#A3B19A] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-3xl text-[#51483F] dark:text-[#EFEAE2] font-semibold">
                      Thank You, {formData.name}
                    </h3>
                    <p className="text-base text-[#51483F]/85 dark:text-[#EFEAE2]/85 max-w-lg mx-auto font-light leading-relaxed">
                      Your consultation details have been gathered. You can now immediately open an email draft or send a WhatsApp message with one click.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="text-left bg-[#E8E2D7]/40 dark:bg-[#1E1C19] p-5 rounded-2xl border border-[#E8E2D7] dark:border-[#35302A] space-y-2 text-xs sm:text-sm text-[#51483F] dark:text-[#EFEAE2]">
                    <div>
                      <span className="font-semibold text-[#657563] dark:text-[#A3B19A]">Area of Interest:</span> {formData.topic}
                    </div>
                    <div>
                      <span className="font-semibold text-[#657563] dark:text-[#A3B19A]">Your Email:</span> {formData.email}
                    </div>
                    {formData.phone && (
                      <div>
                        <span className="font-semibold text-[#657563] dark:text-[#A3B19A]">Phone:</span> {formData.phone}
                      </div>
                    )}
                    <div>
                      <span className="font-semibold text-[#657563] dark:text-[#A3B19A]">Preferred Time:</span> {formData.preferredTime}
                    </div>
                    <div className="pt-1 text-[#51483F]/80 dark:text-[#C5BEB3]">
                      <span className="font-semibold text-[#657563] dark:text-[#A3B19A]">Message Note:</span> {formData.message}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoLink}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email App</span>
                    </a>

                    <a
                      href={whatsappMessageLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#25D366] hover:bg-[#20b858] rounded-full transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto px-5 py-3 text-sm font-medium text-[#51483F] dark:text-[#EFEAE2] bg-[#E8E2D7]/60 hover:bg-[#E8E2D7] dark:bg-[#322D27] dark:hover:bg-[#3D3730] rounded-full transition-colors cursor-pointer"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-semibold text-[#51483F] dark:text-[#EFEAE2]">
                      Send an Enquiry
                    </h3>
                    <p className="text-xs sm:text-sm text-[#51483F]/75 dark:text-[#C5BEB3] font-light">
                      Please fill out the details below. All information is kept strictly confidential.
                    </p>
                  </div>

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold text-[#51483F] dark:text-[#EFEAE2] uppercase tracking-wider mb-1.5"
                    >
                      Your Full Name <span className="text-[#657563] dark:text-[#A3B19A]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Morgan"
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-[#191715] border text-sm text-[#51483F] dark:text-[#EFEAE2] placeholder-[#51483F]/40 dark:placeholder-[#EFEAE2]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#A3B19A] ${
                        errors.name ? 'border-red-400 dark:border-red-500/70' : 'border-[#E8E2D7] dark:border-[#3A352E]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-[#51483F] dark:text-[#EFEAE2] uppercase tracking-wider mb-1.5"
                      >
                        Email Address <span className="text-[#657563] dark:text-[#A3B19A]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-[#191715] border text-sm text-[#51483F] dark:text-[#EFEAE2] placeholder-[#51483F]/40 dark:placeholder-[#EFEAE2]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#A3B19A] ${
                          errors.email ? 'border-red-400 dark:border-red-500/70' : 'border-[#E8E2D7] dark:border-[#3A352E]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold text-[#51483F] dark:text-[#EFEAE2] uppercase tracking-wider mb-1.5"
                      >
                        Phone / WhatsApp <span className="text-xs font-normal text-[#51483F]/60 dark:text-[#C5BEB3]/70">(Optional)</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+44 ..."
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#191715] border border-[#E8E2D7] dark:border-[#3A352E] text-sm text-[#51483F] dark:text-[#EFEAE2] placeholder-[#51483F]/40 dark:placeholder-[#EFEAE2]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#A3B19A]"
                      />
                    </div>
                  </div>

                  {/* Topic & Preferred Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="topic"
                        className="block text-xs font-semibold text-[#51483F] dark:text-[#EFEAE2] uppercase tracking-wider mb-1.5"
                      >
                        Area of Support
                      </label>
                      <select
                        id="topic"
                        name="topic"
                        value={formData.topic}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#191715] border border-[#E8E2D7] dark:border-[#3A352E] text-sm text-[#51483F] dark:text-[#EFEAE2] transition-colors focus:outline-none focus:ring-2 focus:ring-[#A3B19A]"
                      >
                        <option value="Emotional Wellbeing">Emotional Wellbeing</option>
                        <option value="Personal Growth">Personal Growth</option>
                        <option value="Life Challenges">Life Challenges</option>
                        <option value="Self-Understanding">Self-Understanding</option>
                        <option value="General Initial Enquiry">General Initial Enquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredTime"
                        className="block text-xs font-semibold text-[#51483F] dark:text-[#EFEAE2] uppercase tracking-wider mb-1.5"
                      >
                        Preferred Time of Day
                      </label>
                      <select
                        id="preferredTime"
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#191715] border border-[#E8E2D7] dark:border-[#3A352E] text-sm text-[#51483F] dark:text-[#EFEAE2] transition-colors focus:outline-none focus:ring-2 focus:ring-[#A3B19A]"
                      >
                        <option value="Flexible">Flexible</option>
                        <option value="Morning">Morning (Your Local Time)</option>
                        <option value="Afternoon">Afternoon (Your Local Time)</option>
                        <option value="Evening">Evening (Your Local Time)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-[#51483F] dark:text-[#EFEAE2] uppercase tracking-wider mb-1.5"
                    >
                      Your Message / Enquiry <span className="text-[#657563] dark:text-[#A3B19A]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share a few words about what brings you to reach out, or questions you have about online sessions..."
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-[#191715] border text-sm text-[#51483F] dark:text-[#EFEAE2] placeholder-[#51483F]/40 dark:placeholder-[#EFEAE2]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#A3B19A] ${
                        errors.message ? 'border-red-400 dark:border-red-500/70' : 'border-[#E8E2D7] dark:border-[#3A352E]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Privacy note */}
                  <p className="text-[11px] text-[#51483F]/70 dark:text-[#C5BEB3] leading-relaxed font-light">
                    By submitting, your details will be used solely to respond to your consultation request. No marketing, no spam.
                  </p>

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-all duration-200 shadow-sm cursor-pointer disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <span>Processing...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Consultation Enquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
