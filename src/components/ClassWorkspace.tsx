"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  FileCheck2,
  FileText,
  FlaskConical,
  Languages,
  Lock,
  Menu,
  PlayCircle,
  Sigma,
  Sparkles,
  Trophy,
  Unlock,
  Upload,
  X,
} from "lucide-react";
import {
  fetchAllCurriculumData,
  fetchUserAttempts,
  fetchUserPurchases,
  type LocalStore,
} from "@/lib/data-service";
import { useAuth } from "@/components/AuthProvider";
import { UnlockTestModal } from "@/components/UnlockTestModal";
import type { TestAttempt, TestRecord } from "@/types/database";
import { cn, formatCurrency, getEmbedVideoUrl } from "@/lib/utils";

type ChapterTab = "notes" | "videos" | "tests";

function getSubjectIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes("math")) return Sigma;
  if (n.includes("sci") || n.includes("phys") || n.includes("chem")) return FlaskConical;
  if (n.includes("eng")) return Languages;
  return BookOpen;
}

interface ClassWorkspaceProps {
  initialClassId?: string;
  initialChapterId?: string;
}

export function ClassWorkspace({
  initialClassId,
  initialChapterId,
}: ClassWorkspaceProps) {
  const { user } = useAuth();
  const [store, setStore] = useState<LocalStore | null>(null);

  const [classId, setClassId] = useState(initialClassId ?? "class-10");
  const [subjectId, setSubjectId] = useState("");
  const [chapterId, setChapterId] = useState(initialChapterId ?? "");
  const [tab, setTab] = useState<ChapterTab>("notes");
  const [selectedNoteIdx, setSelectedNoteIdx] = useState(0);
  const [selectedVideoIdx, setSelectedVideoIdx] = useState(0);

  const [purchasedIds, setPurchasedIds] = useState<Set<string>>(new Set());
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [unlockModalTest, setUnlockModalTest] = useState<TestRecord | null>(null);
  const [mobileDrawer, setMobileDrawer] = useState(false);

  useEffect(() => {
    fetchAllCurriculumData().then((data) => {
      setStore(data);

      // If opened via /chapter/[chapterId], sync class & subject automatically
      if (initialChapterId) {
        const ch = data.chapters.find((c) => c.id === initialChapterId);
        if (ch) {
          const sub = data.subjects.find((s) => s.id === ch.subject_id);
          if (sub) {
            setClassId(sub.class_id);
            setSubjectId(sub.id);
            setChapterId(ch.id);
            return;
          }
        }
      }

      const targetClass = initialClassId ?? "class-10";
      setClassId(targetClass);
      const subs = data.subjects.filter((s) => s.class_id === targetClass);
      if (subs[0]) {
        setSubjectId(subs[0].id);
        const firstCh = data.chapters
          .filter((c) => c.subject_id === subs[0].id)
          .sort((a, b) => a.chapter_number - b.chapter_number)[0];
        if (firstCh) setChapterId(firstCh.id);
      }
    });
  }, [initialClassId, initialChapterId]);

  useEffect(() => {
    if (!user) {
      setPurchasedIds(new Set());
      setAttempts([]);
      return;
    }
    fetchUserPurchases(user.id).then((list) =>
      setPurchasedIds(new Set(list.map((p) => p.test_id)))
    );
    fetchUserAttempts(user.id).then(setAttempts);
  }, [user]);

  const subjects = useMemo(
    () => (store?.subjects ?? []).filter((s) => s.class_id === classId),
    [store, classId]
  );

  const activeSubject =
    subjects.find((s) => s.id === subjectId) ?? subjects[0] ?? null;

  const chapters = useMemo(
    () =>
      (store?.chapters ?? [])
        .filter((c) => c.subject_id === activeSubject?.id)
        .sort((a, b) => a.chapter_number - b.chapter_number),
    [store, activeSubject]
  );

  const activeChapter =
    chapters.find((c) => c.id === chapterId) ?? chapters[0] ?? null;

  const handleSelectClass = (nextClassId: string) => {
    setClassId(nextClassId);
    if (!store) return;
    const subs = store.subjects.filter((s) => s.class_id === nextClassId);
    if (subs[0]) {
      setSubjectId(subs[0].id);
      const firstCh = store.chapters
        .filter((c) => c.subject_id === subs[0].id)
        .sort((a, b) => a.chapter_number - b.chapter_number)[0];
      setChapterId(firstCh?.id ?? "");
    } else {
      setSubjectId("");
      setChapterId("");
    }
    setSelectedNoteIdx(0);
    setSelectedVideoIdx(0);
  };

  const handleSelectSubject = (nextSubId: string) => {
    setSubjectId(nextSubId);
    if (!store) return;
    const firstCh = store.chapters
      .filter((c) => c.subject_id === nextSubId)
      .sort((a, b) => a.chapter_number - b.chapter_number)[0];
    setChapterId(firstCh?.id ?? "");
    setSelectedNoteIdx(0);
    setSelectedVideoIdx(0);
  };

  const handleSelectChapter = (nextChId: string) => {
    setChapterId(nextChId);
    setSelectedNoteIdx(0);
    setSelectedVideoIdx(0);
    setMobileDrawer(false);
  };

  if (!store) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-sm text-slate-500">
        Loading workspace...
      </div>
    );
  }

  const notes = activeChapter
    ? store.notes.filter((n) => n.chapter_id === activeChapter.id)
    : [];
  const videos = activeChapter
    ? store.videos.filter((v) => v.chapter_id === activeChapter.id)
    : [];
  const tests = activeChapter
    ? store.tests
        .filter((t) => t.chapter_id === activeChapter.id)
        .sort((a, b) => a.mock_number - b.mock_number)
    : [];

  const activeNote = notes[selectedNoteIdx] ?? notes[0] ?? null;
  const activeVideo = videos[selectedVideoIdx] ?? videos[0] ?? null;
  const embedUrl = activeVideo ? getEmbedVideoUrl(activeVideo.video_url) : null;
  const classLabel = classId.replace("class-", "Class ");

  // Shared sidebar body (rendered inline on desktop and in drawer on mobile)
  const SidebarContent = (
    <div className="flex flex-col lg:flex-row h-full gap-3">
      {/* COLUMN 1: CLASS + SUBJECTS */}
      <aside className="lg:w-56 shrink-0 rounded-2xl bg-white border border-slate-200 p-3.5 flex flex-col gap-4 shadow-sm lg:sticky lg:top-20 lg:h-[calc(100vh-100px)] overflow-y-auto">
        {/* Class Switcher Card */}
        <div className="rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-lg bg-white/20 flex items-center justify-center font-display font-extrabold text-sm">
                {classId.replace("class-", "")}
              </span>
              <div>
                <p className="text-xs font-extrabold leading-tight">NCERT {classLabel}</p>
                <p className="text-[10px] text-indigo-100">New Curriculum</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1 bg-black/15 p-1 rounded-lg">
            {["class-8", "class-9", "class-10"].map((cid) => (
              <button
                key={cid}
                onClick={() => handleSelectClass(cid)}
                className={cn(
                  "py-1 rounded-md text-[11px] font-bold transition-colors",
                  classId === cid
                    ? "bg-white text-indigo-700 shadow-sm"
                    : "text-indigo-100 hover:bg-white/10"
                )}
              >
                {cid.replace("class-", "C")}
              </button>
            ))}
          </div>
        </div>

        {/* Subjects List */}
        <div className="space-y-1">
          <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Subjects
          </p>
          {subjects.map((sub) => {
            const Icon = getSubjectIcon(sub.name);
            const active = activeSubject?.id === sub.id;
            const chCount = store.chapters.filter((c) => c.subject_id === sub.id).length;

            return (
              <button
                key={sub.id}
                onClick={() => handleSelectSubject(sub.id)}
                className={cn(
                  "w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs font-bold transition-all",
                  active
                    ? "bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm"
                    : "text-slate-700 hover:bg-slate-50 border border-transparent"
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
                  <span className="truncate">{sub.name}</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400">{chCount}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Links Footer */}
        <div className="mt-auto pt-3 border-t border-slate-100 space-y-2">
          {classId === "class-10" && (
            <Link
              href="/board-pyq"
              className="flex items-center gap-2.5 p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 transition-colors"
            >
              <FileCheck2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold leading-tight">Board PYQ Bank</p>
                <p className="text-[10px] text-emerald-700">Sections A–E</p>
              </div>
            </Link>
          )}
          <Link
            href={`/olympiads?class=${classId}`}
            className="flex items-center gap-2.5 p-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 transition-colors"
          >
            <Trophy className="h-4 w-4 text-amber-600 shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold leading-tight">Olympiad Papers</p>
              <p className="text-[10px] text-amber-700">India & Global (25 Qs)</p>
            </div>
          </Link>
        </div>
      </aside>

      {/* COLUMN 2: CHAPTERS LIST */}
      <aside className="lg:w-72 shrink-0 rounded-2xl bg-white border border-slate-200 p-3 shadow-sm flex flex-col lg:sticky lg:top-20 lg:h-[calc(100vh-100px)] overflow-hidden">
        <div className="px-2 pb-2.5 mb-1.5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {activeSubject?.name ?? "Subject"}
            </p>
            <p className="text-xs font-extrabold text-slate-900">
              {chapters.length} Chapters
            </p>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-500">
            Tests
          </span>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1 pr-1">
          {chapters.map((ch) => {
            const active = activeChapter?.id === ch.id;
            const testCount = store.tests.filter((t) => t.chapter_id === ch.id).length;

            return (
              <button
                key={ch.id}
                onClick={() => handleSelectChapter(ch.id)}
                className={cn(
                  "w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all border",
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
                    {String(ch.chapter_number).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-bold leading-snug line-clamp-2">
                    {ch.title}
                  </span>
                </span>
                <span
                  className={cn(
                    "text-[11px] font-bold tabular-nums shrink-0",
                    active ? "text-indigo-100" : "text-slate-400"
                  )}
                >
                  {testCount}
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
      {/* Mobile Sidebar Toggle Bar */}
      <div className="lg:hidden mb-3 flex items-center justify-between gap-2 rounded-2xl bg-white border border-slate-200 px-3.5 py-2.5 shadow-sm">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
            {classLabel} • {activeSubject?.name}
          </p>
          <p className="text-xs font-extrabold text-slate-900 truncate">
            {activeChapter
              ? `Ch ${activeChapter.chapter_number}: ${activeChapter.title}`
              : "Select a chapter"}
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
              <p className="text-sm font-extrabold text-slate-900">Browse Subjects & Chapters</p>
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
        {/* Desktop Columns 1 & 2 */}
        <div className="hidden lg:block shrink-0">{SidebarContent}</div>

        {/* COLUMN 3: MAIN CONTENT PANE (Notes | Video Lectures | Test Series) */}
        <section className="flex-1 min-w-0 w-full space-y-4">
          {!activeChapter ? (
            <div className="rounded-3xl bg-white border border-slate-200 p-16 text-center">
              <p className="text-sm font-bold text-slate-700">
                Select a subject and chapter from the left panel to begin.
              </p>
            </div>
          ) : (
            <>
              {/* Top Section Tabs (BoardPYQ-style pill cards) */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  {
                    id: "notes",
                    code: "1",
                    label: "Notes",
                    sub: `${notes.length} Guide${notes.length === 1 ? "" : "s"}`,
                    icon: BookOpen,
                  },
                  {
                    id: "videos",
                    code: "2",
                    label: "Video Lectures",
                    sub: `${videos.length} Video${videos.length === 1 ? "" : "s"}`,
                    icon: PlayCircle,
                  },
                  {
                    id: "tests",
                    code: "3",
                    label: "Test Series",
                    sub: `${tests.length} Mock${tests.length === 1 ? "" : "s"}`,
                    icon: ClipboardCheck,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setTab(item.id as ChapterTab)}
                      className={cn(
                        "flex items-center gap-2.5 px-3.5 py-3 rounded-2xl border text-left transition-all",
                        active
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200"
                          : "bg-white text-slate-800 border-slate-200 hover:border-indigo-300"
                      )}
                    >
                      <span
                        className={cn(
                          "h-8 w-8 rounded-xl flex items-center justify-center shrink-0",
                          active ? "bg-white/20 text-white" : "bg-indigo-50 text-indigo-600"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-extrabold truncate">
                          {item.label}
                        </p>
                        <p
                          className={cn(
                            "text-[10px] sm:text-[11px] font-semibold",
                            active ? "text-indigo-100" : "text-slate-400"
                          )}
                        >
                          {item.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Chapter Heading Card */}
              <div className="rounded-2xl bg-white border border-slate-200 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                    {classLabel} • {activeSubject?.name} • Chapter {activeChapter.chapter_number}
                  </p>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 truncate">
                    {activeChapter.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5 line-clamp-2">
                    {activeChapter.description}
                  </p>
                </div>

                {activeNote?.pdf_url && tab === "notes" && (
                  <a
                    href={activeNote.pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 self-start sm:self-center transition-colors"
                  >
                    <Download className="h-4 w-4" /> Download PDF
                  </a>
                )}
              </div>

              {/* TAB 1: NOTES */}
              {tab === "notes" && (
                <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 shadow-sm space-y-6">
                  {notes.length > 1 && (
                    <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-100">
                      {notes.map((n, idx) => (
                        <button
                          key={n.id}
                          onClick={() => setSelectedNoteIdx(idx)}
                          className={cn(
                            "px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors",
                            selectedNoteIdx === idx
                              ? "bg-indigo-50 border-indigo-300 text-indigo-700"
                              : "bg-slate-50 border-slate-200 text-slate-600"
                          )}
                        >
                          {n.title}
                        </button>
                      ))}
                    </div>
                  )}

                  {!activeNote ? (
                    <div className="py-12 text-center text-sm text-slate-500">
                      No notes published for this chapter yet.
                    </div>
                  ) : (
                    <>
                      <article className="prose-pencil91">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {activeNote.content_markdown}
                        </ReactMarkdown>
                      </article>

                      {activeNote.pdf_url && (
                        <div className="pt-4 border-t border-slate-100 space-y-3">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-bold text-slate-900 inline-flex items-center gap-2">
                              <FileText className="h-4 w-4 text-rose-500" />
                              Attached PDF Notes
                            </p>
                            <a
                              href={activeNote.pdf_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-bold text-indigo-600 hover:underline"
                            >
                              Open in new tab
                            </a>
                          </div>
                          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-96">
                            <iframe
                              src={activeNote.pdf_url}
                              title={activeNote.title}
                              className="w-full h-full"
                            />
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* TAB 2: VIDEO LECTURES */}
              {tab === "videos" && (
                <div className="space-y-4">
                  <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
                    {!activeVideo ? (
                      <div className="py-16 text-center text-sm text-slate-500">
                        No video lectures yet for this chapter.
                      </div>
                    ) : (
                      <>
                        <div className="aspect-video w-full bg-slate-950">
                          {embedUrl ? (
                            <iframe
                              src={embedUrl}
                              title={activeVideo.title}
                              className="w-full h-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          ) : (
                            <video
                              key={activeVideo.video_url}
                              src={activeVideo.video_url}
                              controls
                              className="w-full h-full"
                            />
                          )}
                        </div>
                        <div className="p-5 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold",
                                activeVideo.source_type === "upload"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-sky-100 text-sky-800"
                              )}
                            >
                              {activeVideo.source_type === "upload" ? (
                                <>
                                  <Upload className="h-3 w-3" /> Direct Upload
                                </>
                              ) : (
                                <>
                                  <PlayCircle className="h-3 w-3" /> Video Link
                                </>
                              )}
                            </span>
                            <span className="text-xs font-medium text-slate-500 inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" /> {activeVideo.duration}
                            </span>
                          </div>
                          <h2 className="text-lg font-extrabold text-slate-900">
                            {activeVideo.title}
                          </h2>
                        </div>
                      </>
                    )}
                  </div>

                  {videos.length > 1 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {videos.map((v, idx) => (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVideoIdx(idx)}
                          className={cn(
                            "text-left flex items-center gap-3 p-3.5 rounded-2xl border transition-all",
                            selectedVideoIdx === idx
                              ? "bg-indigo-50 border-indigo-300"
                              : "bg-white border-slate-200 hover:border-indigo-200"
                          )}
                        >
                          <PlayCircle className="h-5 w-5 text-indigo-600 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">
                              {v.title}
                            </p>
                            <p className="text-[11px] text-slate-500">{v.duration}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: TEST SERIES (Minimum 5 Mock Tests) */}
              {tab === "tests" && (
                <div className="space-y-3">
                  {tests.map((test) => {
                    const isUnlocked =
                      !test.is_paid ||
                      purchasedIds.has(test.id) ||
                      user?.role === "admin";
                    const bestAttempt = attempts
                      .filter((a) => a.test_id === test.id)
                      .sort((a, b) => b.score - a.score)[0];

                    return (
                      <div
                        key={test.id}
                        className={cn(
                          "rounded-2xl bg-white border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all",
                          isUnlocked
                            ? "border-slate-200 hover:border-indigo-300 hover:shadow-sm"
                            : "border-amber-200 bg-amber-50/20"
                        )}
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                              Mock #{test.mock_number}
                            </span>
                            {bestAttempt && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800">
                                Best: {bestAttempt.score}/{test.total_marks}
                              </span>
                            )}
                            {test.is_paid ? (
                              isUnlocked ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                  <Unlock className="h-3 w-3" /> Unlocked
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                                  <Lock className="h-3 w-3" /> {formatCurrency(test.price)}
                                </span>
                              )
                            ) : (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                Free
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-extrabold text-slate-900 truncate">
                            {test.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" /> {test.duration_minutes} mins
                            </span>
                            <span>{test.total_marks} Marks</span>
                            <span className="inline-flex items-center gap-1 text-indigo-600 font-semibold">
                              <Sparkles className="h-3.5 w-3.5" /> Check Answer + AI
                            </span>
                          </div>
                        </div>

                        {isUnlocked ? (
                          <Link
                            href={`/test/${test.id}`}
                            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
                          >
                            {bestAttempt ? "Retake Test" : "Start Test"}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        ) : (
                          <button
                            onClick={() => setUnlockModalTest(test)}
                            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
                          >
                            <Lock className="h-4 w-4" /> Unlock ({formatCurrency(test.price)})
                          </button>
                        )}
                      </div>
                    );
                  })}

                  {tests.length >= 5 && (
                    <p className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Minimum 5 Mock Tests included
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </section>
      </div>

      <UnlockTestModal
        test={unlockModalTest}
        onClose={() => setUnlockModalTest(null)}
        onUnlocked={(id) => setPurchasedIds((prev) => new Set([...prev, id]))}
      />
    </div>
  );
}
