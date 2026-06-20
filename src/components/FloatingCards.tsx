"use client";

import React from "react";
import { motion } from "framer-motion";
import { Edit3, RefreshCw, Terminal, Check } from "lucide-react";

export default function FloatingCards() {
  const cards = [
    {
      step: "01",
      title: "Messy Idea",
      icon: Edit3,
      badge: "Raw Input",
      badgeColor: "bg-red-500/10 text-red-700 border-red-500/20",
      content: '"write linkedin post about AI"',
      description: "Raw thoughts lacking structure, explicit formatting instructions, or targeted tone parameters.",
      floatDuration: 6,
    },
    {
      step: "02",
      title: "Optimization",
      icon: RefreshCw,
      badge: "Analyzing Structure",
      badgeColor: "bg-accent/10 text-accent border-accent/20",
      isLoader: true,
      content: (
        <div className="space-y-2.5">
          <div className="flex justify-between items-center text-[11px] font-semibold text-secondary">
            <span>Parsing intent...</span>
            <span className="text-accent animate-pulse">Active</span>
          </div>
          <div className="w-full bg-[#FAF9F5] rounded-full h-1.5 border border-border/40 overflow-hidden">
            <motion.div 
              initial={{ width: "20%" }}
              animate={{ width: ["20%", "85%", "20%"] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="bg-accent h-full rounded-full"
            />
          </div>
          <div className="flex gap-2 text-[10px] text-secondary font-medium">
            <span className="flex items-center gap-0.5"><Check size={10} className="text-success" /> Persona</span>
            <span className="flex items-center gap-0.5"><Check size={10} className="text-success" /> Constraints</span>
          </div>
        </div>
      ),
      description: "Our heuristic engine extracts target goals, assigns persona guidelines, and formats output constraints.",
      floatDuration: 8,
    },
    {
      step: "03",
      title: "Professional Prompt",
      icon: Terminal,
      badge: "Output Blueprint",
      badgeColor: "bg-success/10 text-success border-success/20",
      content: (
        <div className="font-mono text-[10px] leading-relaxed text-secondary space-y-1">
          <div><span className="text-accent font-bold"># ROLE:</span> Brand Copywriter</div>
          <div><span className="text-accent font-bold"># GOAL:</span> Write LinkedIn post about AI...</div>
          <div><span className="text-accent font-bold"># STYLE:</span> Hook, formatted body, CTA...</div>
        </div>
      ),
      description: "A structured, context-aware prompt ready to run on any major LLM for zero-shot accuracy.",
      floatDuration: 7,
    },
  ];

  return (
    <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 my-10 relative z-10">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ 
              opacity: 1, 
              y: 0,
            }}
            transition={{ 
              duration: 0.6, 
              delay: i * 0.15,
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="w-full"
          >
            {/* Subtle float binding */}
            <motion.div
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                duration: card.floatDuration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex flex-col h-full p-6 rounded-2xl transition-all duration-300 hover:border-accent/30 group relative"
              style={{
                background: "rgba(255, 255, 255, 0.45)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(212, 175, 55, 0.12)",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.02), 0 1px 3px rgba(212, 175, 55, 0.04)",
              }}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/5 text-accent">
                    <Icon size={16} className={card.isLoader ? "animate-spin" : ""} />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${card.badgeColor}`}>
                    {card.badge}
                  </span>
                </div>
                <span className="text-xs font-serif font-bold text-accent/40">
                  {card.step}
                </span>
              </div>

              {/* Card Title */}
              <h3 className="font-serif text-lg font-bold text-primary mb-3">
                {card.title}
              </h3>

              {/* Card Core Content Block */}
              <div className="p-4 rounded-xl border border-border/40 bg-surface/60 min-h-[105px] flex flex-col justify-center mb-4 relative overflow-hidden">
                {typeof card.content === "string" ? (
                  <p className="text-sm font-medium text-secondary italic text-center">
                    {card.content}
                  </p>
                ) : (
                  card.content
                )}
              </div>

              {/* Card Description */}
              <p className="text-xs text-secondary leading-relaxed mt-auto font-medium">
                {card.description}
              </p>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
