import { Award, BookOpen, Briefcase, ConciergeBell, Droplets, Flower2, GraduationCap, HandHeart, Laptop, Layers, Leaf, MonitorPlay, Scissors, Settings, ShieldCheck, Smile, Sparkles, Stethoscope, Syringe, Users } from "lucide-react";

/* ------------------------------------------------------------------
   Detailed program data, used by the home "Programs" tabs and by the
   detail pages under /services/[slug] and /education/[slug].
   `section` decides the URL: /services/<slug> or /education/<slug>.
   Welfare lives on its own page (/welfare).
------------------------------------------------------------------- */

export const programs = [
  {
    slug: "aesthetic-treatments",
    section: "services",
    category: "Health",
    icon: Sparkles,
    title: "Aesthetic Treatments",
    short: "Advanced skin, hair and beauty treatments for healthy, youthful and confident living.",
    intro:
      "Our aesthetic clinic combines modern technology with a gentle, personalised approach. Every treatment begins with a consultation so we understand your skin, hair and goals before recommending a plan.",
    image: "/images/aesthetic.png",
    // Picture banner for the detail page (see components/ProgramHero.jsx)
    banner: {
      left: "/images/aesthetic-face.webp",
      leftAlt: "A woman receiving a facial skin treatment",
      right: "/images/aesthetic-spa.webp",
      features: [
        { icon: Smile, label: "Skin Care" },
        { icon: Scissors, label: "Hair Care" },
        { icon: Flower2, label: "Beauty Care" },
        { icon: ShieldCheck, label: "Personal Care" },
      ],
    },
    offerings: [
      { name: "Hydrafacial", text: "Deep cleansing, exfoliation and hydration for an instant glow." },
      { name: "Chemical Peels", text: "Targets pigmentation, acne marks, dullness and uneven tone." },
      { name: "Skin Rejuvenation", text: "Restores radiance, firmness and a fresher, even-toned look." },
      { name: "Microneedling", text: "Stimulates collagen to improve texture, scars and fine lines." },
      { name: "PRP & GFC Treatments", text: "Growth-factor therapies for hair thinning and skin rejuvenation." },
      { name: "Laser Treatments", text: "Laser hair reduction, toning and advanced skin procedures." },
      { name: "Tattoo Removal", text: "Gradual, laser-based fading and removal of unwanted tattoos." },
      { name: "Permanent Makeup (PMU)", text: "Long-lasting makeup for brows, lips and eyes, done with precision." },
      { name: "Microblading", text: "Natural-looking, hair-stroke brows that frame your face." },
      { name: "Skin & Hair Treatments", text: "Solutions for acne, pigmentation, hair fall and scalp concerns." },
      { name: "Advanced Facial Treatments", text: "Professional facials tailored to your skin type and goals." },
    ],
    benefits: [
      "Personal consultation and skin analysis",
      "A plan suited to your skin and hair",
      "Advanced aesthetic treatments",
      "Aftercare guidance for every treatment",
    ],
    process: [
      { title: "Consultation", text: "We assess your skin or hair and discuss your goals." },
      { title: "Custom plan", text: "A treatment plan suited to your needs and budget." },
      { title: "Treatment", text: "Performed safely in a clean, comfortable setting." },
      { title: "Aftercare", text: "Clear home-care steps and follow-up sessions." },
    ],
    faqs: [
      {
        q: "How do I know which treatment is right for me?",
        a: "Book a consultation. Our practitioner will examine your skin or hair and recommend the most suitable option.",
      },
      {
        q: "How many sessions will I need?",
        a: "It depends on the treatment and your concern. You will get an estimate during your consultation.",
      },
      {
        q: "Which aesthetic treatments do you offer?",
        a: "We offer Hydrafacial, Chemical Peels, Skin Rejuvenation, Microneedling, PRP & GFC, Laser Treatments, Tattoo Removal, Permanent Makeup (PMU), Microblading, Skin & Hair Treatments and Advanced Facial Treatments.",
      },
      {
        q: "Do I need a consultation before treatment?",
        a: "Yes. Every treatment begins with a consultation, so we understand your skin, hair and goals before recommending a plan. Please tell us about any allergies, medication or health conditions.",
      },
      {
        q: "How can I book an appointment?",
        a: "Call us on +91 8686771349 or +91 9121012283, message us on WhatsApp, or visit us at Paramount Hills, Gate No 3, Tolichowki, Hyderabad.",
      },
    ],
  },
  {
    slug: "hijamah-wellness",
    section: "services",
    category: "Health",
    icon: Droplets,
    title: "Hijamah & Wellness Treatments",
    short: "Hijamah (cupping), acupuncture, massage, leech therapy and alternative wellness therapies.",
    intro:
      "Rooted in the Sunnah and traditional wellness practice, our wellness therapies help relieve pain, reduce stress and support overall wellbeing, in a calm and private environment.",
    image: "/images/hijamah.png",
    // Picture banner for the detail page (see components/SplitProgramHero.jsx)
    banner: {
      layout: "split",
      titleLines: ["Hijamah &", "Wellness Treatments"],
      art: "/images/hijamah-arch.webp", // arch photo with a transparent left side
      artFront: "/images/hijamah-front.webp", // bottle and towels, same size, drawn above the wave
      artAlt: "Cupping therapy cups on a patient's back, with oil and towels",
      ornament: "/images/hijamah-lantern.webp",
      features: [
        { icon: ConciergeBell, label: "Hijamah (Cupping)" },
        { icon: Syringe, label: "Acupuncture Therapy" },
        { icon: HandHeart, label: "Massage Therapy" },
        { icon: Leaf, label: "Alternative Wellness" },
      ],
    },
    offerings: [
      { name: "Hijamah / Cupping Therapy", text: "Wet and dry cupping therapy for relief and wellbeing." },
      { name: "Acupuncture", text: "Fine-needle therapy to support pain relief and balance." },
      { name: "Acupressure", text: "Pressure-point therapy without needles." },
      { name: "Dry Needling", text: "Targets muscle knots and trigger points for relief." },
      { name: "Therapeutic Massage", text: "Relieves muscle tension, stiffness and fatigue." },
      { name: "Sports Massage", text: "Supports recovery, flexibility and injury prevention for active people." },
      { name: "Reflexology", text: "Foot and hand therapy for relaxation and wellbeing." },
      { name: "Leech Therapy", text: "Traditional hirudotherapy as part of natural wellness care." },
      { name: "Traditional & Alternative Wellness Therapies", text: "Time-honoured natural therapies for overall wellbeing." },
    ],
    benefits: [
      "Hijamah and traditional therapies",
      "Health check before every plan",
      "Pain relief and relaxation focus",
      "Holistic and alternative wellness",
    ],
    process: [
      { title: "Health check", text: "We review your health history and concerns." },
      { title: "Therapy plan", text: "We choose the right therapy and points for you." },
      { title: "Session", text: "A calm, private and hygienic session." },
      { title: "Follow-up", text: "Aftercare advice and timing for your next session." },
    ],
    faqs: [
      {
        q: "Is Hijamah safe?",
        a: "It depends on your health. Share your health history with us first and we will advise if it is suitable for you.",
      },
      {
        q: "How should I prepare for Hijamah?",
        a: "Eat lightly a few hours before, stay hydrated, and tell us about any medication or conditions.",
      },
      {
        q: "Which wellness therapies do you offer?",
        a: "We offer Hijamah / Cupping Therapy, Acupuncture, Acupressure, Dry Needling, Therapeutic Massage, Sports Massage, Reflexology, Leech Therapy and Traditional & Alternative Wellness Therapies.",
      },
      {
        q: "How do I know which therapy is right for me?",
        a: "We start with a health check to understand your history and concerns, then suggest a suitable therapy. Please tell us about any medical condition, medication or pregnancy.",
      },
      {
        q: "How can I book a session?",
        a: "Call us on +91 8686771349 or +91 9121012283, message us on WhatsApp, or visit us at Paramount Hills, Gate No 3, Tolichowki, Hyderabad.",
      },
    ],
  },
  {
    slug: "professional-courses",
    section: "education",
    category: "Education",
    icon: GraduationCap,
    title: "Education & Professional Courses",
    short: "Professional courses in cosmetology, paramedical, PMU and wellness.",
    intro:
      "Career-focused courses with hands-on practice from day one. Learn from working professionals and graduate ready to work in clinics, salons and wellness centres, or to start your own practice.",
    image: "/images/courses.png",
    // Picture banner for the detail page (see components/CoursesProgramHero.jsx).
    // Only list facts the foundation has confirmed: no student counts or success rates.
    banner: {
      layout: "courses",
      titleLines: ["Education &", "Professional Courses"],
      art: "/images/education-books.webp",
      artAlt: "A graduation cap on a stack of books with a diploma and a globe",
      features: [
        { icon: GraduationCap, label: "Job-Oriented Courses" },
        { icon: Award, label: "Diploma & Certificates" },
        { icon: Users, label: "Hands-on Training" },
        { icon: MonitorPlay, label: "Online & Offline" },
        { icon: Briefcase, label: "Career Support" },
      ],
      stats: [
        { icon: BookOpen, value: "11", label: "Professional Courses" },
        { icon: MonitorPlay, value: "2 Modes", label: "Online & Offline" },
        { icon: Award, value: "Diploma", label: "& Certificate Courses" },
        { icon: Briefcase, value: "Placement", label: "Assistance" },
      ],
    },
    wideImage: "/images/courses-wide.png", // 16:9, used in the home "Programs" panel
    offerings: [
      { name: "Medical & Paramedical Courses", text: "Foundational healthcare and paramedical training." },
      { name: "Clinical Cosmetology", text: "Skin science, treatments and clinical procedures." },
      { name: "Aesthetic Courses", text: "Peels, microneedling, PRP and advanced aesthetics." },
      { name: "Skin & Hair Care Courses", text: "Skin and hair analysis, treatments and client care." },
      { name: "Permanent Makeup (PMU)", text: "Permanent makeup, microblading and brow artistry." },
      { name: "Hijamah / Cupping Training", text: "Theory and supervised practice of cupping therapy." },
      { name: "Acupuncture Training", text: "Acupuncture and acupressure fundamentals with practice." },
      { name: "Massage Therapy", text: "Therapeutic and sports massage techniques." },
      { name: "Beauty & Wellness Courses", text: "Beauty, grooming and wellness skills for salons and spas." },
      { name: "Professional Diploma & Certificate Courses", text: "Recognised diplomas and certificates on completion." },
      { name: "Online & Offline Training", text: "Learn at our centre or online, at your own pace." },
    ],
    benefits: [
      "Hands-on practical training",
      "Certificate on completion",
      "Online and offline options",
      "Placement and career guidance",
    ],
    process: [
      { title: "Enquire", text: "Tell us which course interests you." },
      { title: "Counselling", text: "We explain duration, fees and eligibility." },
      { title: "Enrol", text: "Submit documents and confirm your seat." },
      { title: "Learn & certify", text: "Train hands-on and receive your certificate." },
    ],
    faqs: [
      {
        q: "What is the eligibility for these courses?",
        a: "Eligibility varies by course. Our counsellor will guide you based on your qualification.",
      },
      {
        q: "Are online classes available?",
        a: "Yes, we offer online and offline training. Contact us to know which courses are available in each mode.",
      },
      {
        q: "What are the course fees and duration?",
        a: "Contact us for the current fee structure and batch timings for each course.",
      },
      {
        q: "Which professional courses do you offer?",
        a: "Medical & Paramedical Courses, Clinical Cosmetology, Aesthetic Courses, Skin & Hair Care, Permanent Makeup (PMU), Hijamah / Cupping Training, Acupuncture Training, Massage Therapy and Beauty & Wellness Courses.",
      },
      {
        q: "Will I get a certificate?",
        a: "We offer Professional Diploma & Certificate Courses. Ask our counsellor which certificate comes with the course you choose.",
      },
      {
        q: "How can I apply for admission?",
        a: "Call us on +91 8686771349 or +91 9121012283, message us on WhatsApp, or visit us at Paramount Hills, Gate No 3, Tolichowki, Hyderabad.",
      },
    ],
  },
  {
    slug: "academic-programs",
    section: "education",
    category: "Education",
    icon: BookOpen,
    title: "Education & Academic Programs",
    short: "SSC, Intermediate / TOSS, Degree and distance education support.",
    intro:
      "It is never too late to complete your education. We guide students and working adults through school, intermediate and degree programmes, including open and distance learning options.",
    image: "/images/academic.png",
    // Picture banner for the detail page (see components/CoursesProgramHero.jsx)
    banner: {
      layout: "courses",
      shape: "dome",
      badge: "Academic Programs",
      titleLines: ["Education &", "Academic Programs"],
      art: "/images/education-books.webp",
      artAlt: "A graduation cap on a stack of books with a diploma and a globe",
      exploreLabel: "Explore Programs",
      askLabel: "Admission Support",
      features: [
        { icon: GraduationCap, label: "SSC Support", text: "Guidance and resources for SSC students" },
        { icon: Layers, label: "Intermediate / TOSS", text: "Flexible learning options and support" },
        { icon: Award, label: "Degree Programs", text: "Undergraduate admission guidance" },
        { icon: Laptop, label: "Distance Education", text: "Accessible and flexible learning" },
      ],
    },
    wideImage: "/images/academic-wide.png", // 16:9, used in the home "Programs" panel
    offerings: [
      { name: "SSC", text: "Guidance and support for completing your SSC." },
      { name: "Intermediate / TOSS", text: "Open schooling support through TOSS and similar boards." },
      { name: "Degree Programs", text: "Undergraduate admissions guidance and support." },
      { name: "Postgraduate Education Guidance", text: "Help choosing and applying for PG programmes." },
      { name: "Distance & Online Education", text: "Flexible learning for working students." },
      { name: "Academic Counselling", text: "One-to-one guidance on courses, boards and careers." },
      { name: "Educational Support", text: "Study help, doubt-clearing and exam preparation." },
    ],
    benefits: [
      "Admission and documentation help",
      "Study guidance and doubt-clearing",
      "Flexible options for working adults",
      "Supportive, respectful environment",
    ],
    process: [
      { title: "Enquire", text: "Share your current qualification and goal." },
      { title: "Guidance", text: "We suggest the right board or university." },
      { title: "Admission", text: "We help with forms and documents." },
      { title: "Support", text: "Ongoing guidance until your exams." },
    ],
    faqs: [
      {
        q: "Can I study while working?",
        a: "Yes. Open and distance programmes are designed for working students.",
      },
      {
        q: "Do you help with admission paperwork?",
        a: "Yes, we guide you through forms, documents and deadlines.",
      },
      {
        q: "Which academic programmes do you support?",
        a: "SSC, Intermediate / TOSS, Degree Programs, Postgraduate Education Guidance and Distance & Online Education.",
      },
      {
        q: "Do you offer academic counselling?",
        a: "Yes. We provide academic counselling and educational support to help you choose the right path.",
      },
      {
        q: "How can I apply for admission?",
        a: "Call us on +91 8686771349 or +91 9121012283, message us on WhatsApp, or visit us at Paramount Hills, Gate No 3, Tolichowki, Hyderabad.",
      },
    ],
  },
  {
    slug: "skill-development",
    section: "education",
    category: "Education",
    icon: Settings,
    title: "Skill Development & Vocational Training",
    short: "Healthcare and vocational training, career guidance and placement support.",
    intro:
      "Practical, job-ready skills for youth and women. Our vocational programmes focus on employability and self-employment, with guidance at every step.",
    image: "/images/skills.png",
    // Picture banner for the detail page (see components/CoursesProgramHero.jsx)
    banner: {
      layout: "courses",
      shape: "collage",
      badge: "Skill Development",
      titleLines: ["Skill Development &", "Vocational Training"],
      art: "/images/skills-collage-hd.webp",
      artAlt: "Young people learning healthcare and vocational skills",
      exploreLabel: "Explore Training Programs",
      askLabel: "Placement Support",
      features: [
        { icon: Stethoscope, label: "Healthcare Training", text: "Healthcare and paramedical skills" },
        { icon: Flower2, label: "Beauty & Aesthetics", text: "Salon and beauty skills" },
        { icon: Settings, label: "Vocational & Business", text: "Vocational and entrepreneurship training" },
        { icon: Briefcase, label: "Career & Placement", text: "Guidance and placement assistance" },
      ],
    },
    offerings: [
      { name: "Healthcare Skill Development", text: "Assistant-level skills for clinics and hospitals." },
      { name: "Paramedical Skill Training", text: "Practical paramedical skills for healthcare jobs." },
      { name: "Beauty & Aesthetics Skills", text: "Salon and beauty skills for employment or business." },
      { name: "Entrepreneurship Development", text: "How to start and run a small practice or business." },
      { name: "Vocational Training", text: "Hands-on trade skills for quick employment." },
      { name: "Professional Certification Programs", text: "Certificates that add weight to your profile." },
      { name: "Career Guidance & Placement Assistance", text: "Interview preparation and job connections." },
    ],
    benefits: [
      "Job-oriented curriculum",
      "Women-friendly learning environment",
      "Career counselling",
      "Placement assistance",
    ],
    process: [
      { title: "Enquire", text: "Tell us your interests and background." },
      { title: "Choose a track", text: "We help you pick the right skill programme." },
      { title: "Train", text: "Hands-on training with real practice." },
      { title: "Get placed", text: "Certification and placement support." },
    ],
    faqs: [
      {
        q: "Who can join skill development programmes?",
        a: "Youth, women and anyone looking to build an employable skill. Contact us to find the right track.",
      },
      {
        q: "Is placement guaranteed?",
        a: "We provide placement assistance and connections, but outcomes depend on each candidate.",
      },
      {
        q: "Which skill programmes do you offer?",
        a: "Healthcare Skill Development, Paramedical Skill Training, Beauty & Aesthetics Skills, Entrepreneurship Development, Vocational Training and Professional Certification Programs.",
      },
      {
        q: "Do you provide career guidance?",
        a: "Yes. We offer career guidance and placement assistance.",
      },
      {
        q: "How can I join a programme?",
        a: "Call us on +91 8686771349 or +91 9121012283, message us on WhatsApp, or visit us at Paramount Hills, Gate No 3, Tolichowki, Hyderabad.",
      },
    ],
  },
  {
    slug: "community-welfare",
    section: "welfare",
    category: "Welfare",
    icon: Users,
    title: "Community & Human Welfare",
    short: "Medical camps, scholarships, food distribution and patient support.",
    intro: "",
    image: "/images/welfare.png",
    wideImage: "/images/welfare-wide.png", // 16:9, used in the home "Programs" panel
    offerings: [
      { name: "Free Medical Camps", text: "" },
      { name: "Health Awareness Programs", text: "" },
      { name: "Blood Donation Campaigns", text: "" },
      { name: "Medical Assistance", text: "" },
      { name: "Educational Scholarships", text: "" },
      { name: "Women & Child Welfare", text: "" },
      { name: "Food Distribution", text: "" },
      { name: "Poor & Needy Patient Support", text: "" },
      { name: "Community Development", text: "" },
      { name: "Emergency Humanitarian Assistance", text: "" },
      { name: "Charity & Social Welfare Activities", text: "" },
    ],
  },
];

export function programHref(p) {
  return p.section === "welfare" ? "/welfare" : `/${p.section}/${p.slug}`;
}

export function getProgram(section, slug) {
  return programs.find((p) => p.section === section && p.slug === slug) ?? null;
}

export function programsIn(section) {
  return programs.filter((p) => p.section === section);
}
