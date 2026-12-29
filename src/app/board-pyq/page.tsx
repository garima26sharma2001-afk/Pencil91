"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FlaskConical,
  Menu,
  Sigma,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import {
  CLASS_10_BOARD_PYQS,
  type BoardPYQ,
  type BoardSection,
  type BoardSubject,
} from "@/lib/class10-board-pyqs";
import { cn } from "@/lib/utils";
import { AIAnswerDrawer } from "@/components/AIAnswerDrawer";
import type { AIMessage, Question } from "@/types/database";

const MASTERED_KEY = "pencil91_board_pyq_mastered_v1";

const SECTION_TABS: { id: "all" | BoardSection; code: string; label: string; marks: string }[] = [
  { id: "all", code: "★", label: "All", marks: "A–E" },
  { id: "A", code: "A", label: "MCQ", marks: "1 mark" },
  { id: "B", code: "B", label: "VSA", marks: "2 marks" },
  { id: "C", code: "C", label: "SA", marks: "3 marks" },
  { id: "D", code: "D", label: "LA", marks: "5 marks" },
  { id: "E", code: "E", label: "Case Study", marks: "4 marks" },
];

function toQuestionObject(item: BoardPYQ): Question {
  const formattedSol = [
    `**Given / Rule:** ${item.givenOrRule}`,
    ...item.steps.map((s, i) => `${i + 1}. **${s.label}** *(${s.marks})*: ${s.content}`),
    `**Final Answer:** ${item.finalAnswer}`,
    `> **Examiner Tip:** ${item.examinerTip}`,
  ].join("\n\n");

  return {
    id: item.id,
    test_id: "cbse-class-10-board-pyq",
    type:
      item.format === "mcq" || item.format === "assertion-reason"
        ? "mcq"
        : item.section === "D" || item.section === "E"
          ? "long"
          : "short",
    question_text: item.passage
      ? `${item.passage}\n\n${item.question}`
      : item.assertion && item.reason
        ? `Assertion (A): ${item.assertion}\nReason (R): ${item.reason}`
        : item.question,
    options_json: item.options ?? null,
    correct_answer: item.correctOption ?? item.finalAnswer,
    solution: formattedSol,
    marks: item.marks,
  };
}

export default function BoardPYQPage() {
  const [subject, setSubject] = useState<BoardSubject>("Mathematics");
  const [chapter, setChapter] = useState<string>("all");
  const [section, setSection] = useState<"all" | BoardSection>("all");
  const [year, setYear] = useState<string>("all");

  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [masteredIds, setMasteredIds] = useState<Set<string>>(new Set());
  const [mobileDrawer, setMobileDrawer] = useState(false);

  const [aiItem, setAiItem] = useState<BoardPYQ | null>(null);
  const [aiThreads, setAiThreads] = useState<Record<string, AIMessage[]>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(MASTERED_KEY);
      if (saved) setMasteredIds(new Set(JSON.parse(saved)));
    } catch {
      // Ignore
    }
  }, []);

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        window.localStorage.setItem(MASTERED_KEY, JSON.stringify([...next]));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const subjectQuestions = useMemo(
    () => CLASS_10_BOARD_PYQS.filter((q) => q.subject === subject),
    [subject]
  );

  const chaptersWithCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of subjectQuestions) {
      map.set(q.chapter, (map.get(q.chapter) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [subjectQuestions]);

  const chapterQuestions = useMemo(
    () =>
      chapter === "all"
        ? subjectQuestions
        : subjectQuestions.filter((q) => q.chapter === chapter),
    [subjectQuestions, chapter]
  );

  const yearsWithCounts = useMemo(() => {
    const map = new Map<number, number>();
    for (const q of chapterQuestions) {
      if (section === "all" || q.section === section) {
        map.set(q.year, (map.get(q.year) ?? 0) + 1);
      }
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [chapterQuestions, section]);

  const filtered = useMemo(
    () =>
      chapterQuestions
        .filter((q) => section === "all" || q.section === section)
        .filter((q) => year === "all" || String(q.year) === year)
        .sort((a, b) => b.year - a.year || a.section.localeCompare(b.section)),
    [chapterQuestions, section, year]
  );

  const handleSubjectSwitch = (nextSub: BoardSubject) => {
    setSubject(nextSub);
    setChapter("all");
    setSection("all");
    setYear("all");
  };

  const handleChapterSwitch = (nextCh: string) => {
    setChapter(nextCh);
    setYear("all");
    setMobileDrawer(false);
  };

  const allRevealed =
    filtered.length > 0 && filtered.every((item) => revealedIds.has(item.id));

  const SidebarContent = (
    <div className="flex flex-col lg:flex-row h-full gap-3">
      {/* COLUMN 1: CLASS + SUBJECTS */}
      <aside className="lg:w-56 shrink-0 rounded-2xl bg-white border border-slate-200 p-3.5 flex flex-col gap-4 shadow-sm lg:sticky lg:top-20 lg:h-[calc(100vh-100px)] overflow-y-auto">
        <div className="rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-3.5 flex items-center gap-2.5">
          <span className="h-9 w-9 rounded-lg bg-white/20 flex items-center justify-center font-display font-extrabold text-sm">
            10
          </span>
          <div>
            <p className="text-xs font-extrabold leading-tight">CBSE Class 10</p>
            <p className="text-[10px] text-emerald-100">Board PYQ Bank</p>
          </div>
        </div>

        <div className="space-y-1">
          <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Subjects
          </p>
          {(["Mathematics", "Science"] as BoardSubject[]).map((sub) => {
            const Icon = sub === "Mathematics" ? Sigma : FlaskConical;
            const active = subject === sub;
            const subQs = CLASS_10_BOARD_PYQS.filter((q) => q.subject === sub);
            const done = subQs.filter((q) => masteredIds.has(q.id)).length;

            return (
              <button
                key={sub}
                onClick={() => handleSubjectSwitch(sub)}
                className={cn(
                  "w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs font-bold transition-all border",
                  active
                    ? "bg-indigo-50 text-indigo-700 border-indigo-200 shadow-sm"
                    : "text-slate-700 hover:bg-slate-50 border-transparent"
                )}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={cn(
                      "h-6 w-6 rounded-full border-2 flex items-center justify-center shrink-0",
                      active
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-slate-300 text-slate-400"
                    )}
                  >
                    <Icon className="h-3 w-3" />
                  </span>
                  <span className="truncate">{sub}</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400">
                  {done}/{subQs.length}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-auto pt-3 border-t border-slate-100 space-y-2">
          <Link
            href="/class/class-10"
            className="flex items-center gap-2.5 p-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-900 transition-colors"
          >
            <BookOpen className="h-4 w-4 text-indigo-600 shrink-0" />
            <div>
              <p className="text-[11px] font-extrabold leading-tight">NCERT Notes</p>
              <p className="text-[10px] text-indigo-700">Class 10 Chapters</p>
            </div>
          </Link>
          <Link
            href="/olympiads?class=class-10"
            className="flex items-center gap-2.5 p-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 transition-colors"
          >
            <Trophy className="h-4 w-4 text-amber-600 shrink-0" />
            <div>
              <p className="text-[11px] font-extrabold leading-tight">Olympiad Papers</p>
              <p className="text-[10px] text-amber-700">India & Global</p>
            </div>
          </Link>
        </div>
      </aside>

      {/* COLUMN 2: CHAPTERS LIST */}
      <aside className="lg:w-72 shrink-0 rounded-2xl bg-white border border-slate-200 p-3 shadow-sm flex flex-col lg:sticky lg:top-20 lg:h-[calc(100vh-100px)] overflow-hidden">
        <div className="px-2 pb-2.5 mb-1.5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {subject}
            </p>
            <p className="text-xs font-extrabold text-slate-900">
              {chaptersWithCounts.length} Chapters
            </p>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-500">
            PYQs
          </span>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1 pr-1">
          <button
            onClick={() => handleChapterSwitch("all")}
            className={cn(
              "w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs font-bold border transition-all",
              chapter === "all"
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                : "bg-white text-slate-800 border-transparent hover:bg-slate-50"
            )}
          >
            <span>All {subject} Chapters</span>
            <span
              className={cn(
                "text-[11px] font-bold tabular-nums",
                chapter === "all" ? "text-indigo-100" : "text-slate-400"
              )}
            >
              {subjectQuestions.length}
            </span>
          </button>

          {chaptersWithCounts.map((ch, idx) => {
            const active = chapter === ch.name;
            return (
              <button
                key={ch.name}
                onClick={() => handleChapterSwitch(ch.name)}
                className={cn(
                  "w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left border transition-all",
                  active
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                    : "bg-white text-slate-800 border-transparent hover:bg-slate-50 hover:border-slate-200"
                )}
              >
                <span className="flex items-start gap-2.5 min-w-0">
                  <span
                    className={cn(
                      "text-[11px] font-extrabold tabular-nums mt-0.5 shrink-0",
                      active ? "text-indigo-200" : "text-slate-400"
                    )}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-bold leading-snug line-clamp-2">
                    {ch.name.replace(/^Ch \d+:\s*/, "")}
                  </span>
                </span>
                <span
                  className={cn(
                    "text-[11px] font-bold tabular-nums shrink-0",
                    active ? "text-indigo-100" : "text-slate-400"
                  )}
                >
                  {ch.count}
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 py-4 sm:py-5">
      {/* Mobile Drawer Trigger */}
      <div className="lg:hidden mb-3 flex items-center justify-between gap-2 rounded-2xl bg-white border border-slate-200 px-3.5 py-2.5 shadow-sm">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
            CBSE Class 10 • {subject}
          </p>
          <p className="text-xs font-extrabold text-slate-900 truncate">
            {chapter === "all" ? `All ${subject} Chapters` : chapter}
          </p>
        </div>
        <button
          onClick={() => setMobileDrawer(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shrink-0"
        >
          <Menu className="h-4 w-4" /> Chapters
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileDrawer && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setMobileDrawer(false)}
          />
          <div className="relative z-10 w-[88%] max-w-md bg-slate-50 h-full p-3 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
              <p className="text-sm font-extrabold text-slate-900">Subjects & Chapters</p>
              <button
                onClick={() => setMobileDrawer(false)}
                className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {SidebarContent}
          </div>
        </div>
      )}

      {/* 3-COLUMN WORKSPACE */}
      <div className="flex flex-col lg:flex-row gap-4 items-start">
        <div className="hidden lg:block shrink-0">{SidebarContent}</div>

        {/* COLUMN 3: QUESTIONS PANE */}
        <section className="flex-1 min-w-0 w-full space-y-4">
          {/* Top Section Tabs (exact screenshot A MCQ | B VSA | C SA | D LA | E Case Study) */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {SECTION_TABS.map((t) => {
              const active = section === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSection(t.id)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2.5 rounded-2xl border text-left transition-all",
                    active
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300"
                  )}
                >
                  <span
                    className={cn(
                      "text-sm font-extrabold shrink-0",
                      active ? "text-amber-300" : "text-indigo-600"
                    )}
                  >
                    {t.code}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{t.label}</p>
                    <p
                      className={cn(
                        "text-[10px] hidden sm:block",
                        active ? "text-indigo-100" : "text-slate-400"
                      )}
                    >
                      {t.marks}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Heading + Year Pills + Expand All */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {section === "all"
                    ? `All Sections (A–E) • ${filtered.length} questions`
                    : `Section ${section} • ${filtered.length} question${filtered.length === 1 ? "" : "s"}`}
                </p>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {chapter === "all" ? `${subject} Board PYQs` : chapter} ({filtered.length} Qs)
                </h1>
              </div>

              <button
                onClick={() =>
                  setRevealedIds(
                    allRevealed ? new Set() : new Set(filtered.map((q) => q.id))
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition-colors"
              >
                {allRevealed ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" /> Hide All Answers
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" /> Expand All Answers
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setYear("all")}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors",
                  year === "all"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"
                )}
              >
                All years
              </button>
              {yearsWithCounts.map(([yr, cnt]) => (
                <button
                  key={yr}
                  onClick={() => setYear(String(yr))}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors",
                    year === String(yr)
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"
                  )}
                >
                  {yr} <span className="opacity-70 ml-0.5">{cnt}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Question List + Optional AI Drawer */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            <div
              className={cn(
                "rounded-3xl bg-white border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden",
                aiItem ? "xl:col-span-7" : "xl:col-span-12"
              )}
            >
              {filtered.length === 0 ? (
                <div className="py-16 text-center space-y-2">
                  <p className="text-sm font-bold text-slate-700">
                    No questions in this filter combination
                  </p>
                  <button
                    onClick={() => {
                      setSection("all");
                      setYear("all");
                    }}
                    className="text-xs font-bold text-indigo-600 hover:underline"
                  >
                    Show all sections & years
                  </button>
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const revealed = revealedIds.has(item.id);
                  const mastered = masteredIds.has(item.id);
                  const chosen = selectedOptions[item.id];
                  const isMcq = !!item.options?.length;

                  return (
                    <article key={item.id} className="p-5 space-y-3.5 hover:bg-slate-50/40 transition-colors">
                      <div className="flex items-start gap-3.5">
                        <span className="text-xs font-extrabold text-indigo-600 mt-1 w-7 shrink-0">
                          Q{idx + 1}
                        </span>
                        <div className="flex-1 min-w-0 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-[11px] font-semibold text-slate-500">
                              {item.year} Board Exam · Section {item.section} ({item.marks}M) ·{" "}
                              {item.chapter.replace(/^Ch \d+:\s*/, "")}
                            </p>
                            <button
                              onClick={() => toggleMastered(item.id)}
                              className={cn(
                                "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors",
                                mastered
                                  ? "bg-emerald-600 text-white border-emerald-600"
                                  : "bg-white text-slate-400 border-slate-200 hover:border-emerald-400 hover:text-emerald-700"
                              )}
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              {mastered ? "Done" : "Mark"}
                            </button>
                          </div>

                          {item.passage && (
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 leading-relaxed">
                              {item.passage}
                            </div>
                          )}

                          <p className="text-sm sm:text-[15px] font-bold text-slate-900 whitespace-pre-line leading-relaxed">
                            {item.question}
                          </p>

                          {item.assertion && item.reason && (
                            <div className="rounded-xl bg-indigo-50/50 border border-indigo-200/60 p-3 space-y-1 text-xs text-slate-800">
                              <p>
                                <strong className="text-indigo-800">A:</strong> {item.assertion}
                              </p>
                              <p>
                                <strong className="text-indigo-800">R:</strong> {item.reason}
                              </p>
                            </div>
                          )}

                          {isMcq && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {item.options!.map((opt, oIdx) => {
                                const isSel = chosen === opt;
                                const isRight = opt === item.correctOption;
                                const show = revealed || !!chosen;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => {
                                      setSelectedOptions((p) => ({ ...p, [item.id]: opt }));
                                      setRevealedIds((p) => new Set([...p, item.id]));
                                    }}
                                    className={cn(
                                      "text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all",
                                      show
                                        ? isRight
                                          ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                                          : isSel
                                            ? "border-rose-400 bg-rose-50 text-rose-900"
                                            : "border-slate-200 bg-slate-50 text-slate-500"
                                        : "border-slate-200 bg-white hover:border-indigo-300 text-slate-800"
                                    )}
                                  >
                                    <span className="flex items-center gap-2">
                                      <span className="font-extrabold text-slate-400">
                                        {String.fromCharCode(65 + oIdx)}.
                                      </span>
                                      {opt}
                                    </span>
                                    {show && isRight && (
                                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                                    )}
                                    {show && isSel && !isRight && (
                                      <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              onClick={() => toggleReveal(item.id)}
                              className={cn(
                                "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors",
                                revealed
                                  ? "bg-slate-900 text-white border-slate-900"
                                  : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-600 hover:text-white"
                              )}
                            >
                              {revealed ? (
                                <>
                                  <EyeOff className="h-3.5 w-3.5" /> Hide Solution
                                </>
                              ) : (
                                <>
                                  <Eye className="h-3.5 w-3.5" /> Check Answer
                                </>
                              )}
                            </button>
                            <button
                              onClick={() => setAiItem(item)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-600 hover:text-white text-xs font-bold transition-colors"
                            >
                              <Sparkles className="h-3.5 w-3.5" /> Ask AI Tutor
                            </button>
                          </div>

                          {/* Topper Marking-Scheme Answer */}
                          {revealed && (
                            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
                              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                                <Award className="h-4 w-4 text-emerald-600" />
                                Marking-Scheme Solution ({item.marks}M)
                              </p>
                              <p className="text-xs text-slate-800 bg-white rounded-lg border border-slate-200 px-3 py-2">
                                <strong className="text-indigo-700">Rule / Given:</strong>{" "}
                                {item.givenOrRule}
                              </p>
                              <div className="space-y-1.5">
                                {item.steps.map((s, si) => (
                                  <div
                                    key={si}
                                    className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 text-xs text-slate-800 bg-white rounded-lg border border-slate-200/80 px-3 py-2"
                                  >
                                    <span>
                                      <strong className="text-slate-900">
                                        {si + 1}. {s.label}:
                                      </strong>{" "}
                                      <span className="whitespace-pre-line">{s.content}</span>
                                    </span>
                                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold shrink-0 self-start">
                                      [{s.marks}]
                                    </span>
                                  </div>
                                ))}
                              </div>
                              <div className="rounded-lg bg-emerald-600 text-white px-3.5 py-2 text-xs font-extrabold">
                                Final Answer: {item.finalAnswer}
                              </div>
                              <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] text-amber-950 flex items-start gap-1.5">
                                <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                                <span>
                                  <strong>Tip:</strong> {item.examinerTip}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>

            {aiItem && (
              <div className="xl:col-span-5 xl:sticky xl:top-20 h-[calc(100vh-110px)] min-h-[500px]">
                <AIAnswerDrawer
                  open={!!aiItem}
                  onClose={() => setAiItem(null)}
                  testTitle={`CBSE ${aiItem.year} ${aiItem.subject}`}
                  question={toQuestionObject(aiItem)}
                  studentAnswer={selectedOptions[aiItem.id] ?? ""}
                  thread={aiThreads[aiItem.id] ?? []}
                  onUpdateThread={(qId, msgs) =>
                    setAiThreads((p) => ({ ...p, [qId]: msgs }))
                  }
                />
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
