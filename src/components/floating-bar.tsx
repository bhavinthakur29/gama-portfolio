"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { site, waLink } from "@/lib/site";

export function FloatingBar({
  tel = site.phones[0].tel,
  whatsappUrl = waLink("Hello GAMA, I would like to know more."),
}: {
  tel?: string;
  whatsappUrl?: string;
}) {
  return (
    <motion.div
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t bg-background/90 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:inset-x-auto md:bottom-6 md:right-6 md:border md:p-2"
    >
      <a
        href={`tel:${tel}`}
        className="flex flex-1 items-center justify-center gap-2 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-wider text-primary-foreground md:flex-none"
      >
        <Phone className="size-4" /> Call
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 border px-6 py-3 text-xs font-semibold uppercase tracking-wider md:flex-none"
      >
        <MessageCircle className="size-4" /> WhatsApp
      </a>
    </motion.div>
  );
}
