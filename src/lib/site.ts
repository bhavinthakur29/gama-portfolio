import {
  Dumbbell,
  Flame,
  ShieldCheck,
  Swords,
  Trophy,
  Zap,
  type LucideIcon,
} from "lucide-react";

import siteData from "@/data/site.json";
import programsData from "@/data/programs.json";
import faqsData from "@/data/faqs.json";
import whyUsData from "@/data/why-us.json";

const iconMap: Record<string, LucideIcon> = {
  Swords,
  Flame,
  ShieldCheck,
  Dumbbell,
  Trophy,
  Zap,
};

export const site = {
  ...siteData,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const waLink = (text = "") =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = siteData.nav;
export const arts = siteData.arts;
export const belts = siteData.belts;

export const programs: { title: string; desc: string; icon: LucideIcon }[] =
  programsData.map((p) => ({
    ...p,
    icon: iconMap[p.icon] ?? Swords,
  }));

export const stats = whyUsData.stats;
export const reasons = whyUsData.reasons;
export const faqs = faqsData;
