"use client";

import { m } from "motion/react";

export function AnimatedListItem({ children }: { children: React.ReactNode }) {
  return (
    <m.li
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      {children}
    </m.li>
  );
}
