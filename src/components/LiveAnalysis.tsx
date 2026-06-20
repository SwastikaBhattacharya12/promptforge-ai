"use client";

import React, { useMemo } from "react";
import { analyzePromptLive } from "../utils/optimizer";

interface LiveAnalysisProps {
  input: string;
}

export default function LiveAnalysis({ input }: LiveAnalysisProps) {
  const scores = useMemo(() => {
    return analyzePromptLive(input);
  }, [input]);

  const metrics = [
    {
      label: "Clarity",
      value: scores.clarity,
      color: "bg-amber-600",
      description: "Sentence flow & complexity",
    },
    {
      label: "Goal Definition",
      value: scores.goalDefinition,
      color: "bg-emerald-700",
      description: "Direct action verbs & directives",
    },
    {
      label: "Context",
      value: scores.context,
      color: "bg-teal-700",
      description: "Audience & domain background",
    },
    {
      label: "Specificity",
      value: scores.specificity,
      color: "bg-accent",
      description: "Constraints, terms, & details",
    },
  ];

  return (
    <div className="w-full p-6 rounded-2xl border border-border bg-surface shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-5 border-b border-border/50 pb-3 gap-2">
        <h4 className="font-serif text-base font-bold text-primary flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
          Live Prompt Diagnostics
        </h4>
        <span className="text-xs text-secondary font-medium">
          {input.trim() ? "Analyzing structures..." : "Enter prompt to start diagnosis"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, i) => {
          const val = input.trim() ? metric.value : 0;
          return (
            <div key={i} className="flex flex-col">
              <div className="flex items-center justify-between text-sm font-semibold mb-1.5">
                <span className="text-primary">{metric.label}</span>
                <span className="text-secondary tabular-nums">{val}%</span>
              </div>
              
              {/* Progress bar container */}
              <div className="h-2 w-full bg-background rounded-full overflow-hidden">
                <div
                  className={`h-full ${metric.color} transition-all duration-500 ease-out`}
                  style={{ width: `${val}%` }}
                />
              </div>

              <span className="text-[11px] text-secondary/80 mt-1 font-medium">
                {metric.description}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
