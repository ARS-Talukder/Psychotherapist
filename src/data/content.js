/**
 * Business information and demo content for Clara Bennett - Online Psychotherapy
 * Edit the values in BUSINESS_INFO below to customize for any practitioner.
 */

export const BUSINESS_INFO = {
  name: "Clara Bennett",
  firstName: "Clara",
  title: "Online Psychotherapy",
  field: "Psychology & Counselling",
  city: "London",
  country: "United Kingdom",
  location: "London, United Kingdom",
  regionScope: "the UK, Europe, and beyond",
  serviceScope: "Online Sessions for Adults Worldwide",
  email: "hello@clarabennett-demo.com",
  phone: "+44 20 7946 0192",
  phoneDisplay: "+44 20 7946 0192",
  whatsappNumber: "442079460192",
  whatsappBaseUrl: "https://wa.me/442079460192",
  whatsappUrl: "https://wa.me/442079460192?text=Hello%20Clara,%20I%20would%20like%20to%20inquire%20about%20an%20initial%20online%20consultation",
  availability: "Monday – Friday (By appointment)",
  sessionDuration: "50 minutes",
  initialConsultationDuration: "25–30 minutes",
  languages: "English (additional languages on request)"
};

export const APPROACH_AREAS = [
  {
    id: "emotional-wellbeing",
    title: "Emotional Wellbeing",
    summary: "Creating a calm and grounding space to process overwhelming feelings, daily stress, and emotional strain.",
    description: "Life can sometimes feel heavy or emotionally demanding. Together, we explore constructive ways to understand your emotional responses, reduce anxiety, and cultivate inner resilience.",
    points: [
      "Understanding anxiety and emotional overwhelm",
      "Developing daily grounding and calming practices",
      "Rebuilding emotional balance during challenging seasons"
    ]
  },
  {
    id: "personal-growth",
    title: "Personal Growth",
    summary: "Fostering deeper self-compassion, self-worth, and a clearer sense of direction.",
    description: "Personal growth is not about fixing what is broken, but discovering what is possible when you treat yourself with genuine kindness and curiosity.",
    points: [
      "Cultivating self-compassion and gentle self-talk",
      "Clarifying your authentic values and boundaries",
      "Building confidence to make meaningful life decisions"
    ]
  },
  {
    id: "life-challenges",
    title: "Life Challenges",
    summary: "Navigating major life transitions, relationship changes, relocation, and unexpected hurdles.",
    description: "Transitions—whether moving countries, relationship evolutions, career shifts, or loss—can feel disorienting. We work together to help you regain your footing.",
    points: [
      "Navigating cultural adjustment and relocation transitions",
      "Working through relationship complexities and boundaries",
      "Finding stability during times of uncertainty and change"
    ]
  },
  {
    id: "self-understanding",
    title: "Self-Understanding",
    summary: "Exploring recurring patterns, inner dialogue, and core values to live with greater clarity.",
    description: "Gaining insight into why we react the way we do unlocks genuine freedom. In a non-judgmental atmosphere, you are free to explore your inner world at your own pace.",
    points: [
      "Identifying recurring emotional and behavioural habits",
      "Uncovering root beliefs that shape your daily life",
      "Aligning everyday choices with your authentic self"
    ]
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Get in Touch",
    subtitle: "Simple, confidential first step",
    description: "Fill out the consultation form or send a direct message via WhatsApp or email. Share a brief note about what brings you to seek support."
  },
  {
    step: "02",
    title: "Initial Conversation",
    subtitle: "A gentle 25–30 min introduction",
    description: "We schedule an introductory online call. This gives you a comfortable opportunity to ask questions, discuss your expectations, and see how working together feels."
  },
  {
    step: "03",
    title: "Begin Your Journey",
    subtitle: "Personalised, ongoing support",
    description: "If you decide to proceed, we establish a regular schedule that fits your life. Sessions are held online via a secure video link in the comfort of your own space."
  }
];

export const FAQ_ITEMS = [
  {
    question: "How does online psychotherapy work?",
    answer: "Online psychotherapy offers the same warmth, empathy, and professional structure as an in-person meeting, conducted comfortably from your own private space. Sessions are held via encrypted video conferencing (such as Google Meet or Zoom) at mutually agreed times."
  },
  {
    question: "How can I arrange an initial consultation?",
    answer: `You can use the booking form on this page, email ${BUSINESS_INFO.email} directly, or send a message via WhatsApp (${BUSINESS_INFO.phoneDisplay}). We will quickly coordinate a suitable day and time for an introductory conversation.`
  },
  {
    question: "What platform is used for online sessions?",
    answer: "Sessions are conducted using standard, secure, and user-friendly video platforms (such as Google Meet or Zoom). You only need a stable internet connection, a quiet private room, and a laptop, tablet, or smartphone."
  },
  {
    question: `How can I contact ${BUSINESS_INFO.firstName}?`,
    answer: `You can reach ${BUSINESS_INFO.firstName} directly via email at ${BUSINESS_INFO.email}, telephone/WhatsApp at ${BUSINESS_INFO.phoneDisplay}, or through the contact enquiry form located on this website.`
  },
  {
    question: "What should I expect from the first conversation?",
    answer: "The initial conversation is a relaxed, no-pressure opportunity to talk about what you are currently experiencing and what you hope to achieve. You can ask any questions about the process, and we can discuss whether online counselling feels like the right fit for your needs."
  },
  {
    question: "Are our conversations confidential?",
    answer: "Yes, confidentiality and privacy are paramount. Everything shared during your sessions and communications is treated with strict professional discretion and respect, following standard data protection and counselling ethical guidelines."
  }
];
