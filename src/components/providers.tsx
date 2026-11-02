"use client";

import { MotionConfig } from "framer-motion";

export function Providers({ children }: { children: React.ReactNode }) {
  // Respects the user's "reduce motion" OS setting
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
