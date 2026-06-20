"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Copy, Check, User, Target, Volume2, Cpu, BarChart3 } from "lucide-react";
import confetti from "canvas-confetti";
import { OptimizationResult } from "../utils/optimizer";

interface ResultsDisplayProps {
  result: OptimizationResult;
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.optimizedPrompt).then(() => {
      setCopied(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#B45F06", "#D97706", "#3F6B4F", "#F8F5EF"],
      });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15, // 150ms delay between cards
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 14,
      },
    },
  };


  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full space-y-6"
    >
      {/* 1. Optimized Prompt Card (Full Width) */}
      <motion.div
        variants={cardVariants}
        className="w-full bg-surface border border-border rounded-3xl p-6 md:p-8 shadow-sm flex flex-col relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-4 border-b border-border/50">
          <div>
            <span className="text-[11px] font-bold text-accent uppercase tracking-widest bg-accent/10 px-2.5 py-1 rounded-full">
              Engine Output
            </span>
            <h3 className="font-serif text-2xl font-bold text-primary mt-2">
              Optimized Prompt
            </h3>
          </div>
          <button
            onClick={handleCopy}
            className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold border text-sm transition-all duration-300 cursor-pointer ${
              copied
                ? "bg-success/15 border-success text-success"
                : "bg-primary border-primary text-surface hover:bg-accent hover:border-accent"
            }`}
          >
            {copied ? (
              <>
                <Check size={16} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={16} />
                <span>Copy Prompt</span>
              </>
            )}
          </button>
        </div>

        <div className="relative rounded-2xl border border-border/50 bg-[#FAF9F5] p-5 md:p-6 overflow-x-auto">
          <pre className="font-mono text-sm leading-relaxed text-primary/90 whitespace-pre-wrap select-all">
            {result.optimizedPrompt}
          </pre>
        </div>
      </motion.div>

      {/* Grid for diagnostic cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        
        {/* 2. Suggested Role Card */}
        <motion.div
          variants={cardVariants}
          className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex items-start gap-4"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-background text-accent shrink-0">
            <User size={20} />
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-primary mb-1">Suggested Role</h4>
            <p className="text-base font-semibold text-accent mb-1">{result.suggestedRole}</p>
            <p className="text-sm text-secondary leading-relaxed">
              Assumes this specific domain-expert persona to structure the depth and quality of the response.
            </p>
          </div>
        </motion.div>

        {/* 3. Goal Card */}
        <motion.div
          variants={cardVariants}
          className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex items-start gap-4"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-background text-accent shrink-0">
            <Target size={20} />
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-primary mb-1">Goal</h4>
            <p className="text-sm font-medium text-primary mb-2 line-clamp-2">
              {result.goal.replace(/"/g, "")}
            </p>
            <p className="text-sm text-secondary leading-relaxed">
              Isolates the core directive to filter out conversational noise and establish high-fidelity execution.
            </p>
          </div>
        </motion.div>

        {/* 4. Tone Card */}
        <motion.div
          variants={cardVariants}
          className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex items-start gap-4"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-background text-accent shrink-0">
            <Volume2 size={20} />
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-primary mb-1">Tone</h4>
            <p className="text-base font-semibold text-accent mb-1">{result.tone}</p>
            <p className="text-sm text-secondary leading-relaxed">
              Configures semantic constraints for brand voice consistency, formatting style, and narrative flow.
            </p>
          </div>
        </motion.div>

        {/* 5. AI Recommendation Card */}
        <motion.div
          variants={cardVariants}
          className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex items-start gap-4"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-background text-accent shrink-0">
            <Cpu size={20} />
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-primary mb-1">AI Recommendation</h4>
            <span className="inline-block text-xs font-bold text-success border border-success/30 bg-success/5 px-2.5 py-0.5 rounded-full mb-2">
              {result.aiRecommendation.category}
            </span>
            <p className="text-sm text-secondary leading-relaxed">
              {result.aiRecommendation.explanation}
            </p>
          </div>
        </motion.div>

        {/* 6. Prompt Quality Score Card */}
        <motion.div
          variants={cardVariants}
          className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col md:flex-row gap-6 items-center"
        >
          <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
            {/* Circular progress bar */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                className="text-background"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
                r="44"
                cx="56"
                cy="56"
              />
              <motion.circle
                className="text-accent"
                strokeWidth="8"
                strokeDasharray="276"
                initial={{ strokeDashoffset: 276 }}
                animate={{ strokeDashoffset: 276 - (276 * result.score) / 100 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="44"
                cx="56"
                cy="56"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="font-serif text-2xl font-bold text-primary tabular-nums">
                {result.score}
              </span>
              <span className="text-[10px] text-secondary font-medium tracking-wider uppercase">
                Quality Score
              </span>
            </div>
          </div>
          <div className="flex-1 w-full">
            <h4 className="font-serif text-lg font-bold text-primary mb-2 text-center md:text-left">
              Evaluation Metrics
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex justify-between border-b border-border/40 pb-1">
                <span className="text-secondary">Clarity</span>
                <span className="font-bold text-primary">{result.liveScores.clarity}%</span>
              </div>
              <div className="flex justify-between border-b border-border/40 pb-1">
                <span className="text-secondary">Context</span>
                <span className="font-bold text-primary">{result.liveScores.context}%</span>
              </div>
              <div className="flex justify-between border-b border-border/40 pb-1">
                <span className="text-secondary">Specificity</span>
                <span className="font-bold text-primary">{result.liveScores.specificity}%</span>
              </div>
              <div className="flex justify-between border-b border-border/40 pb-1">
                <span className="text-secondary">Goal Def</span>
                <span className="font-bold text-primary">{result.liveScores.goalDefinition}%</span>
              </div>
            </div>
            <p className="text-xs text-secondary mt-3 leading-relaxed text-center md:text-left">
              Calculated dynamically using client-side grammatical structure checks.
            </p>
          </div>
        </motion.div>

        {/* 7. Improvement Suggestions Card */}
        <motion.div
          variants={cardVariants}
          className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex items-start gap-4"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-background text-accent shrink-0">
            <BarChart3 size={20} />
          </div>
          <div className="flex-1">
            <h4 className="font-serif text-lg font-bold text-primary mb-2.5">
              Improvement Suggestions
            </h4>
            <ul className="space-y-2">
              {result.suggestions.map((suggestion, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-secondary leading-relaxed">
                  <span className="text-accent mt-1 shrink-0 font-bold">•</span>
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
        
      </div>
    </motion.div>
  );
}
