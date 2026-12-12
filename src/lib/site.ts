import {
  Award,
  Dumbbell,
  Flame,
  ShieldCheck,
  Swords,
  Trophy,
  Zap,
  type LucideIcon,
} from "lucide-react";

import siteData from "@/data/site.json";
import branchesData from "@/data/branches.json";
import programsData from "@/data/programs.json";
import faqsData from "@/data/faqs.json";
import testimonialsData from "@/data/testimonials.json";
import galleryData from "@/data/gallery.json";
import whyUsData from "@/data/why-us.json";

const iconMap: Record<string, LucideIcon> = {
  Swords,
  Flame,
  ShieldCheck,
  Dumbbell,
  Trophy,
  Award,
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

export type Branch = {
  slug: string;
  name: string;
  short: string;
  location: string;
  blurb?: string;
  phone?: string;
  url: string;
};

export const branches: Branch[] = branchesData;

export type GalleryItem = {
  alt: string;
  label: string;
  src?: string;
  href?: string;
  className?: string;
  mediaType?: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
};

export const gallery: GalleryItem[] = galleryData;

export const stats = whyUsData.stats;
export const reasons = whyUsData.reasons;
export const testimonials = testimonialsData;
export const faqs = faqsData;
