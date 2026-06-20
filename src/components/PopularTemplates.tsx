"use client";

import React from "react";
import { Share2, FileText, Code2, Layout, Briefcase, GraduationCap, Users, Video } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { PopularTemplatesData } from "../utils/optimizer";

interface PopularTemplatesProps {
  onSelectPreset: (preset: string) => void;
}

const templateIcons = [
  Share2, // LinkedIn
  FileText, // Blog Article
  Code2, // React Component
  Layout, // Landing Page Copy
  Briefcase, // Business Proposal
  GraduationCap, // Study Notes
  Users, // Interview Prep
  Video, // YouTube Script
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function PopularTemplates({ onSelectPreset }: PopularTemplatesProps) {
  return (
    <section id="templates-section" className="w-full py-16 border-t border-border/60 bg-surface/20">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Animated header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-3">
            Popular Templates
          </h2>
          <p className="text-secondary text-base max-w-xl mx-auto">
            Choose from carefully curated prompt starters to quickly kick off your next project or content campaign.
          </p>
        </motion.div>

        {/* Staggered template cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {PopularTemplatesData.map((template, idx) => {
            const Icon = templateIcons[idx] || FileText;
            return (
              <motion.button
                key={idx}
                variants={cardVariants}
                onClick={() => onSelectPreset(template.preset)}
                className="group relative flex flex-col items-start p-6 rounded-2xl border border-border bg-surface text-left transition-all duration-300 hover:shadow-md hover:border-accent/40 hover:-translate-y-1 cursor-pointer overflow-hidden"
              >
                {/* Background Accent glow */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors duration-300 pointer-events-none" />

                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-background text-accent group-hover:bg-accent group-hover:text-surface transition-colors duration-300 mb-4">
                  <Icon size={18} />
                </div>
                <h3 className="font-serif text-lg font-bold text-primary mb-1.5 group-hover:text-accent transition-colors duration-300">
                  {template.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  {template.description}
                </p>
                <div className="mt-4 flex items-center text-xs font-semibold text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Use Template &rarr;
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
