// components/Animate.tsx
"use client";
import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

// 1. Entry Animation (Fade in & up)
export function Entrance({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 }); // Only animate once it's 30% in view

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.6, delay: delay, ease: [0.22, 1, 0.36, 1] }} // "Out Quint" ease
    >
      {children}
    </motion.div>
  );
}

// 2. Continuous Floating Animation
export function Float({ children, delay = 0, y = 20 }: { children: ReactNode; delay?: number; y?: number }) {
  return (
    <motion.div
      animate={{ y: [0, y, 0] }} // Loop up and down
      transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay: delay * 0.5 }}
    >
      {children}
    </motion.div>
  );
}