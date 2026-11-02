import {
  Award,
  Dumbbell,
  Flame,
  ShieldCheck,
  Swords,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Ganesha Academy of Martial Arts",
  short: "GAMA",
  tagline: "Martial Arts & Self Defense Academy in Jammu",
  description:
    "Ganesha Academy of Martial Arts (GAMA) in Jammu teaches Taekwon-Do, Tang Soo Do and self defense to children, teenagers and adults in a safe, disciplined environment.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  phones: [
    { label: "+91 96228 54515", tel: "+919622854515" },
    { label: "+91 70064 83815", tel: "+917006483815" },
  ],
  // TODO: the reference site uses 919622854515 in the header and 919682632455
  // on the hero button. Keep whichever number is correct.
  whatsapp: "919622854515",

  address: {
    lines: [
      "Behind Gurudwara Baba Fateh Singh",
      "Near Arora Book Palace",
      "Sector 1, Shastri Nagar",
      "Jammu, Jammu and Kashmir 180004",
      "India",
    ],
    mapsUrl:
      "https://www.google.com/maps/dir//GANESHA+ACADEMY+OF+MARTIAL+ARTS/@32.6901228,74.7752424,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x391e9b32f9fa62f5:0x3091dce2e6215ee9!2m2!1d74.8576436!2d32.6901497?entry=ttu",
    reviewUrl:
      "https://www.google.com/search?hl=en-IN&gl=in&q=GANESHA%20ACADEMY%20OF%20MARTIAL%20ARTS%2C%20Shastri%20Nagar%2C%20Jammu#lrd=0x391e9b32f9fa62f5:0x3091dce2e6215ee9,3",
    moreReviewsUrl:
      "https://www.google.com/search?hl=en-IN&gl=in&q=GANESHA%20ACADEMY%20OF%20MARTIAL%20ARTS%2C%20Shastri%20Nagar%2C%20Jammu#lrd=0x391e9b32f9fa62f5:0x3091dce2e6215ee9,1,,,,1",
  },

  hours: [
    { day: "Monday", time: "Closed" },
    { day: "Tuesday", time: "Closed" },
    { day: "Wednesday", time: "5:00 – 7:30 pm" },
    { day: "Thursday", time: "5:00 – 7:30 pm" },
    { day: "Friday", time: "5:00 – 7:30 pm" },
    { day: "Saturday", time: "5:00 – 7:30 pm" },
    { day: "Sunday", time: "5:00 – 7:30 pm" },
  ],
};

export const waLink = (text = "") =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Programs", href: "#programs" },
  { label: "Branches", href: "#branches" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export const arts = [
  "Taekwon-Do",
  "Tang Soo Do",
  "Self Defense",
  "Fitness",
  "Competition",
];

export const programs: { title: string; desc: string; icon: LucideIcon }[] = [
  {
    title: "Taekwon-Do",
    desc: "Kicks, patterns, sparring and belt grading, with preparation for tournaments.",
    icon: Swords,
  },
  {
    title: "Tang Soo Do",
    desc: "A traditional Korean art built on strong stances, strikes and discipline.",
    icon: Flame,
  },
  {
    title: "Self defense",
    desc: "Practical techniques to stay safe, especially valuable for girls and women.",
    icon: ShieldCheck,
  },
  {
    title: "Fitness",
    desc: "Strength, flexibility, stamina and balance, built through every session.",
    icon: Dumbbell,
  },
  {
    title: "Competition",
    desc: "Coaching for district, state and national events.",
    icon: Trophy,
  },
  {
    title: "Belt grading",
    desc: "Clear levels from white to black belt, with certificates for every achievement.",
    icon: Award,
  },
];

export const belts = [
  "#f4f1ec",
  "#f2d13a",
  "#2e9b4e",
  "#2c6fd6",
  "#d4262e",
  "#222222",
];

export type Branch = {
  slug: string;
  name: string;
  short: string;
  location: string;
  blurb: string;
  phone?: string;
  url: string; // "#" = website not live yet
};

export const branches: Branch[] = [
  {
    slug: "kama",
    name: "Kishtwar Academy of Martial Arts",
    short: "KAMA",
    location: "Hatta, Kishtwar, J&K",
    blurb:
      "ITF Taekwon-Do, Tang Soo Do and self defense for students of all ages, rated 4.9 by 91 students and parents on Google.",
    phone: "09797 688095",
    url: process.env.NEXT_PUBLIC_KAMA_URL ?? "#",
  },
];

// Optional: put photos in /public/gallery and set `src: "/gallery/1.jpg"`.
// Tiles without `src` show a styled placeholder.
export const gallery: {
  alt: string;
  label: string;
  src?: string;
  className?: string;
}[] = [
  {
    alt: "Students training together",
    label: "Training together",
    className: "col-span-2 row-span-2",
  },
  { alt: "Instructor demonstrating a kick", label: "Technique" },
  { alt: "Belt grading ceremony", label: "Belt grading" },
  { alt: "Self defense class", label: "Self defense" },
  { alt: "Tournament medals", label: "Tournaments" },
  { alt: "Academy group photo", label: "Our family", className: "col-span-2" },
  {
    alt: "Young students warming up",
    label: "Little champions",
    className: "col-span-2",
  },
];

// TODO: replace with real numbers.
export const stats = [
  { label: "Black Belts Produced", value: 100, suffix: "+" },
  { label: "Years of Experience", value: 15, suffix: "+" },
  { label: "Students Taught", value: 1000, suffix: "+" },
  { label: "Instructors Trained", value: 25, suffix: "+" },
];

export const reasons = [
  {
    title: "Skilled, friendly instructors",
    desc: "Experienced coaches who are supportive and approachable.",
  },
  {
    title: "Confidence and discipline",
    desc: "Parents see the difference at home and at school within weeks.",
  },
  {
    title: "Safe environment",
    desc: "Well-supervised classes for children, teenagers and adults.",
  },
  {
    title: "Path to competition",
    desc: "Belt gradings, tournaments and selection trials for those who want them.",
  },
];

// TODO: paste REAL Google reviews here (text + name). Remove the placeholders.
export const testimonials = [
  {
    name: "Google review",
    text: "TODO: paste a real review from your Google listing here.",
  },
  {
    name: "Google review",
    text: "TODO: paste a real review from your Google listing here.",
  },
  {
    name: "Google review",
    text: "TODO: paste a real review from your Google listing here.",
  },
];

export const faqs = [
  {
    q: "What age can join?",
    a: "Children, teenagers and adults can join. Call us and we will place you in the right batch.",
  },
  {
    q: "Are beginners welcome?",
    a: "Yes. Most students start from white belt with no experience.",
  },
  {
    q: "Is it safe for children?",
    a: "Classes are supervised by trained instructors, with safety and respect taught from day one.",
  },
  {
    q: "Do students compete?",
    a: "Yes. Students can take part in belt gradings, tournaments and selection trials.",
  },
  {
    q: "Which days are classes held?",
    a: "Wednesday to Sunday, 5:00 – 7:30 pm. The academy is closed on Monday and Tuesday.",
  },
];
