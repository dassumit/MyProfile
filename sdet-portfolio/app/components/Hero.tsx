// components/Hero.tsx
"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold"
      >
        Sumit Kumar Das
      </motion.h1>

      <p className="mt-4 text-gray-400">
        SDET Architect | AI Quality Engineer | Automation | Performance Testing Experties 
      </p>
    </section>
  );
}