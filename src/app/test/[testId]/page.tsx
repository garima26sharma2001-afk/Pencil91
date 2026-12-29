"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Flag,
  Lock,
  RotateCcw,
  Send,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  fetchAllCurriculumData,
  fetchUserPurchases,
  saveTestAttempt,
  type LocalStore,
} from "@/lib/data-service";
import { useAuth } from "@/components/AuthProvider";
import { AIAnswerDrawer } from "@/components/AIAnswerDrawer";
import { UnlockTestModal } from "@/components/UnlockTestModal";
import { VerifiedSolutionCard } from "@/components/VerifiedSolutionCard";
import type { AIMessage, Question, TestRecord } from "@/types/database";
import { cn, formatCurrency, formatTimer } from "@/lib/utils";

export default function TestEnginePage() {
  const params = useParams<{ testId: string }>();
  const testId = params?.testId ?? "";
  const { user } = useAuth();

  const [store, setStore] = useState<LocalStore | null>(null);
  const [purchasedIds, setPurchasedIds] = useState<Set<string>>(new Set());
  const [unlockOpen, setUnlockOpen] = useState(false);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [secondsLeft, setSecondsLeft] = useState<number>(1800);
  const [submitted, setSubmitted] = useState(false);
  const [finalScore, setFinalScore] = useState<number>(0);

  // Per-question AI chat drawer state
  const [aiOpen, setAiOpen] = useState(false);
  const [aiQuestionId, setAiQuestionId] = useState<string | null>(null);
  const [aiThreads, setAiThreads] = useState<Record<string, AIMessage[]>>({});

  useEffect(() => {
    fetchAllCurriculumData().then((data) => {
      setStore(data);
      const t = data.tests.find((x) => x.id === testId);
      if (t) setSecondsLeft(t.duration_minutes * 60);
    });
  }, [testId]);

  useEffect(() => {
    if (!user) {
      setPurchasedIds(new Set());
      return;
    }
    fetchUserPurchases(user.id).then((list) =>
      setPurchasedIds(new Set(list.map((p) => p.test_id)))
    );
  }, [user]);

  const test: TestRecord | null = store?.tests.find((t) => t.id === testId) ?? null;

  // Fallback sample questions if a newly created/unseeded mock test has 0 questions yet
  const questions: Question[] = useMemo(() => {
    if (!store || !test) return [];
    const exact = store.questions.filter((q) => q.test_id === test.id);
    if (exact.length > 0) return exact;
    return [
      {
        id: `${test.id}-sample-1`,
        test_id: test.id,
        type: "mcq",
        question_text: `Sample Question (${test.title}): Which approach ensures maximum accuracy in competitive tests?`,
        options_json: [
          "Skip reading units",
          "Read carefully, solve step-by-step & verify",
          "Guess immediately",
          "Ignore rough work",
        ],
        correct_answer: "Read carefully, solve step-by-step & verify",
        marks: 4,
      },
      {
        id: `${test.id}-sample-2`,
        test_id: test.id,
        type: "short",
        question_text:
          "Briefly summarize the key NCERT theorem or formula you expect to revise from this test topic.",
        options_json: null,
        correct_answer:
          "State the theorem clearly, list given conditions, and verify with a concrete numerical example.",
        marks: 6,
      },
    ];
  }, [store, test]);

  const isUnlocked =
    !!test && (!test.is_paid || purchasedIds.has(test.id) || user?.role === "admin");

  const handleSubmitTest = useCallback(async () => {
    if (!test || submitted) return;
    let score = 0;
    for (const q of questions) {
      const ans = (answers[q.id] ?? "").trim();
      if (!ans) continue;
      if (q.type === "mcq") {
        if (ans === q.correct_answer) score += q.marks;
      } else {
        // Award tentative effort marks (60%+) if student wrote a substantive answer; AI gives detailed feedback
        const wordCount = ans.split(/\s+/).length;
        if (wordCount >= 12) score += Math.round(q.marks * 0.8);
        else if (wordCount >= 4) score += Math.round(q.marks * 0.5);
      }
    }
    setFinalScore(score);
    setSubmitted(true);

    if (user) {
      try {
        await saveTestAttempt({
          user_id: user.id,
          test_id: test.id,
          answers_json: answers,
          score,
        });
      } catch {
        // Non-blocking save
      }
    }
  }, [test, submitted, questions, answers, user]);

  // Countdown timer
  useEffect(() => {
    if (!isUnlocked || submitted || !test) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isUnlocked, submitted, test, handleSubmitTest]);

  if (!store) {
    return <div className="py-24 text-center text-sm text-slate-500">Loading test engine...</div>;
  }

  if (!test) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900">Test not found</h1>
        <Link
          href="/class/class-10"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-sm"
        >
          <ArrowLeft className="h-4 w-4" /> Explore Classes
        </Link>
      </div>
    );
  }

  // Locked Paid Test Gate
  if (!isUnlocked) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="rounded-3xl bg-white border border-amber-200 p-8 shadow-lg text-center space-y-5">
          <div className="h-14 w-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
            <Lock className="h-7 w-7" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
              Paid Test • {formatCurrency(test.price)}
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 mt-3">{test.title}</h1>
            <p className="text-sm text-slate-600 mt-1.5">
              Unlock this premium mock test to access all questions, live timer, score analytics,
              and instant AI step-by-step solutions.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <button
              onClick={() => setUnlockOpen(true)}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm transition-colors"
            >
              Unlock Now for {formatCurrency(test.price)}
            </button>
            <Link
              href={test.chapter_id ? `/chapter/${test.chapter_id}` : "/olympiads"}
              className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50"
            >
              Go Back
            </Link>
          </div>
        </div>
        <UnlockTestModal
          test={unlockOpen ? test : null}
          onClose={() => setUnlockOpen(false)}
          onUnlocked={(id) => setPurchasedIds((prev) => new Set([...prev, id]))}
        />
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];
  const aiQuestion = questions.find((q) => q.id === aiQuestionId) ?? currentQuestion;
  const maxMarks = questions.reduce((sum, q) => sum + q.marks, 0) || test.total_marks;
  const pct = Math.min(100, Math.round((finalScore / maxMarks) * 100));

  const openAIForQuestion = (q: Question) => {
    setAiQuestionId(q.id);
    setAiOpen(true);
  };

  const toggleMark = (qId: string) => {
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  const answeredCount = questions.filter((q) => (answers[q.id] ?? "").trim().length > 0).length;

  const isQuestionChecked = (qId: string) => submitted || checkedIds.has(qId);

  const toggleCheckQuestion = (qId: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  const toggleRowExpand = (qId: string) => {
    setExpandedRows((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
    setCheckedIds((prev) => new Set([...prev, qId]));
  };

  const checkAllAttempted = () => {
    const attempted = questions
      .filter((q) => (answers[q.id] ?? "").trim().length > 0)
      .map((q) => q.id);
    setCheckedIds((prev) => new Set([...prev, ...attempted]));
    setExpandedRows((prev) => new Set([...prev, ...attempted]));
  };

  const revealAllAnswers = () => {
    if (expandedRows.size === questions.length) {
      setExpandedRows(new Set());
    } else {
      const allIds = questions.map((q) => q.id);
      setCheckedIds(new Set(allIds));
      setExpandedRows(new Set(allIds));
    }
  };

  const getQuestionResult = (q: Question): "correct" | "wrong" | "attempted" | "unanswered" => {
    const ans = (answers[q.id] ?? "").trim();
    if (!ans) return "unanswered";
    if (q.type === "mcq") return ans === q.correct_answer ? "correct" : "wrong";
    return "attempted";
  };

  const checkedCorrectCount = questions.filter(
    (q) => isQuestionChecked(q.id) && getQuestionResult(q) === "correct"
  ).length;
  const checkedWrongCount = questions.filter(
    (q) => isQuestionChecked(q.id) && getQuestionResult(q) === "wrong"
  ).length;
  const currentChecked = currentQuestion ? isQuestionChecked(currentQuestion.id) : false;
  const currentHasAnswer = currentQuestion
    ? (answers[currentQuestion.id] ?? "").trim().length > 0
    : false;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Test Bar */}
      <div className="rounded-2xl bg-white border border-slate-200 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="min-w-0">
          <Link
            href={test.chapter_id ? `/chapter/${test.chapter_id}` : "/olympiads"}
            className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to{" "}
            {test.chapter_id ? "Chapter" : "Olympiads"}
          </Link>
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 truncate">
            {test.title}
          </h1>
          <p className="text-xs text-slate-500">
            {questions.length} Questions • {maxMarks} Total Marks • Answered {answeredCount}/
            {questions.length}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-mono text-sm font-extrabold",
              submitted
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : secondsLeft < 180
                  ? "bg-rose-50 border-rose-200 text-rose-600 animate-pulse"
                  : "bg-slate-50 border-slate-200 text-slate-800"
            )}
          >
            <Clock className="h-4 w-4" />
            {submitted ? "Completed" : formatTimer(secondsLeft)}
          </div>

          {!submitted ? (
            <button
              onClick={handleSubmitTest}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-colors"
            >
              <Send className="h-4 w-4" /> Submit Test
            </button>
          ) : (
            <button
              onClick={() => {
                setSubmitted(false);
                setAnswers({});
                setMarked(new Set());
                setCheckedIds(new Set());
                setExpandedRows(new Set());
                setSecondsLeft(test.duration_minutes * 60);
                setCurrentIdx(0);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-bold"
            >
              <RotateCcw className="h-4 w-4" /> Retake
            </button>
          )}
        </div>
      </div>

      {/* Final Score Summary Banner */}
      {submitted && (
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-emerald-600 text-white p-6 sm:p-8 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <Award className="h-8 w-8 text-amber-300" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-100">
                  Test Summary {user ? "• Saved to Profile" : "• Sign in to save history"}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  You scored {finalScore} / {maxMarks} ({pct}%)
                </h2>
                <p className="text-sm text-indigo-100 mt-1">
                  MCQs are auto-graded. Click <strong>&ldquo;Explain / Answer with AI&rdquo;</strong>{" "}
                  on any question below for detailed step-by-step feedback!
                </p>
              </div>
            </div>
            <button
              onClick={() => openAIForQuestion(currentQuestion)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white text-indigo-700 font-extrabold text-sm hover:bg-indigo-50 transition-colors shrink-0"
            >
              <Sparkles className="h-4 w-4" /> Review with AI Tutor
            </button>
          </div>
        </div>
      )}

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card */}
        <div className={cn("space-y-4", aiOpen ? "lg:col-span-6" : "lg:col-span-8")}>
          {currentQuestion && (
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold">
                    Question {currentIdx + 1} of {questions.length}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase">
                    {currentQuestion.type === "mcq"
                      ? "MCQ"
                      : currentQuestion.type === "short"
                        ? "Short Answer"
                        : "Long Answer"}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    {currentQuestion.marks} Marks
                  </span>
                </div>

                <button
                  onClick={() => toggleMark(currentQuestion.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors",
                    marked.has(currentQuestion.id)
                      ? "bg-amber-100 border-amber-300 text-amber-800"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  )}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {marked.has(currentQuestion.id) ? "Marked" : "Mark for Review"}
                </button>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
                {currentQuestion.question_text}
              </h2>

              {/* Answer Input by Question Type */}
              {currentQuestion.type === "mcq" && currentQuestion.options_json ? (
                <div className="space-y-3">
                  {currentQuestion.options_json.map((opt, idx) => {
                    const selected = answers[currentQuestion.id] === opt;
                    const isCorrect = opt === currentQuestion.correct_answer;

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={currentChecked}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt }))
                        }
                        className={cn(
                          "w-full text-left flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border-2 text-sm font-semibold transition-all",
                          currentChecked
                            ? isCorrect
                              ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                              : selected
                                ? "border-rose-400 bg-rose-50 text-rose-900"
                                : "border-slate-200 bg-slate-50 text-slate-500"
                            : selected
                              ? "border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm"
                              : "border-slate-200 bg-white hover:border-indigo-300 text-slate-800"
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              "h-7 w-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0",
                              currentChecked && isCorrect
                                ? "bg-emerald-600 text-white"
                                : currentChecked && selected && !isCorrect
                                  ? "bg-rose-500 text-white"
                                  : selected
                                    ? "bg-indigo-600 text-white"
                                    : "bg-slate-100 text-slate-600"
                            )}
                          >
                            {String.fromCharCode(65 + idx)}
                          </span>
                          {opt}
                        </span>
                        {currentChecked && isCorrect && (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                        )}
                        {currentChecked && selected && !isCorrect && (
                          <XCircle className="h-5 w-5 text-rose-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  <textarea
                    rows={currentQuestion.type === "long" ? 8 : 4}
                    disabled={currentChecked}
                    value={answers[currentQuestion.id] ?? ""}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.id]: e.target.value,
                      }))
                    }
                    placeholder={
                      currentQuestion.type === "long"
                        ? "Write your complete step-by-step proof or long answer here..."
                        : "Write your concise explanation or steps here..."
                    }
                    className="w-full px-4 py-3 rounded-2xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none text-sm leading-relaxed disabled:bg-slate-50"
                  />
                  {currentChecked && (
                    <VerifiedSolutionCard
                      status={currentHasAnswer ? "neutral" : "neutral"}
                      correctAnswer={currentQuestion.correct_answer}
                      solution={currentQuestion.solution}
                    />
                  )}
                </div>
              )}

              {/* Verified Solution Card (exact Key Concept → Steps → Final Answer pattern) */}
              {currentChecked && currentQuestion.type === "mcq" && (() => {
                const res = getQuestionResult(currentQuestion);
                const optIdx = currentQuestion.options_json?.indexOf(currentQuestion.correct_answer) ?? -1;
                const letter = optIdx >= 0 ? String.fromCharCode(65 + optIdx) : null;
                return (
                  <VerifiedSolutionCard
                    status={res === "correct" ? "correct" : res === "wrong" ? "wrong" : "neutral"}
                    correctAnswer={currentQuestion.correct_answer}
                    optionLetter={letter}
                    studentAnswer={answers[currentQuestion.id]}
                    solution={currentQuestion.solution}
                  />
                );
              })()}

              {/* Actions Footer */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    disabled={currentIdx === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs sm:text-sm font-bold text-slate-700"
                  >
                    <ArrowLeft className="h-4 w-4" /> Prev
                  </button>
                  <button
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                    }
                    disabled={currentIdx === questions.length - 1}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-xs sm:text-sm font-bold text-white"
                  >
                    Next <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!submitted && (
                    <button
                      onClick={() => toggleCheckQuestion(currentQuestion.id)}
                      disabled={!currentChecked && !currentHasAnswer}
                      title={
                        !currentChecked && !currentHasAnswer
                          ? "Attempt this question first to check your answer"
                          : undefined
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all disabled:opacity-45 disabled:cursor-not-allowed",
                        currentChecked
                          ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700"
                          : "bg-emerald-600 hover:bg-emerald-700 border-emerald-600 text-white shadow-sm"
                      )}
                    >
                      {currentChecked ? (
                        <>
                          <EyeOff className="h-4 w-4" /> Hide / Retry
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-4 w-4" /> Check Answer
                        </>
                      )}
                    </button>
                  )}

                  <button
                    onClick={() => openAIForQuestion(currentQuestion)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs sm:text-sm font-bold shadow-sm shadow-indigo-200 transition-all"
                  >
                    <Sparkles className="h-4 w-4 text-amber-300" />
                    Explain / Answer with AI
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Compact Question Palette when AI Drawer is open */}
          {aiOpen && (
            <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap gap-2">
              {questions.map((q, idx) => {
                const isAns = (answers[q.id] ?? "").trim().length > 0;
                const isMark = marked.has(q.id);
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentIdx(idx);
                      setAiQuestionId(q.id);
                    }}
                    className={cn(
                      "h-9 w-9 rounded-lg text-xs font-extrabold border transition-all",
                      idx === currentIdx
                        ? "ring-2 ring-indigo-500 ring-offset-1"
                        : "",
                      isMark
                        ? "bg-amber-400 text-white border-amber-500"
                        : isAns
                          ? "bg-emerald-500 text-white border-emerald-600"
                          : "bg-slate-50 text-slate-600 border-slate-200"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Panel: AI Drawer OR Question Palette */}
        {aiOpen ? (
          <div className="lg:col-span-6 lg:sticky lg:top-20 h-[calc(100vh-120px)] min-h-[520px]">
            <AIAnswerDrawer
              open={aiOpen}
              onClose={() => setAiOpen(false)}
              testTitle={test.title}
              question={aiQuestion}
              studentAnswer={aiQuestion ? (answers[aiQuestion.id] ?? "") : ""}
              thread={aiQuestion ? (aiThreads[aiQuestion.id] ?? []) : []}
              onUpdateThread={(qId, msgs) =>
                setAiThreads((prev) => ({ ...prev, [qId]: msgs }))
              }
            />
          </div>
        ) : (
          <aside className="lg:col-span-4 rounded-3xl bg-white border border-slate-200 p-6 shadow-sm space-y-5 lg:sticky lg:top-20">
            <h3 className="text-sm font-extrabold text-slate-900">Question Palette</h3>

            <div className="grid grid-cols-5 gap-2.5">
              {questions.map((q, idx) => {
                const isAns = (answers[q.id] ?? "").trim().length > 0;
                const isMark = marked.has(q.id);
                const checked = isQuestionChecked(q.id);
                const result = getQuestionResult(q);
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIdx(idx)}
                    className={cn(
                      "h-11 rounded-xl text-sm font-extrabold border transition-all",
                      idx === currentIdx ? "ring-2 ring-indigo-500 ring-offset-2" : "",
                      checked && result === "correct"
                        ? "bg-emerald-600 text-white border-emerald-700"
                        : checked && result === "wrong"
                          ? "bg-rose-500 text-white border-rose-600"
                          : isMark
                            ? "bg-amber-400 text-white border-amber-500"
                            : isAns
                              ? "bg-indigo-600 text-white border-indigo-700"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded bg-indigo-600 inline-block" />
                Answered ({answeredCount})
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded bg-slate-200 inline-block" />
                Unanswered ({questions.length - answeredCount})
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded bg-emerald-600 inline-block" />
                Right ({checkedCorrectCount})
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded bg-rose-500 inline-block" />
                Wrong ({checkedWrongCount})
              </div>
              <div className="flex items-center gap-2 col-span-2">
                <span className="h-3.5 w-3.5 rounded bg-amber-400 inline-block" />
                Marked for Review ({marked.size})
              </div>
            </div>

            {!submitted && (
              <button
                onClick={handleSubmitTest}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
              >
                Finish & Submit Test
              </button>
            )}
          </aside>
        )}
      </div>

      {/* DEDICATED CHECK ANSWER COLUMN TABLE (ALL QUESTIONS — EVERY MOCK & OLYMPIAD) */}
      <section className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              Check Answer Sheet — All {questions.length} Questions
            </h3>
            <p className="text-xs text-slate-500">
              Attempt any question above, then click <strong>Check Answer</strong> in its row to
              verify your answer and view the minimum-step solution.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={checkAllAttempted}
              disabled={answeredCount === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold transition-colors"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Check Attempted ({answeredCount})
            </button>
            <button
              onClick={revealAllAnswers}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white text-slate-700 text-xs font-bold transition-colors"
            >
              {expandedRows.size === questions.length ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" /> Hide All Answers
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" /> Show All Answers
                </>
              )}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-bold w-14">Q#</th>
                <th className="px-4 py-3 font-bold">Question</th>
                <th className="px-4 py-3 font-bold w-40">Your Answer</th>
                <th className="px-4 py-3 font-bold w-32">Result</th>
                <th className="px-4 py-3 font-bold w-56 text-right">Check Answer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {questions.map((q, idx) => {
                const ans = (answers[q.id] ?? "").trim();
                const checked = isQuestionChecked(q.id);
                const expanded = expandedRows.has(q.id);
                const result = getQuestionResult(q);

                return (
                  <React.Fragment key={q.id}>
                    <tr
                      className={cn(
                        "hover:bg-slate-50/70 transition-colors",
                        idx === currentIdx ? "bg-indigo-50/40" : ""
                      )}
                    >
                      <td className="px-4 py-3.5 font-extrabold text-slate-800">
                        <button
                          onClick={() => setCurrentIdx(idx)}
                          className="h-8 w-8 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white text-xs font-extrabold transition-colors"
                          title={`Jump to Q${idx + 1}`}
                        >
                          {idx + 1}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 max-w-md">
                        <button
                          onClick={() => setCurrentIdx(idx)}
                          className="text-left text-xs sm:text-sm font-semibold text-slate-900 hover:text-indigo-700 line-clamp-2"
                        >
                          {q.question_text}
                        </button>
                        <span className="inline-block mt-1 text-[10px] font-bold uppercase text-slate-400">
                          {q.type} • {q.marks}m
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        {ans ? (
                          <span className="font-semibold text-slate-800 line-clamp-2">
                            {ans}
                          </span>
                        ) : (
                          <span className="text-slate-400 italic">Not attempted</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        {!checked ? (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-500">
                            {ans ? "Ready" : "Pending"}
                          </span>
                        ) : result === "correct" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                          </span>
                        ) : result === "wrong" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700">
                            <XCircle className="h-3.5 w-3.5" /> Wrong
                          </span>
                        ) : result === "attempted" ? (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800">
                            Self-Check
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                            Skipped
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => toggleRowExpand(q.id)}
                            className={cn(
                              "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors",
                              expanded
                                ? "bg-slate-900 text-white border-slate-900"
                                : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-600 hover:text-white"
                            )}
                          >
                            {expanded ? (
                              <>
                                <EyeOff className="h-3.5 w-3.5" /> Hide
                              </>
                            ) : (
                              <>
                                <Eye className="h-3.5 w-3.5" /> Check Answer
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => {
                              setCurrentIdx(idx);
                              openAIForQuestion(q);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-600 hover:text-white text-xs font-bold transition-colors"
                            title="Explain with AI Tutor"
                          >
                            <Sparkles className="h-3.5 w-3.5" /> AI
                          </button>
                        </div>
                      </td>
                    </tr>

                    {expanded && (() => {
                      const optIdx = q.options_json?.indexOf(q.correct_answer) ?? -1;
                      const letter = optIdx >= 0 ? String.fromCharCode(65 + optIdx) : null;
                      return (
                        <tr className="bg-slate-50/70">
                          <td colSpan={5} className="px-4 sm:px-6 py-4">
                            <VerifiedSolutionCard
                              status={
                                result === "correct"
                                  ? "correct"
                                  : result === "wrong"
                                    ? "wrong"
                                    : "neutral"
                              }
                              correctAnswer={q.correct_answer}
                              optionLetter={letter}
                              studentAnswer={ans || undefined}
                              solution={q.solution}
                            />
                          </td>
                        </tr>
                      );
                    })()}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
