"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CinematicBackground() {
  const { scrollY } = useScroll();

  // Gentle scroll parallax for the background light glows
  const yScrollSlow = useTransform(scrollY, [0, 1200], [0, -50]);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-0 bg-[#F8F5EF]">
      
      {/* LAYER 1: Four Very Soft, Ambient Editorial Light Fields at the Corners */}
      {/* Shifted color system to 90% light beige, 10% warm gold accents, avoiding saturated orange washes */}
      <motion.div
        style={{ y: yScrollSlow }}
        className="absolute inset-0 z-0 opacity-80"
      >
        {/* Top-Left Corner: Soft Highlight Ivory Glow */}
        <div className="absolute top-[-400px] left-[-400px] w-[1200px] h-[1200px] rounded-full bg-[radial-gradient(circle,rgba(255,253,248,0.70)_0%,rgba(248,245,239,0)_70%)] pointer-events-none z-0 animate-float-slow" />
        
        {/* Top-Right Corner: Soft Secondary Beige */}
        <div className="absolute top-[-350px] right-[-350px] w-[1100px] h-[1100px] rounded-full bg-[radial-gradient(circle,rgba(244,239,230,0.55)_0%,rgba(248,245,239,0)_70%)] pointer-events-none z-0 animate-float-medium" />
        
        {/* Bottom-Left Corner: Soft Accent Beige */}
        <div className="absolute bottom-[-450px] left-[-400px] w-[1300px] h-[1300px] rounded-full bg-[radial-gradient(circle,rgba(239,231,218,0.50)_0%,rgba(248,245,239,0)_70%)] pointer-events-none z-0 animate-float-fast" />
        
        {/* Bottom-Right Corner: Very Soft Gold Accent (Faint 7% highlight) */}
        <div className="absolute bottom-[-350px] right-[-350px] w-[1150px] h-[1150px] rounded-full bg-[radial-gradient(circle,rgba(232,200,122,0.07)_0%,rgba(248,245,239,0)_70%)] pointer-events-none z-0 animate-float-slow" />
      </motion.div>

      {/* LAYER 2: Large Warm-Ivory Spotlight behind the main Typography */}
      {/* Centered spotlight that highlights the content and ensures excellent readability */}
      <motion.div
        animate={{
          scale: [1, 1.02, 1],
          opacity: [0.88, 0.96, 0.88],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-full max-w-6xl h-[800px] bg-[radial-gradient(circle_at_center,rgba(255,253,248,0.95)_0%,rgba(255,255,255,0)_70%)] z-1 pointer-events-none origin-center"
      />

      {/* LAYER 3 (Texture): Paper Grain Overlay */}
      {/* Gives the page a tangible, editorial felt/paper texture */}
      <div className="absolute inset-0 w-full h-full bg-grain z-4 opacity-100 mix-blend-overlay pointer-events-none" />

    </div>
  );
}
