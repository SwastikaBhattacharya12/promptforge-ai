export interface LiveAnalysisResult {
  clarity: number;
  specificity: number;
  context: number;
  goalDefinition: number;
}

export interface OptimizationResult {
  optimizedPrompt: string;
  suggestedRole: string;
  goal: string;
  tone: string;
  aiRecommendation: {
    category: string;
    explanation: string;
  };
  score: number;
  suggestions: string[];
  liveScores: LiveAnalysisResult;
}

// Helper to clean up input prompts
function cleanInput(text: string): string {
  return text
    .replace(/^(please|can you|could you|i want to|i need to|help me to|write a|create a)\s+/gi, "")
    .trim();
}

// 1. Live Analysis Heuristics
export function analyzePromptLive(input: string): LiveAnalysisResult {
  const text = input.trim();
  if (!text) {
    return { clarity: 0, specificity: 0, context: 0, goalDefinition: 0 };
  }

  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // --- CLARITY ---
  // Clarity is high if there's decent length, but not overly rambling. Sentence breaks and punctuation help.
  let clarity = 30; // base
  if (wordCount > 5) clarity += 20;
  if (wordCount > 15) clarity += 20;
  if (wordCount > 35) clarity -= 10; // slightly penalize long unformatted texts
  
  const hasPunctuation = /[.!?]/.test(text);
  if (hasPunctuation) clarity += 15;
  
  const averageWordLength = text.length / (wordCount || 1);
  if (averageWordLength > 4.5 && averageWordLength < 7) clarity += 15;
  
  clarity = Math.max(10, Math.min(98, clarity));

  // --- GOAL DEFINITION ---
  // Checks if the prompt contains explicit action verbs (verbs that direct the LLM)
  let goalDefinition = 15;
  const actionVerbs = [
    "write", "create", "build", "design", "make", "explain", "summarize", "refactor",
    "optimize", "draft", "generate", "code", "analyse", "analyze", "list", "develop",
    "debug", "translate", "compare", "evaluate", "implement", "review", "suggest"
  ];
  
  const lowercaseText = text.toLowerCase();
  
  // High score if it starts with an action verb
  const firstWord = words[0]?.toLowerCase() || "";
  if (actionVerbs.includes(firstWord)) {
    goalDefinition += 45;
  } else if (actionVerbs.some(verb => lowercaseText.includes(verb))) {
    goalDefinition += 25;
  }

  // Check for output structure directives
  const formatWords = ["format", "markdown", "json", "bullets", "table", "list", "paragraphs", "code block", "outline"];
  if (formatWords.some(f => lowercaseText.includes(f))) {
    goalDefinition += 25;
  }

  // Check for length constraints
  if (/\b\d+\s*(words|sentences|paragraphs|pages|lines)\b/i.test(text)) {
    goalDefinition += 15;
  }

  goalDefinition = Math.max(15, Math.min(98, goalDefinition));

  // --- CONTEXT ---
  // Looks for background indicators: target audience, domain keywords, prepositions suggesting situational detail
  let context = 15;
  const domainKeywords = [
    "developers", "students", "recruiter", "marketing", "business", "user", "audience",
    "client", "react", "typescript", "linkedin", "youtube", "executive", "exam", "interview",
    "resume", "cv", "startup", "product", "sales", "scientific", "academic"
  ];

  const matchedDomains = domainKeywords.filter(k => lowercaseText.includes(k));
  context += matchedDomains.length * 15;

  // Context clues (for, because, in order to, when, using, role, context, background)
  const contextClues = ["for", "because", "in order to", "when", "using", "under", "within", "role", "context", "background"];
  const matchedClues = contextClues.filter(c => lowercaseText.includes(c));
  context += matchedClues.length * 10;

  // Penalize absolute shortness
  if (wordCount < 6) {
    context = Math.min(context, 35);
  }

  context = Math.max(10, Math.min(98, context));

  // --- SPECIFICITY ---
  // Looks for adjectives, numbers, technical terms, specific negative constraints
  let specificity = 15;

  // Numbers (counts, specs, lengths)
  const numbers = text.match(/\b\d+\b/g);
  if (numbers && numbers.length > 0) {
    specificity += 20;
  }

  // Specificity keywords (specifically, only, do not, avoid, exclude, target, stack, constraint, rule)
  const specificityKeywords = [
    "specifically", "only", "do not", "avoid", "exclude", "must", "should not", "constraint", "guideline", "rule"
  ];
  const matchedSpec = specificityKeywords.filter(k => lowercaseText.includes(k));
  specificity += matchedSpec.length * 15;

  // Technical terms (technologies, formats, styles)
  const techTerms = ["typescript", "react", "next.js", "tailwind", "css", "html", "api", "json", "sql", "seo", "gpt", "claude"];
  const matchedTech = techTerms.filter(t => lowercaseText.includes(t));
  specificity += matchedTech.length * 15;

  if (wordCount < 8) {
    specificity = Math.min(specificity, 30);
  }

  specificity = Math.max(10, Math.min(98, specificity));

  return {
    clarity: Math.round(clarity),
    goalDefinition: Math.round(goalDefinition),
    context: Math.round(context),
    specificity: Math.round(specificity),
  };
}

// 2. Full Optimization
export function optimizePrompt(input: string): OptimizationResult {
  const rawInput = input.trim();
  if (!rawInput) {
    return {
      optimizedPrompt: "",
      suggestedRole: "General AI Assistant",
      goal: "Analyze user instruction",
      tone: "Objective & Professional",
      aiRecommendation: {
        category: "Best for Content Creation",
        explanation: "Provide fluid and context-aware natural language expansion to refine core ideas with editorial quality.",
      },
      score: 0,
      suggestions: [],
      liveScores: { clarity: 0, specificity: 0, context: 0, goalDefinition: 0 },
    };
  }

  const liveScores = analyzePromptLive(rawInput);
  const lowercaseInput = rawInput.toLowerCase();
  
  // Suggested Role
  let suggestedRole = "Professional AI Assistant";
  if (
    lowercaseInput.includes("code") ||
    lowercaseInput.includes("react") ||
    lowercaseInput.includes("typescript") ||
    lowercaseInput.includes("javascript") ||
    lowercaseInput.includes("python") ||
    lowercaseInput.includes("api") ||
    lowercaseInput.includes("css") ||
    lowercaseInput.includes("html") ||
    lowercaseInput.includes("bug") ||
    lowercaseInput.includes("refactor") ||
    lowercaseInput.includes("sql")
  ) {
    suggestedRole = "Senior Software Architect";
  } else if (
    lowercaseInput.includes("linkedin") ||
    lowercaseInput.includes("post") ||
    lowercaseInput.includes("instagram") ||
    lowercaseInput.includes("copy") ||
    lowercaseInput.includes("write") ||
    lowercaseInput.includes("blog") ||
    lowercaseInput.includes("article") ||
    lowercaseInput.includes("newsletter") ||
    lowercaseInput.includes("youtube") ||
    lowercaseInput.includes("script") ||
    lowercaseInput.includes("caption")
  ) {
    suggestedRole = "Copywriter & Brand Strategist";
  } else if (
    lowercaseInput.includes("marketing") ||
    lowercaseInput.includes("campaign") ||
    lowercaseInput.includes("ad") ||
    lowercaseInput.includes("funnel") ||
    lowercaseInput.includes("sales") ||
    lowercaseInput.includes("customer") ||
    lowercaseInput.includes("lead")
  ) {
    suggestedRole = "Chief Marketing Consultant";
  } else if (
    lowercaseInput.includes("business") ||
    lowercaseInput.includes("proposal") ||
    lowercaseInput.includes("pitch") ||
    lowercaseInput.includes("startup") ||
    lowercaseInput.includes("plan") ||
    lowercaseInput.includes("revenue") ||
    lowercaseInput.includes("executive")
  ) {
    suggestedRole = "SaaS Business Strategist";
  } else if (
    lowercaseInput.includes("design") ||
    lowercaseInput.includes("ui") ||
    lowercaseInput.includes("ux") ||
    lowercaseInput.includes("figma") ||
    lowercaseInput.includes("layout") ||
    lowercaseInput.includes("visual") ||
    lowercaseInput.includes("aesthetic") ||
    lowercaseInput.includes("wireframe")
  ) {
    suggestedRole = "Elite UX/UI Designer";
  } else if (
    lowercaseInput.includes("study") ||
    lowercaseInput.includes("exam") ||
    lowercaseInput.includes("learn") ||
    lowercaseInput.includes("notes") ||
    lowercaseInput.includes("academic") ||
    lowercaseInput.includes("thesis") ||
    lowercaseInput.includes("paper") ||
    lowercaseInput.includes("research") ||
    lowercaseInput.includes("teach") ||
    lowercaseInput.includes("explain")
  ) {
    suggestedRole = "Principal Academic Tutor";
  } else if (
    lowercaseInput.includes("data") ||
    lowercaseInput.includes("excel") ||
    lowercaseInput.includes("analyse") ||
    lowercaseInput.includes("analysis") ||
    lowercaseInput.includes("report") ||
    lowercaseInput.includes("statistics") ||
    lowercaseInput.includes("metrics")
  ) {
    suggestedRole = "Lead Data Analyst";
  }

  // Core Goal Extraction
  const cleaned = cleanInput(rawInput);
  let goal = "Fulfill the specified instruction.";
  if (suggestedRole === "Senior Software Architect") {
    goal = `Develop/refactor code focusing on robust architecture: "${cleaned}"`;
  } else if (suggestedRole === "Copywriter & Brand Strategist") {
    goal = `Create high-conversion copy/content: "${cleaned}"`;
  } else if (suggestedRole === "Chief Marketing Consultant") {
    goal = `Design marketing strategies/material: "${cleaned}"`;
  } else if (suggestedRole === "SaaS Business Strategist") {
    goal = `Draft professional business materials: "${cleaned}"`;
  } else if (suggestedRole === "Elite UX/UI Designer") {
    goal = `Draft UX flows or aesthetic interface specifications: "${cleaned}"`;
  } else if (suggestedRole === "Principal Academic Tutor") {
    goal = `Provide a structured explanation or study breakdown: "${cleaned}"`;
  } else if (suggestedRole === "Lead Data Analyst") {
    goal = `Synthesize, parse, or evaluate statistical indicators: "${cleaned}"`;
  } else {
    goal = `Generate structured output for: "${cleaned}"`;
  }

  // Tone
  let tone = "Professional & Objective";
  if (
    lowercaseInput.includes("funny") ||
    lowercaseInput.includes("witty") ||
    lowercaseInput.includes("joke") ||
    lowercaseInput.includes("playful")
  ) {
    tone = "Witty, Engaging, & Playful";
  } else if (
    lowercaseInput.includes("academic") ||
    lowercaseInput.includes("formal") ||
    lowercaseInput.includes("scientific") ||
    lowercaseInput.includes("thesis")
  ) {
    tone = "Academic, Formal, & Rigorous";
  } else if (suggestedRole === "Senior Software Architect" || lowercaseInput.includes("technical")) {
    tone = "Technical, Highly Precise, & Structured";
  } else if (
    suggestedRole === "Chief Marketing Consultant" ||
    lowercaseInput.includes("persuade") ||
    lowercaseInput.includes("sell") ||
    lowercaseInput.includes("pitch")
  ) {
    tone = "Persuasive, Inspiring, & Conversion-Focused";
  } else if (lowercaseInput.includes("easy") || lowercaseInput.includes("simple") || lowercaseInput.includes("explain to")) {
    tone = "Educational, Empathetic, & Accessible";
  } else if (
    lowercaseInput.includes("conversational") ||
    lowercaseInput.includes("friendly") ||
    lowercaseInput.includes("casual")
  ) {
    tone = "Conversational, Friendly, & Natural";
  }

  // AI Recommendation (Capability Categories)
  let aiRecommendation = {
    category: "Best for Content Creation",
    explanation: "Provides fluid and context-aware natural language expansion to refine core ideas with editorial quality.",
  };

  if (suggestedRole === "Senior Software Architect") {
    aiRecommendation = {
      category: "Best for Coding",
      explanation: "Excellent coding reasoning, precise syntax generation, and the ability to maintain logic across complex file structures.",
    };
  } else if (suggestedRole === "Lead Data Analyst") {
    aiRecommendation = {
      category: "Best for Data Analysis",
      explanation: "Requires rigorous mathematical precision, JSON/CSV parsing precision, and reliable code execution validation.",
    };
  } else if (suggestedRole === "Principal Academic Tutor") {
    aiRecommendation = {
      category: "Best for Research",
      explanation: "Strong logical deduction, cross-referencing capabilities, information density, and structured learning outlines.",
    };
  } else if (rawInput.length > 500) {
    aiRecommendation = {
      category: "Best for Long Documents",
      explanation: "Offers a massive context window optimized for synthesizing extensive text inputs and mapping multi-part arguments without loss of precision.",
    };
  } else if (
    lowercaseInput.includes("story") ||
    lowercaseInput.includes("poem") ||
    lowercaseInput.includes("novel") ||
    lowercaseInput.includes("creative") ||
    lowercaseInput.includes("fiction")
  ) {
    aiRecommendation = {
      category: "Best for Creative Writing",
      explanation: "Adapts to rich prose styling, complex narrative pacing, metaphorical themes, and conversational nuances.",
    };
  } else if (
    suggestedRole === "Copywriter & Brand Strategist" ||
    suggestedRole === "Chief Marketing Consultant"
  ) {
    aiRecommendation = {
      category: "Best for Content Creation",
      explanation: "High narrative fidelity, engaging marketing copy, brand voice alignment, and persuasive formatting capabilities.",
    };
  }

  // Suggestions (3-5 suggestions)
  const suggestions: string[] = [];
  if (liveScores.clarity < 65) {
    suggestions.push("Explicitly define the main action verbs (e.g. use 'Refactor', 'Draft', or 'Evaluate' to define output goals).");
  }
  if (liveScores.context < 60) {
    suggestions.push("Describe the specific target audience or system environment (e.g., 'for senior managers', 'in a Next.js environment').");
  }
  if (liveScores.specificity < 60) {
    suggestions.push("Add concrete constraints, such as length parameters, code format styles, or words to actively avoid.");
  }
  if (liveScores.goalDefinition < 65) {
    suggestions.push("Instruct the AI on the exact layout shape you want (e.g. Markdown table, bulleted summaries, or code blocks).");
  }

  // Fallbacks if scores are already high
  if (suggestions.length < 3) {
    suggestions.push("Provide 1-2 examples of the desired style or output format to guide the AI's generation (few-shot prompting).");
  }
  if (suggestions.length < 3) {
    suggestions.push("State what elements, sections, or styles the AI should *avoid* including in the response to save refinement cycles.");
  }
  if (suggestions.length < 4) {
    suggestions.push("Instruct the model to explain its reasoning or step-by-step logic before returning the final solution.");
  }

  // Aggregate Quality Score
  const aggregateScore = Math.round(
    (liveScores.clarity + liveScores.context + liveScores.specificity + liveScores.goalDefinition) / 4
  );

  // Generate Optimized Prompt
  const contextSection = suggestedRole === "Senior Software Architect" 
    ? "The project is built using modern software practices. The environment should support clean architecture, readability, and performance."
    : suggestedRole === "Copywriter & Brand Strategist" || suggestedRole === "Chief Marketing Consultant"
    ? "The target audience expects highly engaging, persuasive, and clear communication. The layout must capture attention quickly."
    : "This will be reviewed by professionals. The response must be informative, objective, and easy to parse.";

  const formatSection = suggestedRole === "Senior Software Architect"
    ? "- Return clean, production-ready code blocks with standard indentation.\n- Include inline comments explaining complex block logic.\n- Avoid verbose introductions; start with code or direct implementation notes."
    : "- Structure the copy using clear subheadings, bullet points, and bold text hooks.\n- Separate thoughts with generous paragraph spacing to optimize readability.\n- Start directly with the generated copy, skipping chatty greetings.";

  const optimizedPrompt = `# ROLE
You are an elite ${suggestedRole} with deep expertise in executing high-level tasks.

# GOAL
Your objective is to: ${goal.replace(/"/g, "")}.

# CONTEXT & BACKGROUND
${contextSection}
Core concept: ${cleaned}

# CRITICAL CONSTRAINTS & STYLE
- Tone: ${tone}
- Directness: Start directly with the solution. Avoid conversational filler or meta-introductions (like "Sure, here is...").
- Precision: Ensure all statements or lines are highly actionable and accurate. Do not include vague generalizations.
- Style: Professional, concise, and structured.

# OUTPUT FORMAT
${formatSection}
`;

  return {
    optimizedPrompt,
    suggestedRole,
    goal,
    tone,
    aiRecommendation,
    score: aggregateScore,
    suggestions: suggestions.slice(0, 5),
    liveScores,
  };
}

// Preset Category Prompts
export const CategoryPresets = [
  {
    id: "content-writing",
    name: "Content Writing",
    icon: "Edit3",
    preset: "write a blog article about how remote work is changing typography preferences in web design",
  },
  {
    id: "coding",
    name: "Coding",
    icon: "Code",
    preset: "create a typescript react hook for paginating custom API tables with search filter debounce",
  },
  {
    id: "marketing",
    name: "Marketing",
    icon: "Megaphone",
    preset: "write a marketing landing page headline and body copy for a premium sand-colored mechanical keyboard",
  },
  {
    id: "design",
    name: "Design",
    icon: "Palette",
    preset: "write a detailed visual UI specification including spacing, colors, and shadows for a mobile banking dashboard card",
  },
  {
    id: "business",
    name: "Business",
    icon: "Briefcase",
    preset: "draft a seed-funding pitch email to angel investors describing an automated serverless deployment service",
  },
  {
    id: "study",
    name: "Study",
    icon: "BookOpen",
    preset: "explain the key differences between next.js app router layout files and page files with simple analogies",
  },
];

// Preset Popular Templates
export const PopularTemplatesData = [
  {
    title: "LinkedIn Post",
    description: "Viral professional post about AI trends & tech shifts",
    preset: "Write an engaging LinkedIn post about why developer experience (DX) is the next big competitive advantage for startups. Keep it professional yet punchy with bullet points and spacing.",
  },
  {
    title: "Blog Article",
    description: "Structured outline and intro for SEO blog posts",
    preset: "Create an SEO-optimized blog post outline about 'The Rise of Minimalist Web Design in 2026'. Include a catchy introduction paragraph and headings for 4 main sections.",
  },
  {
    title: "React Component",
    description: "TypeScript React UI component with Tailwind",
    preset: "Build a responsive React component in TypeScript for a testimonial carousel. Use Tailwind CSS for modern glassmorphic styles and Lucide React icons for controls.",
  },
  {
    title: "Landing Page Copy",
    description: "High-conversion headline, benefits, and CTA",
    preset: "Write premium landing page copy for a SaaS app named 'ZenFlow' that automates calendar planning. Include a hero headline, a subheadline, three bulleted features, and a CTA.",
  },
  {
    title: "Business Proposal",
    description: "Formal structure for pitching client projects",
    preset: "Draft a formal project proposal outline for building a custom e-commerce web app for a boutique coffee roaster. Section titles should cover Project Scope, Timeline, and Pricing.",
  },
  {
    title: "Study Notes",
    description: "Summarized key concepts and active recall quiz",
    preset: "Summarize the concept of 'Big O Notation' in computer science. Provide brief definitions for O(1), O(log n), O(n), and O(n^2), followed by 3 active recall questions.",
  },
  {
    title: "Interview Prep",
    description: "Role-specific behavior & coding Q&As",
    preset: "Create an interview preparation guide for a Senior React Developer position. Focus on 3 behavioral questions (STAR method) and 2 common technical questions on React 19.",
  },
  {
    title: "YouTube Script",
    description: "Hook, introduction, main body, and CTA breakdown",
    preset: "Draft a YouTube video script intro (first 90 seconds) explaining the benefits of learning Vim in 2026. Make the hook extremely engaging, followed by a brief intro and channel CTA.",
  },
];
