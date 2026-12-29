import { NextRequest, NextResponse } from "next/server";
import type { AIAnswerResponse, AIMessage } from "@/types/database";

interface RequestPayload {
  testTitle?: string;
  question: string;
  questionType: "mcq" | "short" | "long";
  options?: string[] | null;
  correctAnswer?: string;
  solution?: string;
  studentAnswer?: string;
  followUpMessages?: AIMessage[];
  userMessage?: string;
}

function detectProvider(apiKey: string): "gemini" | "openai" {
  const forced = process.env.AI_PROVIDER?.trim().toLowerCase();
  if (forced === "gemini" || forced === "openai") return forced;
  if (apiKey.startsWith("sk-")) return "openai";
  return "gemini";
}

function buildSystemPrompt(): string {
  return [
    "You are Pencil91 Olympiad Coach, an expert teacher for Indian & International School Olympiads (SOF IMO/NSO/IEO, SilverZone, IOQM, AMC 8/10, SASMO, Kangaroo, IJSO, IMO Global) and New NCERT (Classes 8–10).",
    "ALWAYS solve using the SHORTEST, fastest exam-winning method (minimum steps — 2 to 4 crisp lines) so students save time and score high under exam pressure.",
    "Use plain Unicode math symbols (√, ², ³, ×, ÷, ≠, ≤, ≥, π, ⇒) and crisp Markdown bullets. Never write fluffy filler like 'read the prompt carefully' or 'eliminate options'.",
    "Structure initial explanations as: (1) ⚡ Minimum-Step Method (formula/shortcut + exact working), (2) ✅ Final Answer, (3) 💬 Feedback on Student's Attempt.",
  ].join("\n");
}

function buildUserPrompt(payload: RequestPayload): string {
  const lines = [
    payload.testTitle ? `Test: ${payload.testTitle}` : "",
    `Question Type: ${payload.questionType.toUpperCase()}`,
    `Question: ${payload.question}`,
    payload.options?.length ? `Options: ${payload.options.join(" | ")}` : "",
    payload.correctAnswer ? `Answer Key: ${payload.correctAnswer}` : "",
    payload.solution ? `Fastest Minimum-Step Working: ${payload.solution}` : "",
    payload.studentAnswer?.trim()
      ? `Student's Submitted Answer: ${payload.studentAnswer.trim()}`
      : "Student's Submitted Answer: (Not attempted yet)",
  ].filter(Boolean);

  if (payload.userMessage?.trim()) {
    lines.push("", `Student's Follow-up Doubt: ${payload.userMessage.trim()}`);
  } else {
    lines.push(
      "",
      "Give the fastest minimum-step Olympiad solution, exact final answer, and crisp feedback on the student's attempt."
    );
  }
  return lines.join("\n");
}

function buildDemoTutorResponse(payload: RequestPayload): AIAnswerResponse {
  const studentAns = payload.studentAnswer?.trim() ?? "";
  const ref = payload.correctAnswer?.trim() ?? "";
  const fastSol = payload.solution?.trim() ?? "";

  if (payload.userMessage?.trim()) {
    const q = payload.userMessage.trim();
    const core = fastSol || ref || "Apply the core rule directly.";
    return {
      provider: "demo",
      model: "pencil91-verified-solver",
      answer: `### Re: "${q}"
${core}

**Quick check:** Substitute a small test number (like \`1\` or \`2\`) or check units to verify this step fast.`,
    };
  }

  let feedback = "Not attempted yet — try solving mentally using the shortcut above, then compare!";
  if (studentAns) {
    if (payload.questionType === "mcq") {
      const isCorrect = ref && studentAns.toLowerCase() === ref.toLowerCase();
      feedback = isCorrect
        ? `Correct! **${studentAns}** matches the answer key.`
        : `You picked **${studentAns}**, but the right answer is **${ref}**. Use the shortcut above to save time and avoid this trap.`;
    } else {
      const overlap = (fastSol || ref)
        .toLowerCase()
        .split(/\W+/)
        .filter((w) => w.length > 3 && studentAns.toLowerCase().includes(w)).length;
      feedback =
        overlap >= 2
          ? "Solid attempt — you hit the key concept! Trim any extra lines and box your final value."
          : "Good start. Match the key formula/step shown above to write a shorter, full-marks solution.";
    }
  }

  const optIdx =
    payload.questionType === "mcq" && payload.options?.length
      ? payload.options.indexOf(ref)
      : -1;
  const optLabel = optIdx >= 0 ? `(${String.fromCharCode(65 + optIdx)}) ` : "";

  const solutionBlock = fastSol
    ? fastSol
    : payload.questionType === "mcq"
      ? `**Key concept:** Verify each option against the core rule asked in the question.\n1. **Check the given values:** Match directly against the rule to confirm **${optLabel}${ref}**.`
      : `**Key concept:** State the governing rule, substitute values cleanly, and conclude.\n1. **Solution:** ${ref}`;

  const feedbackLine = studentAns
    ? `\n\n### Your Attempt\n${feedback}`
    : "";

  const answer = `${solutionBlock}

### Final Answer
**${optLabel}${ref || "See working above"}**${feedbackLine}`;

  return {
    answer,
    keyConcepts: ["Verified minimum-step solution"],
    feedback,
    provider: "demo",
    model: "pencil91-verified-solver",
  };
}

export async function POST(req: NextRequest) {
  let payload: RequestPayload;
  try {
    payload = (await req.json()) as RequestPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!payload?.question?.trim()) {
    return NextResponse.json({ error: "Question text is required." }, { status: 400 });
  }

  const apiKey = process.env.AI_API_KEY?.trim();
  const isPlaceholder =
    !apiKey ||
    apiKey.includes("your-gemini-or-openai-api-key") ||
    apiKey.length < 12;

  if (isPlaceholder) {
    return NextResponse.json(buildDemoTutorResponse(payload));
  }

  const provider = detectProvider(apiKey);
  const systemPrompt = buildSystemPrompt();
  const userPrompt = buildUserPrompt(payload);
  const history = Array.isArray(payload.followUpMessages) ? payload.followUpMessages.slice(-8) : [];

  try {
    if (provider === "gemini") {
      const model = process.env.AI_MODEL?.trim() || "gemini-2.5-flash";
      const contents = [
        ...history.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        { role: "user", parts: [{ text: userPrompt }] },
      ];

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      if (!res.ok) {
        const errText = await res.text();
        console.error("Gemini API error:", res.status, errText);
        return NextResponse.json(buildDemoTutorResponse(payload));
      }

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ||
        "Could not generate an explanation right now. Please try again.";

      return NextResponse.json({
        answer: text,
        provider: "gemini",
        model,
      } satisfies AIAnswerResponse);
    }

    // OpenAI Chat Completions
    const model = process.env.AI_MODEL?.trim() || "gpt-4o-mini";
    const messages = [
      { role: "system", content: systemPrompt },
      ...history.map((m) => ({ role: m.role, content: m.content })),
      { role: "user", content: userPrompt },
    ];

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.4,
        max_tokens: 1024,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("OpenAI API error:", res.status, errText);
      return NextResponse.json(buildDemoTutorResponse(payload));
    }

    const data = await res.json();
    const text =
      data?.choices?.[0]?.message?.content ||
      "Could not generate an explanation right now. Please try again.";

    return NextResponse.json({
      answer: text,
      provider: "openai",
      model,
    } satisfies AIAnswerResponse);
  } catch (err) {
    console.error("AI route error:", err);
    return NextResponse.json(buildDemoTutorResponse(payload));
  }
}
