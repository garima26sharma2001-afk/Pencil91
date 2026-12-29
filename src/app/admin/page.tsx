"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ClipboardCheck,
  Link2,
  Plus,
  ShieldCheck,
  Trash2,
  Trophy,
  Upload,
  Users,
  Video,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import {
  createChapterRecord,
  createNoteRecord,
  createOlympiadRecord,
  createQuestionRecord,
  createSubjectRecord,
  createTestRecord,
  createVideoRecord,
  deleteChapterRecord,
  deleteNoteRecord,
  deleteOlympiadRecord,
  deleteQuestionRecord,
  deleteTestRecord,
  deleteVideoRecord,
  fetchAllCurriculumData,
  fetchAllProfiles,
  fetchAllPurchases,
  uploadFileToBucket,
  type LocalStore,
} from "@/lib/data-service";
import type { Profile, QuestionType, UserPurchase } from "@/types/database";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

type AdminTab = "curriculum" | "notes" | "videos" | "tests" | "students";

export default function AdminDashboardPage() {
  const { user, loading, isDemoMode, signInAsDemo } = useAuth();
  const [tab, setTab] = useState<AdminTab>("curriculum");

  const [store, setStore] = useState<LocalStore | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [purchases, setPurchases] = useState<UserPurchase[]>([]);
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null);

  // Forms — Subjects / Chapters / Olympiads
  const [subClass, setSubClass] = useState("class-10");
  const [subName, setSubName] = useState("");
  const [chSubId, setChSubId] = useState("");
  const [chNum, setChNum] = useState(4);
  const [chTitle, setChTitle] = useState("");
  const [chDesc, setChDesc] = useState("");
  const [olyName, setOlyName] = useState("");
  const [olyCode, setOlyCode] = useState("");
  const [olyDesc, setOlyDesc] = useState("");
  const [olyScope, setOlyScope] = useState<"indian" | "international">("indian");

  // Forms — Notes
  const [noteChId, setNoteChId] = useState("");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteMd, setNoteMd] = useState("# Chapter Summary\n\n- Key point 1\n- Key point 2");
  const [notePdfUrl, setNotePdfUrl] = useState("");
  const [noteUploading, setNoteUploading] = useState(false);

  // Forms — Videos
  const [vidChId, setVidChId] = useState("");
  const [vidTitle, setVidTitle] = useState("");
  const [vidMode, setVidMode] = useState<"link" | "upload">("link");
  const [vidUrl, setVidUrl] = useState("");
  const [vidDuration, setVidDuration] = useState("15:00");
  const [vidUploading, setVidUploading] = useState(false);

  // Forms — Tests
  const [testTarget, setTestTarget] = useState<"chapter" | "olympiad">("chapter");
  const [testChId, setTestChId] = useState("");
  const [testOlyId, setTestOlyId] = useState("");
  const [testClassId, setTestClassId] = useState("class-10");
  const [testYear, setTestYear] = useState(2025);
  const [testTitle, setTestTitle] = useState("");
  const [testMockNum, setTestMockNum] = useState(1);
  const [testIsPaid, setTestIsPaid] = useState(false);
  const [testPrice, setTestPrice] = useState(99);
  const [testMarks, setTestMarks] = useState(20);
  const [testDuration, setTestDuration] = useState(30);

  // Forms — Questions
  const [qTestId, setQTestId] = useState("");
  const [qType, setQType] = useState<QuestionType>("mcq");
  const [qText, setQText] = useState("");
  const [qOptA, setQOptA] = useState("");
  const [qOptB, setQOptB] = useState("");
  const [qOptC, setQOptC] = useState("");
  const [qOptD, setQOptD] = useState("");
  const [qAnswer, setQAnswer] = useState("");
  const [qMarks, setQMarks] = useState(2);

  const notify = (msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type });
    window.setTimeout(() => setToast(null), 3500);
  };

  const reloadAll = async () => {
    const [curr, profs, purs] = await Promise.all([
      fetchAllCurriculumData(),
      fetchAllProfiles(),
      fetchAllPurchases(),
    ]);
    setStore(curr);
    setProfiles(profs);
    setPurchases(purs);
    if (!chSubId && curr.subjects[0]) setChSubId(curr.subjects[0].id);
    if (!noteChId && curr.chapters[0]) setNoteChId(curr.chapters[0].id);
    if (!vidChId && curr.chapters[0]) setVidChId(curr.chapters[0].id);
    if (!testChId && curr.chapters[0]) setTestChId(curr.chapters[0].id);
    if (!testOlyId && curr.olympiads[0]) setTestOlyId(curr.olympiads[0].id);
    if (!qTestId && curr.tests[0]) setQTestId(curr.tests[0].id);
  };

  useEffect(() => {
    if (user?.role === "admin") {
      reloadAll();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.role]);

  if (loading) {
    return <div className="py-24 text-center text-sm text-slate-500">Checking permissions...</div>;
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm space-y-5">
          <div className="h-14 w-14 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">Admin Access Required</h1>
          <p className="text-sm text-slate-600">
            This dashboard is protected by role-based access control (`role = &apos;admin&apos;` in
            Supabase `profiles`).
          </p>
          <div className="flex flex-col gap-2.5">
            {isDemoMode && (
              <button
                onClick={() => signInAsDemo("admin")}
                className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
              >
                Switch to Demo Admin
              </button>
            )}
            <Link
              href="/login"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-colors"
            >
              Sign in as Admin
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim()) return;
    try {
      await createSubjectRecord({ class_id: subClass, name: subName.trim() });
      setSubName("");
      await reloadAll();
      notify("Subject added!");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to add subject", "err");
    }
  };

  const handleAddChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chTitle.trim() || !chSubId) return;
    try {
      await createChapterRecord({
        subject_id: chSubId,
        chapter_number: Number(chNum),
        title: chTitle.trim(),
        description: chDesc.trim(),
      });
      setChTitle("");
      setChDesc("");
      setChNum((n) => n + 1);
      await reloadAll();
      notify("Chapter created!");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to add chapter", "err");
    }
  };

  const handleAddOlympiad = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!olyName.trim() || !olyCode.trim()) return;
    try {
      await createOlympiadRecord({
        name: olyName.trim(),
        short_code: olyCode.trim(),
        description: olyDesc.trim(),
        scope: olyScope,
      });
      setOlyName("");
      setOlyCode("");
      setOlyDesc("");
      await reloadAll();
      notify("Olympiad category added!");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to add Olympiad", "err");
    }
  };

  const handlePdfUpload = async (file: File | null) => {
    if (!file) return;
    setNoteUploading(true);
    try {
      const res = await uploadFileToBucket("notes-pdfs", file);
      setNotePdfUrl(res.url);
      notify("PDF attached locally for preview.");
    } catch (err) {
      notify(err instanceof Error ? err.message : "PDF upload failed", "err");
    } finally {
      setNoteUploading(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteChId || !noteTitle.trim()) return;
    try {
      await createNoteRecord({
        chapter_id: noteChId,
        title: noteTitle.trim(),
        content_markdown: noteMd,
        pdf_url: notePdfUrl.trim() || null,
      });
      setNoteTitle("");
      setNotePdfUrl("");
      await reloadAll();
      notify("Note published to chapter!");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to save note", "err");
    }
  };

  const handleVideoFileUpload = async (file: File | null) => {
    if (!file) return;
    setVidUploading(true);
    try {
      const res = await uploadFileToBucket("videos", file);
      setVidUrl(res.url);
      notify("Video attached locally for preview.");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Video upload failed", "err");
    } finally {
      setVidUploading(false);
    }
  };

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vidChId || !vidTitle.trim() || !vidUrl.trim()) return;
    try {
      await createVideoRecord({
        chapter_id: vidChId,
        title: vidTitle.trim(),
        source_type: vidMode,
        video_url: vidUrl.trim(),
        duration: vidDuration.trim() || "15:00",
      });
      setVidTitle("");
      setVidUrl("");
      await reloadAll();
      notify("Video lecture saved!");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to save video", "err");
    }
  };

  const handleAddTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testTitle.trim()) return;
    try {
      const created = await createTestRecord({
        chapter_id: testTarget === "chapter" ? testChId : null,
        olympiad_id: testTarget === "olympiad" ? testOlyId : null,
        class_id: testClassId,
        year: testTarget === "olympiad" ? Number(testYear) : null,
        title: testTitle.trim(),
        mock_number: Number(testMockNum),
        is_paid: testIsPaid,
        price: testIsPaid ? Number(testPrice) : 0,
        total_marks: Number(testMarks),
        duration_minutes: Number(testDuration),
      });
      setTestTitle("");
      setTestMockNum((m) => m + 1);
      setQTestId(created.id);
      await reloadAll();
      notify("Test series item created!");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to create test", "err");
    }
  };

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qTestId || !qText.trim() || !qAnswer.trim()) return;
    const options =
      qType === "mcq"
        ? [qOptA.trim(), qOptB.trim(), qOptC.trim(), qOptD.trim()].filter(Boolean)
        : null;
    if (qType === "mcq" && (!options || options.length < 2)) {
      notify("Please provide at least 2 options for an MCQ.", "err");
      return;
    }
    try {
      await createQuestionRecord({
        test_id: qTestId,
        type: qType,
        question_text: qText.trim(),
        options_json: options,
        correct_answer: qAnswer.trim(),
        marks: Number(qMarks),
      });
      setQText("");
      setQOptA("");
      setQOptB("");
      setQOptC("");
      setQOptD("");
      setQAnswer("");
      await reloadAll();
      notify("Question added to test!");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to add question", "err");
    }
  };

  const students = profiles.filter((p) => p.role === "student");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {toast && (
        <div
          className={cn(
            "fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-xl text-sm font-bold border",
            toast.type === "ok"
              ? "bg-emerald-600 text-white border-emerald-700"
              : "bg-rose-600 text-white border-rose-700"
          )}
        >
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-xs font-bold mb-2">
            <ShieldCheck className="h-3.5 w-3.5" />
            Protected Admin Panel • Local Storage Mode
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Pencil91 Command Center</h1>
          <p className="text-slate-300 text-sm mt-1">
            Manage NCERT chapters, Olympiads, Markdown/PDF notes, linked or uploaded videos,
            Free/Paid tests & students.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {[
            { label: "Chapters", val: store?.chapters.length ?? 0 },
            { label: "Videos", val: store?.videos.length ?? 0 },
            { label: "Tests", val: store?.tests.length ?? 0 },
            { label: "Students", val: students.length },
          ].map((k) => (
            <div
              key={k.label}
              className="rounded-2xl bg-white/10 border border-white/10 px-4 py-2.5"
            >
              <p className="text-xl font-extrabold">{k.val}</p>
              <p className="text-[11px] text-slate-300">{k.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "curriculum", label: "Chapters & Olympiads", icon: Trophy },
          { id: "notes", label: "Upload Notes", icon: BookOpen },
          { id: "videos", label: "Video Lectures", icon: Video },
          { id: "tests", label: "Tests & Questions", icon: ClipboardCheck },
          { id: "students", label: "Enrolled Students", icon: Users },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id as AdminTab)}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all",
                active
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: CURRICULUM */}
      {tab === "curriculum" && store && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add Subject & Chapter */}
          <div className="space-y-6">
            <form
              onSubmit={handleAddSubject}
              className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
            >
              <h2 className="text-base font-extrabold text-slate-900">Add Subject</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={subClass}
                  onChange={(e) => setSubClass(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="class-8">Class 8</option>
                  <option value="class-9">Class 9</option>
                  <option value="class-10">Class 10</option>
                </select>
                <input
                  required
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="e.g., Social Science"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold"
                >
                  <Plus className="h-4 w-4" /> Add Subject
                </button>
              </div>
            </form>

            <form
              onSubmit={handleAddChapter}
              className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
            >
              <h2 className="text-base font-extrabold text-slate-900">Add NCERT Chapter</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={chSubId}
                  onChange={(e) => setChSubId(e.target.value)}
                  className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {store.subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.class_id.replace("class-", "Class ")} — {s.name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  value={chNum}
                  onChange={(e) => setChNum(Number(e.target.value))}
                  placeholder="Ch #"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <input
                required
                value={chTitle}
                onChange={(e) => setChTitle(e.target.value)}
                placeholder="Chapter title"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <textarea
                rows={2}
                value={chDesc}
                onChange={(e) => setChDesc(e.target.value)}
                placeholder="Short syllabus description"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold"
              >
                <Plus className="h-4 w-4" /> Create Chapter
              </button>
            </form>

            {/* Chapter List */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5 max-h-96 overflow-y-auto">
              <h3 className="text-sm font-extrabold text-slate-900">
                Existing Chapters ({store.chapters.length})
              </h3>
              {store.chapters.map((ch) => (
                <div
                  key={ch.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      Ch {ch.chapter_number}: {ch.title}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {store.subjects.find((s) => s.id === ch.subject_id)?.name ?? "Subject"}
                    </p>
                  </div>
                  <button
                    onClick={async () => {
                      await deleteChapterRecord(ch.id);
                      await reloadAll();
                      notify("Chapter deleted");
                    }}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                    title="Delete chapter"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Olympiads */}
          <div className="space-y-6">
            <form
              onSubmit={handleAddOlympiad}
              className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
            >
              <h2 className="text-base font-extrabold text-slate-900">Add Olympiad Category</h2>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  required
                  value={olyCode}
                  onChange={(e) => setOlyCode(e.target.value)}
                  placeholder="Code (e.g., AMC 10)"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  required
                  value={olyName}
                  onChange={(e) => setOlyName(e.target.value)}
                  placeholder="Full Olympiad Name"
                  className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <select
                  value={olyScope}
                  onChange={(e) =>
                    setOlyScope(e.target.value as "indian" | "international")
                  }
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="indian">Indian</option>
                  <option value="international">International</option>
                </select>
              </div>
              <textarea
                rows={2}
                value={olyDesc}
                onChange={(e) => setOlyDesc(e.target.value)}
                placeholder="Description of exam format & syllabus"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold"
              >
                <Plus className="h-4 w-4" /> Add Olympiad
              </button>
            </form>

            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5">
              <h3 className="text-sm font-extrabold text-slate-900">
                Olympiad Categories ({store.olympiads.length})
              </h3>
              {store.olympiads.map((o) => (
                <div
                  key={o.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-amber-50/50 border border-amber-200/70"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-extrabold text-slate-900">
                        {o.short_code} — {o.name}
                      </p>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0",
                          o.scope === "international"
                            ? "bg-sky-100 text-sky-700"
                            : "bg-amber-100 text-amber-800"
                        )}
                      >
                        {o.scope === "international" ? "Global" : "India"}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 truncate">{o.description}</p>
                  </div>
                  <button
                    onClick={async () => {
                      await deleteOlympiadRecord(o.id);
                      await reloadAll();
                      notify("Olympiad deleted");
                    }}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: NOTES */}
      {tab === "notes" && store && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddNote}
            className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-4"
          >
            <h2 className="text-lg font-extrabold text-slate-900">
              Publish Markdown Notes / Upload PDF
            </h2>
            <select
              value={noteChId}
              onChange={(e) => setNoteChId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              {store.chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  Ch {c.chapter_number}: {c.title}
                </option>
              ))}
            </select>
            <input
              required
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="Note Title (e.g., Formula Sheet & Proofs)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Markdown Content
              </label>
              <textarea
                rows={8}
                value={noteMd}
                onChange={(e) => setNoteMd(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
              />
            </div>

            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 space-y-2">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <Upload className="h-4 w-4 text-indigo-600" />
                Upload PDF to Supabase Storage (`notes-pdfs` bucket)
              </label>
              <input
                type="file"
                accept="application/pdf"
                disabled={noteUploading}
                onChange={(e) => handlePdfUpload(e.target.files?.[0] ?? null)}
                className="block w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-indigo-600 file:text-white file:font-bold"
              />
              <input
                type="text"
                value={notePdfUrl}
                onChange={(e) => setNotePdfUrl(e.target.value)}
                placeholder="Paste /pdfs/class-10/maths-ch1.pdf or an https:// PDF URL..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={noteUploading}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm"
            >
              {noteUploading ? "Uploading PDF..." : "Publish Note"}
            </button>
          </form>

          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 space-y-3 h-fit max-h-[600px] overflow-y-auto">
            <h3 className="text-sm font-extrabold text-slate-900">
              Published Notes ({store.notes.length})
            </h3>
            {store.notes.map((n) => (
              <div
                key={n.id}
                className="flex items-start justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900">{n.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {n.pdf_url ? "Includes PDF Attachment" : "Markdown Only"}
                  </p>
                </div>
                <button
                  onClick={async () => {
                    await deleteNoteRecord(n.id);
                    await reloadAll();
                    notify("Note deleted");
                  }}
                  className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: VIDEO LECTURES (Dual Mode: Link OR Direct Upload) */}
      {tab === "videos" && store && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddVideo}
            className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-4"
          >
            <h2 className="text-lg font-extrabold text-slate-900">
              Add Video Lecture (Link or Direct Upload)
            </h2>

            <div className="flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setVidMode("link")}
                className={cn(
                  "flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-colors",
                  vidMode === "link"
                    ? "bg-white text-indigo-700 shadow-sm"
                    : "text-slate-600"
                )}
              >
                <Link2 className="h-4 w-4" /> 1. Paste Video URL
              </button>
              <button
                type="button"
                onClick={() => setVidMode("upload")}
                className={cn(
                  "flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-colors",
                  vidMode === "upload"
                    ? "bg-white text-emerald-700 shadow-sm"
                    : "text-slate-600"
                )}
              >
                <Upload className="h-4 w-4" /> 2. Upload to `videos` Bucket
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={vidChId}
                onChange={(e) => setVidChId(e.target.value)}
                className="sm:col-span-2 px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {store.chapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    Ch {c.chapter_number}: {c.title}
                  </option>
                ))}
              </select>
              <input
                value={vidDuration}
                onChange={(e) => setVidDuration(e.target.value)}
                placeholder="15:00"
                className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <input
              required
              value={vidTitle}
              onChange={(e) => setVidTitle(e.target.value)}
              placeholder="Lecture title"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />

            {vidMode === "link" ? (
              <input
                required
                type="url"
                value={vidUrl}
                onChange={(e) => setVidUrl(e.target.value)}
                placeholder="Paste YouTube, Vimeo, or direct MP4 URL..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            ) : (
              <div className="rounded-xl border border-dashed border-emerald-300 bg-emerald-50/50 p-4 space-y-2.5">
                <p className="text-xs font-bold text-emerald-900">
                  Direct upload to Supabase Storage bucket: <code>videos</code>
                </p>
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  disabled={vidUploading}
                  onChange={(e) => handleVideoFileUpload(e.target.files?.[0] ?? null)}
                  className="block w-full text-xs text-slate-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-600 file:text-white file:font-bold"
                />
                {vidUrl && (
                  <p className="text-[11px] text-emerald-700 break-all font-medium">
                    Public URL ready: {vidUrl}
                  </p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={vidUploading}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm"
            >
              {vidUploading ? "Uploading Video..." : "Save Video Lecture"}
            </button>
          </form>

          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 space-y-3 h-fit max-h-[600px] overflow-y-auto">
            <h3 className="text-sm font-extrabold text-slate-900">
              All Video Lectures ({store.videos.length})
            </h3>
            {store.videos.map((v) => (
              <div
                key={v.id}
                className="flex items-start justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900">{v.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {v.duration} •{" "}
                    {v.source_type === "upload" ? "Direct Storage Upload" : "External Link"}
                  </p>
                </div>
                <button
                  onClick={async () => {
                    await deleteVideoRecord(v.id);
                    await reloadAll();
                    notify("Video deleted");
                  }}
                  className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: TESTS & QUESTIONS */}
      {tab === "tests" && store && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Create Test */}
          <div className="space-y-6">
            <form
              onSubmit={handleAddTest}
              className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3.5"
            >
              <h2 className="text-base font-extrabold text-slate-900">
                Create Mock Test / Olympiad PYQ
              </h2>
              <div className="flex rounded-xl bg-slate-100 p-1">
                {(["chapter", "olympiad"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTestTarget(t)}
                    className={cn(
                      "flex-1 py-1.5 rounded-lg text-xs font-bold capitalize",
                      testTarget === t ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600"
                    )}
                  >
                    {t === "chapter" ? "Chapter Mock Test" : "Olympiad 5-Year PYQ"}
                  </button>
                ))}
              </div>

              {testTarget === "chapter" ? (
                <select
                  value={testChId}
                  onChange={(e) => setTestChId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {store.chapters.map((c) => (
                    <option key={c.id} value={c.id}>
                      Ch {c.chapter_number}: {c.title}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={testOlyId}
                    onChange={(e) => setTestOlyId(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    {store.olympiads.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.short_code}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={2018}
                    max={2030}
                    value={testYear}
                    onChange={(e) => setTestYear(Number(e.target.value))}
                    placeholder="Year"
                    className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              )}

              <input
                required
                value={testTitle}
                onChange={(e) => setTestTitle(e.target.value)}
                placeholder="e.g., Mock Test 6: Advanced Revision"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <select
                  value={testClassId}
                  onChange={(e) => setTestClassId(e.target.value)}
                  className="px-2.5 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                >
                  <option value="class-8">Class 8</option>
                  <option value="class-9">Class 9</option>
                  <option value="class-10">Class 10</option>
                </select>
                <input
                  type="number"
                  min={1}
                  value={testMockNum}
                  onChange={(e) => setTestMockNum(Number(e.target.value))}
                  placeholder="Mock #"
                  className="px-2.5 py-2 rounded-xl border border-slate-300 text-xs"
                />
                <input
                  type="number"
                  min={1}
                  value={testMarks}
                  onChange={(e) => setTestMarks(Number(e.target.value))}
                  placeholder="Marks"
                  className="px-2.5 py-2 rounded-xl border border-slate-300 text-xs"
                />
                <input
                  type="number"
                  min={5}
                  value={testDuration}
                  onChange={(e) => setTestDuration(Number(e.target.value))}
                  placeholder="Mins"
                  className="px-2.5 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={testIsPaid}
                    onChange={(e) => setTestIsPaid(e.target.checked)}
                    className="h-4 w-4 accent-amber-500 rounded"
                  />
                  Paid Test (`is_paid`)
                </label>
                {testIsPaid && (
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold">
                    <span className="text-slate-500">Price (₹):</span>
                    <input
                      type="number"
                      min={1}
                      value={testPrice}
                      onChange={(e) => setTestPrice(Number(e.target.value))}
                      className="w-24 px-2.5 py-1 rounded-lg border border-amber-300 bg-amber-50 text-amber-900"
                    />
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold"
              >
                Create Test Series Item
              </button>
            </form>

            {/* Tests List */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5 max-h-96 overflow-y-auto">
              <h3 className="text-sm font-extrabold text-slate-900">
                All Tests ({store.tests.length})
              </h3>
              {store.tests.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{t.title}</p>
                    <p className="text-[11px] text-slate-500">
                      {t.is_paid ? `Paid • ${formatCurrency(t.price)}` : "Free"} • {t.total_marks}m
                      • {store.questions.filter((q) => q.test_id === t.id).length} Qs
                    </p>
                  </div>
                  <button
                    onClick={async () => {
                      await deleteTestRecord(t.id);
                      await reloadAll();
                      notify("Test deleted");
                    }}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Add Questions */}
          <div className="space-y-6">
            <form
              onSubmit={handleAddQuestion}
              className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3.5"
            >
              <h2 className="text-base font-extrabold text-slate-900">
                Add Question (MCQ / Short / Long)
              </h2>
              <select
                value={qTestId}
                onChange={(e) => setQTestId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {store.tests.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-3 gap-2">
                {(["mcq", "short", "long"] as QuestionType[]).map((qt) => (
                  <button
                    key={qt}
                    type="button"
                    onClick={() => setQType(qt)}
                    className={cn(
                      "py-2 rounded-xl text-xs font-bold uppercase border",
                      qType === qt
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-slate-50 text-slate-700 border-slate-200"
                    )}
                  >
                    {qt}
                  </button>
                ))}
              </div>

              <textarea
                required
                rows={3}
                value={qText}
                onChange={(e) => setQText(e.target.value)}
                placeholder="Enter question statement..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />

              {qType === "mcq" && (
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    value={qOptA}
                    onChange={(e) => setQOptA(e.target.value)}
                    placeholder="Option A"
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <input
                    value={qOptB}
                    onChange={(e) => setQOptB(e.target.value)}
                    placeholder="Option B"
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <input
                    value={qOptC}
                    onChange={(e) => setQOptC(e.target.value)}
                    placeholder="Option C"
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <input
                    value={qOptD}
                    onChange={(e) => setQOptD(e.target.value)}
                    placeholder="Option D"
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              )}

              <div className="grid grid-cols-4 gap-2.5">
                <input
                  required
                  value={qAnswer}
                  onChange={(e) => setQAnswer(e.target.value)}
                  placeholder={
                    qType === "mcq"
                      ? "Exact text of correct option"
                      : "Model answer / marking key"
                  }
                  className="col-span-3 px-3 py-2 rounded-xl border border-emerald-300 bg-emerald-50/40 text-xs"
                />
                <input
                  type="number"
                  min={1}
                  value={qMarks}
                  onChange={(e) => setQMarks(Number(e.target.value))}
                  placeholder="Marks"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
              >
                Add Question to Selected Test
              </button>
            </form>

            {/* Questions in selected test */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5 max-h-96 overflow-y-auto">
              <h3 className="text-sm font-extrabold text-slate-900">
                Questions in Selected Test (
                {store.questions.filter((q) => q.test_id === qTestId).length})
              </h3>
              {store.questions
                .filter((q) => q.test_id === qTestId)
                .map((q) => (
                  <div
                    key={q.id}
                    className="flex items-start justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase text-indigo-600">
                        {q.type} • {q.marks}m
                      </span>
                      <p className="text-xs font-semibold text-slate-900 line-clamp-2">
                        {q.question_text}
                      </p>
                    </div>
                    <button
                      onClick={async () => {
                        await deleteQuestionRecord(q.id);
                        await reloadAll();
                        notify("Question deleted");
                      }}
                      className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: STUDENTS */}
      {tab === "students" && (
        <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900">
              Registered Students ({students.length})
            </h2>
            <span className="text-xs text-slate-500">From `profiles` & `user_purchases`</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-bold">Student</th>
                  <th className="px-6 py-3 font-bold">Class</th>
                  <th className="px-6 py-3 font-bold">School / City</th>
                  <th className="px-6 py-3 font-bold">Paid Unlocks</th>
                  <th className="px-6 py-3 font-bold">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((st) => {
                  const stPurchases = purchases.filter(
                    (p) => p.user_id === st.id && p.payment_status === "completed"
                  );
                  return (
                    <tr key={st.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3.5">
                        <p className="font-bold text-slate-900">{st.full_name || "—"}</p>
                        <p className="text-xs text-slate-500">{st.email}</p>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700">
                          {st.student_class || "Pending"}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-slate-600 text-xs">
                        {st.school_name || "—"}
                      </td>
                      <td className="px-6 py-3.5">
                        {stPurchases.length > 0 ? (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                            {stPurchases.length} Unlocked
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">Free Tier</span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-slate-500">
                        {formatDate(st.created_at)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
