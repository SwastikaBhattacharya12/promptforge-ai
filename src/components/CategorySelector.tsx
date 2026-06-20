"use client";

import React from "react";
import * as Icons from "lucide-react";
import { motion, Variants } from "framer-motion";
import { CategoryPresets } from "../utils/optimizer";

interface CategorySelectorProps {
  onSelectPreset: (preset: string) => void;
  currentPresetText: string;
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function CategorySelector({
  onSelectPreset,
  currentPresetText,
}: CategorySelectorProps) {
  return (
    <div className="w-full">
      <p className="text-xs font-semibold text-secondary uppercase tracking-widest text-center mb-4">
        Or select a category to start
      </p>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={containerVariants}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
      >
        {CategoryPresets.map((category) => {
          // Dynamic Lucide icon lookup
          const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ size?: number }>>)[category.icon] || Icons.HelpCircle;

          const isSelected = currentPresetText === category.preset;

          return (
            <motion.button
              key={category.id}
              variants={cardVariants}
              onClick={() => onSelectPreset(category.preset)}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-sm text-center cursor-pointer group ${
                isSelected
                  ? "bg-surface border-accent shadow-sm"
                  : "bg-surface/50 border-border/60 hover:bg-surface hover:border-accent/40"
              }`}
            >
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-xl mb-2.5 transition-colors duration-300 ${
                  isSelected
                    ? "bg-accent/10 text-accent"
                    : "bg-background text-secondary group-hover:bg-accent/5 group-hover:text-accent"
                }`}
              >
                <IconComponent size={20} />
              </div>
              <span className="text-sm font-semibold text-primary">{category.name}</span>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
