"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { RefreshCw } from "lucide-react";
import CategorySelector from "../components/CategorySelector";
import PopularTemplates from "../components/PopularTemplates";
import LiveAnalysis from "../components/LiveAnalysis";
import ResultsDisplay from "../components/ResultsDisplay";
import LayeredBackground from "../components/LayeredBackground";
import FloatingCards from "../components/FloatingCards";
import { optimizePrompt, OptimizationResult } from "../utils/optimizer";

const words = ["Professional", "Creative", "Technical", "Marketing", "Academic"];

// Animation Variants matching premium Apple/Arc aesthetic guidelines
const heroContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const heroChildVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const beforeVariants: Variants = {
  hidden: { opacity: 0, x: -25 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const afterVariants: Variants = {
  hidden: { opacity: 0, x: 25 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const stepsContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const stepCardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const footerVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

// Subtle Section Divider
const SectionDivider = () => (
  <div className="w-full max-w-4xl mx-auto px-6 py-6 flex items-center justify-center opacity-50">
    <div className="w-full border-t border-border" />
  </div>
);

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [result, setResult] = useState<OptimizationResult | null>(null);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Rotating keyword effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleSelectPreset = (presetText: string) => {
    setInputText(presetText);
    // Smooth scroll to input
    if (inputRef.current) {
      inputRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      inputRef.current.focus();
    }
  };

  const handleOptimize = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setIsOptimizing(true);
    // Simulate premium intelligence thinking delay
    setTimeout(() => {
      const optimized = optimizePrompt(inputText);
      setResult(optimized);
      setIsOptimizing(false);

      // Smooth scroll to results
      setTimeout(() => {
        if (resultsRef.current) {
          resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);
    }, 1200);
  };

  const handleClear = () => {
    setInputText("");
    setResult(null);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <main className="flex-1 relative flex flex-col min-h-screen">
      <LayeredBackground />
      
      {/* HEADER NAV BAR */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Custom gold star ✦ */}
          <span className="text-accent text-2xl font-serif leading-none select-none">✦</span>
          <span className="font-serif font-bold text-lg md:text-xl text-primary tracking-tight">PromptForge</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#how-it-works-section" className="text-secondary hover:text-primary text-sm font-semibold transition-colors duration-200">How It Works</a>
          <a href="#templates-section" className="text-secondary hover:text-primary text-sm font-semibold transition-colors duration-200">Templates</a>
          <a href="#before-after-section" className="text-secondary hover:text-primary text-sm font-semibold transition-colors duration-200">Examples</a>
        </nav>
        <div>
          <a 
            href="#templates-section"
            className="px-5 py-2 rounded-full border border-primary/15 hover:border-primary/50 text-secondary hover:text-primary text-sm font-semibold transition-all duration-300 inline-block"
          >
            Get Started
          </a>
        </div>
      </header>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-10 md:pt-16 pb-16 flex-1 flex flex-col items-center">
        
        {/* HERO SECTION CONTAINER (Staggered Load Animation) */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={heroContainerVariants}
          className="w-full flex flex-col items-center"
        >
          {/* Hero badge, titles and subtitles */}
          <motion.div id="hero-section" variants={heroChildVariants} className="text-center w-full max-w-3xl mb-12 flex flex-col items-center">
            
            {/* Title */}
            <h1 className="font-serif text-6xl md:text-8xl font-bold text-primary tracking-tight mb-5 leading-none">
              PromptForge
            </h1>

            {/* Subtitle & Rotating Word */}
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary tracking-tight leading-tight max-w-3xl text-center mb-6">
              Transform Simple Ideas Into <br />
              <span className="relative inline-block text-accent">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[currentWordIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="inline-block"
                  >
                    {words[currentWordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>{" "}
              AI Prompts
            </h2>

            <p className="text-base md:text-lg text-secondary font-medium tracking-wide max-w-lg mt-1">
              Built for developers, students, creators, and professionals.
            </p>
          </motion.div>

          {/* INPUT FORM CONTAINER */}
          <motion.div
            id="input-container"
            variants={heroChildVariants}
            className="w-full max-w-4xl mb-8 relative"
          >
            <form onSubmit={handleOptimize} className="space-y-4">
              {/* Horizontal Glass Input Bar */}
              <div
                className="flex flex-col sm:flex-row items-center gap-3 p-2.5 rounded-3xl relative transition-all duration-300"
                style={{
                  background: "rgba(255, 255, 255, 0.45)",
                  backdropFilter: "blur(24px)",
                  border: "1px solid rgba(212, 175, 55, 0.22)",
                  boxShadow: "0 20px 80px rgba(212, 175, 55, 0.12), 0 0 40px rgba(255, 255, 255, 0.5) inset",
                }}
              >
                {/* Input field or textarea styled as a single line that can expand */}
                <textarea
                  ref={inputRef}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Describe what you want AI to do..."
                  rows={1}
                  className="flex-1 w-full px-5 py-3.5 bg-transparent text-primary placeholder-secondary/65 focus:outline-none text-base md:text-lg transition-all duration-300 resize-none font-sans leading-relaxed"
                  style={{ minHeight: "54px" }}
                  maxLength={2000}
                  onKeyDown={(e) => {
                    // Press Enter to submit (unless Shift+Enter is pressed)
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleOptimize(e);
                    }
                  }}
                />
                
                {/* Action buttons (Clear and Optimize) */}
                <div className="flex items-center gap-2.5 w-full sm:w-auto px-2 pb-2 sm:pb-0">
                  {inputText.trim() && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="px-4 py-2 text-xs font-semibold text-secondary hover:text-accent transition-colors duration-200 cursor-pointer bg-white/70 hover:bg-white rounded-xl border border-border/40"
                    >
                      Clear
                    </button>
                  )}
                  
                  <button
                    type="submit"
                    disabled={isOptimizing || !inputText.trim()}
                    className={`px-7 py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto shadow-md ${
                      !inputText.trim()
                        ? "bg-[#1A1A1A]/40 text-surface/60 cursor-not-allowed"
                        : isOptimizing
                        ? "bg-[#1A1A1A]/80 text-surface cursor-wait"
                        : "bg-[#1A1A1A] hover:bg-black text-surface hover:shadow-lg hover:-translate-y-0.5"
                    }`}
                  >
                    {isOptimizing ? (
                      <>
                        <RefreshCw size={15} className="animate-spin text-accent" />
                        <span>Optimizing...</span>
                      </>
                    ) : (
                      <>
                        <span className="text-accent text-base">✦</span>
                        <span>Optimize Prompt</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Live Analysis Meter (Slides down) */}
              <AnimatePresence>
                {inputText.trim().length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div 
                      className="p-5 rounded-2xl mt-2"
                      style={{
                        background: "rgba(255, 255, 255, 0.4)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(212, 175, 55, 0.15)",
                      }}
                    >
                      <LiveAnalysis input={inputText} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          {/* VISUAL CARDS EXPLAINING PROMPTFORGE */}
          <FloatingCards />

          {/* CATEGORY SELECTOR */}
          <motion.div
            id="category-selector-container"
            variants={heroChildVariants}
            className="w-full max-w-3xl mb-10"
          >
            <CategorySelector
              onSelectPreset={handleSelectPreset}
              currentPresetText={inputText}
            />
          </motion.div>

          {/* Scroll Down Chevron */}
          <motion.div
            variants={heroChildVariants}
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex flex-col items-center gap-1.5 opacity-65 cursor-pointer hover:opacity-100 transition-opacity duration-300 mt-2 mb-4"
            onClick={() => {
              const works = document.getElementById("how-it-works-section");
              if (works) works.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="text-[10px] font-bold tracking-widest text-secondary uppercase font-sans">Scroll</span>
            <span className="text-accent text-lg leading-none select-none">▼</span>
          </motion.div>
        </motion.div>

        {/* RESULTS SECTION */}
        <div ref={resultsRef} id="results-container" className="w-full max-w-3xl scroll-mt-6 mb-8">
          {result && !isOptimizing && (
            <>
              <SectionDivider />
              <ResultsDisplay result={result} />
            </>
          )}
        </div>

        <SectionDivider />

        {/* POPULAR TEMPLATES SECTION */}
        <PopularTemplates onSelectPreset={handleSelectPreset} />

        <SectionDivider />

        {/* BEFORE VS AFTER SHOWCASE */}
        <section id="before-after-section" className="w-full py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-3">
              Prompt Transformation
            </h2>
            <p className="text-secondary text-base mb-10 max-w-xl mx-auto">
              See how minor prompts receive systemic architectural restructuring to produce exact, context-aware answers.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {/* Before Card (Scrolls in from left) */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={beforeVariants}
                className="bg-surface border border-border rounded-2xl p-6 shadow-sm relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 px-3 py-1 bg-red-700/10 border-b border-l border-red-700/20 text-red-800 text-[10px] font-bold uppercase rounded-bl-xl tracking-widest">
                  Original Simple Prompt
                </div>
                <h4 className="font-serif text-base font-bold text-primary mb-4 mt-1">Raw Input</h4>
                <div className="p-4 bg-background rounded-xl border border-border/40 min-h-[140px] text-sm text-secondary font-medium italic">
                  &ldquo;write a linkedin post about AI&rdquo;
                </div>
                <p className="text-xs text-secondary mt-4 leading-relaxed">
                  Lacks explicit persona definition, formatting rules, length parameters, output structures, or brand tone directions.
                </p>
              </motion.div>

              {/* After Card (Scrolls in from right) */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={afterVariants}
                className="bg-surface border border-accent/40 rounded-2xl p-6 shadow-sm relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 px-3 py-1 bg-success/10 border-b border-l border-success/20 text-success text-[10px] font-bold uppercase rounded-bl-xl tracking-widest">
                  Optimized Structured Prompt
                </div>
                <h4 className="font-serif text-base font-bold text-primary mb-4 mt-1">Restructured Blueprint</h4>
                <div className="p-4 bg-[#FAF9F5] rounded-xl border border-accent/10 min-h-[140px] font-mono text-[11px] leading-relaxed text-primary">
                  <span className="text-accent font-bold"># ROLE:</span> You are a Copywriter & Brand Strategist...<br />
                  <span className="text-accent font-bold"># GOAL:</span> Create high-conversion LinkedIn copy discussing AI shifts...<br />
                  <span className="text-accent font-bold"># STYLE:</span> Engaging, structured with bold hooks, Omit chatty greetings...
                </div>
                <p className="text-xs text-secondary mt-4 leading-relaxed">
                  Instructs the LLM systematically, eliminating hallucination rates and generating professional results on the first attempt.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works-section" className="w-full py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-12">
              Three Steps to Optimization
            </h2>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stepsContainerVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-10"
            >
              {/* Step 1 */}
              <motion.div variants={stepCardVariants} className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-surface border border-border shadow-sm text-accent mb-5 font-serif text-xl font-extrabold">
                  01
                </div>
                <h3 className="font-serif text-lg font-bold text-primary mb-2">Enter your idea</h3>
                <p className="text-sm text-secondary leading-relaxed">
                  Input a brief concept, rough goal, or raw command instructions directly into our editor.
                </p>
              </motion.div>

              {/* Step 2 */}
              <motion.div variants={stepCardVariants} className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-surface border border-border shadow-sm text-accent mb-5 font-serif text-xl font-extrabold">
                  02
                </div>
                <h3 className="font-serif text-lg font-bold text-primary mb-2">PromptForge intent checks</h3>
                <p className="text-sm text-secondary leading-relaxed">
                  Our diagnostic parser checks grammatical syntax, extracts optimal roles, and assigns style parameters.
                </p>
              </motion.div>

              {/* Step 3 */}
              <motion.div variants={stepCardVariants} className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-surface border border-border shadow-sm text-accent mb-5 font-serif text-xl font-extrabold">
                  03
                </div>
                <h3 className="font-serif text-lg font-bold text-primary mb-2">Receive optimized prompt</h3>
                <p className="text-sm text-secondary leading-relaxed">
                  Copy your customized, high-density structured prompt ready to run on any major LLM.
                </p>
              </motion.div>

            </motion.div>
          </div>
        </section>

      </div>

      {/* FOOTER - DIGITAL HEROES MANDATORY REQUIREMENTS */}
      <motion.footer
        id="footer-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={footerVariants}
        className="w-full py-12 border-t border-border/60 bg-surface/40 relative z-10"
      >
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <span className="font-serif text-lg font-bold text-primary">PromptForge</span>
            <p className="text-sm text-secondary font-medium">Swastika Bhattacharya</p>
            <a
              href="mailto:bswastika2008@gmail.com"
              className="text-sm text-accent hover:text-accent-hover font-semibold transition-colors duration-200"
            >
              bswastika2008@gmail.com
            </a>
          </div>

          <div className="flex items-center justify-center md:justify-end">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#FAF9F5] border border-border/80 hover:border-accent/40 text-primary font-bold text-sm transition-all duration-300 hover:shadow-sm hover:-translate-y-0.5"
            >
              Built for Digital Heroes
            </a>
          </div>
        </div>
      </motion.footer>

    </main>
  );
}
