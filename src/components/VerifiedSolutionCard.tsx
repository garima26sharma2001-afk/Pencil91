"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CheckCircle2, ShieldCheck, Sparkles, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ParsedSolution {
  keyConcept: string | null;
  steps: string[];
  raw: string;
}

function parseSolutionText(text: string): ParsedSolution {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  let keyConcept: string | null = null;
  const steps: string[] = [];

  for (const line of lines) {
    // Match "**Key concept:** ...", "**Rule:** ...", "**Formula:** ...", "**Shortcut:** ..." etc.
    const kcMatch = line.match(
      /^\*\*(Key concept|Rule|Formula|Shortcut|Identity|Definition|Pattern|Fact|Pythagoras Triple|Divisibility|Leap year rule|Volume ratio shortcut|Cycle[^*]*|Prime factorise[^*]*|Mod \d+[^*]*|Convert[^*]*)(?:\s*:\*\*|\*\*:\s*)\s*(.+)$/i
    );
    if (!keyConcept && kcMatch) {
      keyConcept = kcMatch[2].trim();
      continue;
    }

    // Numbered steps or bullets
    const stepMatch = line.match(/^(?:\d+\.\s*|[-•]\s*)(.+)$/);
    if (stepMatch) {
      steps.push(stepMatch[1].trim());
    } else if (!keyConcept && steps.length === 0) {
      keyConcept = line.replace(/^\*\*[^*:]+:\*\*\s*/, "").trim();
    } else {
      steps.push(line);
    }
  }

  return { keyConcept, steps, raw: text };
}

interface VerifiedSolutionCardProps {
  status: "correct" | "wrong" | "neutral";
  correctAnswer: string;
  optionLetter?: string | null;
  studentAnswer?: string;
  solution?: string;
}

export function VerifiedSolutionCard({
  status,
  correctAnswer,
  optionLetter,
  studentAnswer,
  solution,
}: VerifiedSolutionCardProps) {
  const parsed = solution ? parseSolutionText(solution) : null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3.5 shadow-sm">
      {/* Top Status Row (matches screenshot: ✓ Correct | Verified solution) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold",
            status === "correct"
              ? "bg-emerald-100 text-emerald-800"
              : status === "wrong"
                ? "bg-rose-100 text-rose-700"
                : "bg-indigo-100 text-indigo-800"
          )}
        >
          {status === "correct" ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" /> Correct
            </>
          ) : status === "wrong" ? (
            <>
              <XCircle className="h-3.5 w-3.5" /> Incorrect
              {studentAnswer ? ` (You picked ${studentAnswer})` : ""}
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" /> Step-by-Step Solution
            </>
          )}
        </span>

        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[11px] font-bold">
          <ShieldCheck className="h-3.5 w-3.5" /> Verified solution
        </span>
      </div>

      {/* Key Concept Box (soft Indigo tint matching screenshot) */}
      {parsed?.keyConcept && (
        <div className="rounded-xl bg-indigo-50/90 border border-indigo-200/80 px-4 py-3 space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
            Key concept
          </p>
          <div className="prose-pencil91 prose-pencil91-sm text-indigo-950 font-medium [&_p]:mb-0">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {parsed.keyConcept}
            </ReactMarkdown>
          </div>
        </div>
      )}

      {/* Numbered Steps with Circle Badges */}
      {parsed && parsed.steps.length > 0 && (
        <div className="space-y-2.5">
          {parsed.steps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <span className="h-6 w-6 rounded-full bg-slate-100 border border-slate-300 text-slate-700 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <div className="prose-pencil91 prose-pencil91-sm text-slate-800 flex-1 min-w-0 [&_p]:mb-0">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{step}</ReactMarkdown>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Final Answer Box (Emerald pill matching screenshot: Final answer (C)) */}
      <div className="rounded-xl bg-emerald-600 text-white px-4 py-2.5 flex flex-wrap items-center gap-2 text-xs sm:text-sm font-extrabold shadow-sm">
        <span className="text-emerald-100 font-semibold">Final answer</span>
        <span>
          {optionLetter ? `(${optionLetter}) ` : ""}
          {correctAnswer}
        </span>
      </div>
    </div>
  );
}
