import {
  Award,
  BadgeCheck,
  Droplet,
  Eye,
  Gift,
  HandCoins,
  Handshake,
  Heart,
  Lightbulb,
  Megaphone,
  Target,
  UtensilsCrossed,
  BookOpen,
  Droplets,
  Flower2,
  GraduationCap,
  HandHeart,
  HandHelping,
  HeartPulse,
  Laptop,
  Leaf,
  Scissors,
  Settings,
  Sparkles,
  Stethoscope,
  Syringe,
  Users,
  Zap,
  ConciergeBell,
  Cross,
  FileBadge,
  Milk,
  Pill,
  Baby,
  LifeBuoy,
  HeartHandshake,
  WandSparkles,
} from "lucide-react";

/* ------------------------------------------------------------------
   All site text and image paths live here.
   Images: put files in /public/images and set `image: "/images/x.jpg"`.
   `image: null` renders a placeholder.
------------------------------------------------------------------- */

export const site = {
  name: "Al-Tawheed Foundation",
  tagline: "For Health, Education & Human Welfare",
  phones: ["8686771349", "9121012283"],
  whatsapp: "918686771349",
  email: "altawheedfoundation19@gmail.com",
  instagram: "altawheed.wellness.education",
  socialName: "Al Tawheed Institute of Education, Aesthetics & Paramedical Wellness",
  address: ["Paramount Hills, Gate No 3,", "Tolichowki, Hyderabad, Telangana"],
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Aesthetic Treatments", href: "/services/aesthetic-treatments" },
      { label: "Hijamah & Wellness", href: "/services/hijamah-wellness" },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    label: "Education",
    href: "/education",
    children: [
      { label: "Professional Courses", href: "/education/professional-courses" },
      { label: "Academic Programs", href: "/education/academic-programs" },
      { label: "Skill Development", href: "/education/skill-development" },
      { label: "All Education", href: "/education" },
    ],
  },
  { label: "Welfare", href: "/welfare" },
  { label: "Contact", href: "/contact" },
];

// Home banner slides (see components/Hero.jsx). Each image has a plain left side for the text.
export const heroSlides = [
  {
    eyebrow: ["Health", "Education", "Human Welfare"],
    title: ["Care. Knowledge.", "Empowerment."],
    text: "Building healthier lives through education, wellness and community care.",
    image: "/images/hero.png",
    alt: "A doctor in consultation with a patient",
    primary: { label: "Explore Our Services", href: "/services" },
    secondary: { label: "Join Our Mission", href: "/welfare" },
  },
  {
    eyebrow: ["Charity", "Compassion", "Community"],
    title: ["Serving. Sharing.", "Caring."],
    text: "Food support, medical help and scholarships for families who need it most.",
    image: "/images/hero-welfare.webp",
    alt: "A volunteer handing a food box to an elderly man and his family",
    primary: { label: "Our Welfare Work", href: "/welfare" },
    secondary: { label: "Support a Cause", href: "/contact" },
  },
  {
    eyebrow: ["Learning", "Skills", "Future"],
    title: ["Learn. Grow.", "Succeed."],
    text: "Professional courses, academic support and skill development for a brighter future.",
    image: "/images/hero-education.webp",
    alt: "A teacher helping three children with their studies",
    primary: { label: "Explore Education", href: "/education" },
    secondary: { label: "Enquire Now", href: "/contact" },
  },
];

export const pillars = [
  {
    icon: HeartPulse,
    title: "Healthcare",
    href: "/services",
    text: "Accessible and quality care through advanced and holistic wellness services.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    href: "/education",
    text: "Practical, job-oriented and career-focused education to build skilled professionals.",
  },
  {
    icon: HandHeart,
    title: "Human Welfare",
    href: "/welfare",
    text: "Community support, care and opportunities for a healthier, more dignified life.",
  },
];

export const services = [
  {
    icon: Flower2,
    title: "Aesthetic Treatments",
    text: "Advanced skin, hair and beauty treatments for healthy, youthful and confident living.",
    tag: "Health",
    href: "/services/aesthetic-treatments",
    image: "/images/aesthetic.png",
  },
  {
    icon: Droplets,
    title: "Hijamah & Wellness Treatments",
    text: "Hijamah (cupping), acupuncture, massage, leech therapy and alternative wellness therapies.",
    tag: "Health",
    href: "/services/hijamah-wellness",
    image: "/images/hijamah.png",
  },
  {
    icon: GraduationCap,
    title: "Education & Professional Courses",
    text: "Professional courses in cosmetology, paramedical, PMU and wellness.",
    tag: "Education",
    href: "/education/professional-courses",
    image: "/images/courses.png",
  },
  {
    icon: BookOpen,
    title: "Education & Academic Programs",
    text: "SSC, Intermediate / TOSS, Degree and distance education support.",
    tag: "Education",
    href: "/education/academic-programs",
    image: "/images/academic.png",
  },
  {
    icon: Settings,
    title: "Skill Development & Vocational Training",
    text: "Healthcare and vocational training, career guidance and placement support.",
    tag: "Education",
    href: "/education/skill-development",
    image: "/images/skills.png",
  },
  {
    icon: HandHeart,
    title: "Community & Human Welfare",
    text: "Medical camps, scholarships, food distribution, patient support and emergency relief.",
    tag: "Welfare",
    href: "/welfare",
    image: "/images/welfare.png",
  },
];

export const academy = {
  title: "Learn. Practice. Build Your Future.",
  text: "Hands-on, industry-relevant training in healthcare, wellness and beauty, with a focus on real-world skills and career opportunities.",
  image: "/images/academy.png",
  courses: [
    { icon: Stethoscope, label: "Clinical Cosmetology" },
    { icon: Flower2, label: "Beauty & Wellness" },
    { icon: Cross, label: "Medical & Paramedical" },
    { icon: FileBadge, label: "Professional Diploma & Certificate Courses" },
    { icon: ConciergeBell, label: "Hijamah Training" },
    { icon: Laptop, label: "Online & Offline Training" },
  ],
  points: ["Certificate courses", "Online & offline training", "Placement assistance"],
};

export { programs } from "./programs";

export const categories = [
  { icon: Flower2, label: "Aesthetic Treatments", group: "Health", href: "/services/aesthetic-treatments" },
  { icon: Milk, label: "Skin Care & Beauty", group: "Health", href: "/services/aesthetic-treatments" },
  { icon: Scissors, label: "Hair Care & Trichology", group: "Health", href: "/services/aesthetic-treatments" },
  { icon: WandSparkles, label: "Laser & Advanced Aesthetics", group: "Health", href: "/services/aesthetic-treatments" },
  { icon: ConciergeBell, label: "Hijamah & Cupping", group: "Health", href: "/services/hijamah-wellness" },
  { icon: Syringe, label: "Acupuncture & Alternative Wellness", group: "Health", href: "/services/hijamah-wellness" },
  { icon: HandHeart, label: "Massage & Therapeutic Wellness", group: "Health", href: "/services/hijamah-wellness" },
  { icon: GraduationCap, label: "Medical & Paramedical Education", group: "Education", href: "/education/professional-courses" },
  { icon: BookOpen, label: "Aesthetic & Cosmetology Courses", group: "Education", href: "/education/professional-courses" },
  { icon: FileBadge, label: "Professional Diploma & Certificate Courses", group: "Education", href: "/education/professional-courses" },
  { icon: GraduationCap, label: "Academic & Higher Education", group: "Education", href: "/education/academic-programs" },
  { icon: Settings, label: "Skill Development & Vocational Training", group: "Education", href: "/education/skill-development" },
  { icon: Laptop, label: "Online Education & Training", group: "Education", href: "/education/academic-programs" },
  { icon: HeartPulse, label: "Community Healthcare", group: "Welfare", href: "/welfare" },
  { icon: Users, label: "Charity & Human Welfare", group: "Welfare", href: "/welfare", filled: true },
];

export const about = {
  title: "Our Mission",
  text: "To serve society through quality healthcare, meaningful education and compassionate humanitarian welfare, empowering individuals and communities to lead healthier, more informed and dignified lives.",
  image: "/images/building.png",
  values: [
    { icon: HandHeart, title: "Compassion", text: "Every person is treated with dignity and care." },
    { icon: BadgeCheck, title: "Excellence", text: "Quality care and advanced, holistic services." },
    { icon: Lightbulb, title: "Empowerment", text: "Skills and knowledge that change lives." },
  ],
};

/* ---------------------------- About page ---------------------------- */

export const aboutPage = {
  image: null, // "/images/about.jpg"
  story: [
    "Al-Tawheed Foundation for Health, Education & Human Welfare is based at Paramount Hills, Tolichowki, Hyderabad. We believe every person deserves access to good care, useful knowledge and a life of dignity.",
    "Our work brings together aesthetic and Hijamah wellness treatments, professional and academic education, skill development and community welfare, from free medical camps and scholarships to food distribution and patient support.",
  ],
  mission: { icon: Target, title: "Our Mission", text: about.text },
  vision: {
    icon: Eye,
    title: "Our Vision",
    text: "A healthier, educated and self-reliant community where quality care and opportunity are within everyone's reach.",
  },
  whyUs: [
    { icon: BadgeCheck, title: "All under one roof", text: "Health, education, skills and community welfare in one place." },
    { icon: Heart, title: "Care with dignity", text: "Respectful care that treats every person with dignity." },
    { icon: Lightbulb, title: "Practical learning", text: "Job-oriented education with online and offline training." },
    { icon: Handshake, title: "Community focus", text: "Medical camps, scholarships and support for those in need." },
  ],
};

/* ---------------------------- Welfare page ---------------------------- */

export const welfare = {
  intro:
    "Serving people is at the heart of Al-Tawheed. Through our welfare programmes we bring healthcare, education and basic support to families who need it most.",
  image: "/images/welfare.png",
  initiatives: [
    { icon: Stethoscope, title: "Free Medical Camps", text: "Free check-ups, consultations and basic medicines in underserved areas." },
    { icon: Megaphone, title: "Health Awareness Programs", text: "Sessions on hygiene, nutrition, women's health and preventive care." },
    { icon: Droplet, title: "Blood Donation Campaigns", text: "Donation campaigns that help save lives." },
    { icon: Pill, title: "Medical Assistance", text: "Medical help for people who need it." },
    { icon: GraduationCap, title: "Educational Scholarships", text: "Fee support for deserving students in our courses and beyond." },
    { icon: Baby, title: "Women & Child Welfare", text: "Health, nutrition and education support for women and children." },
    { icon: UtensilsCrossed, title: "Food Distribution", text: "Food support for families in need." },
    { icon: HandHeart, title: "Poor & Needy Patient Support", text: "Guidance and help for patients and families navigating treatment." },
    { icon: Users, title: "Community Development", text: "Programmes that build healthier, more self-reliant neighbourhoods." },
    { icon: LifeBuoy, title: "Emergency Humanitarian Assistance", text: "Quick relief and essentials for families hit by emergencies." },
    { icon: HeartHandshake, title: "Charity & Social Welfare Activities", text: "Ongoing charity work that brings dignity and hope to people in need." },
  ],
  ways: [
    { icon: Users, title: "Volunteer", text: "Give your time at camps, drives and awareness sessions." },
    { icon: HandCoins, title: "Donate", text: "Support scholarships, medicines and ration kits. Contact us to give." },
    { icon: Handshake, title: "Partner", text: "Hospitals, colleges and organisations can partner with us." },
    { icon: Gift, title: "Sponsor", text: "Sponsor a student, a camp or a family's monthly ration." },
  ],
};
