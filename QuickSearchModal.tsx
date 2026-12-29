"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, FileText, Search, Trophy, X } from "lucide-react";
import { fetchAllCurriculumData, type LocalStore } from "@/lib/data-service";

interface QuickSearchModalProps {
    open: boolean;
    onClose: () => void;
}

export function QuickSearchModal({ open, onClose }: QuickSearchModalProps) {
    const [query, setQuery] = useState("");
    const [data, setData] = useState<LocalStore | null>(null);

    useEffect(() => {
        if (!open) return;
        fetchAllCurriculumData().then(setData);
    }, [open]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (open) window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open, onClose]);

    const results = useMemo(() => {
        if (!data) return { chapters: [], tests: [], olympiads: [] };
        const q = query.trim().toLowerCase();

        const chapters = data.chapters
            .filter(
                (c) =>
                    !q ||
                    c.title.toLowerCase().includes(q) ||
                    c.description.toLowerCase().includes(q)
            )
            .slice(0, 6)
            .map((c) => {
                const subject = data.subjects.find((s) => s.id === c.subject_id);
                const cls = data.classes.find((cl) => cl.id === subject?.class_id);
                return { ...c, subjectName: subject?.name ?? "", className: cls?.name ?? "" };
            });

        const tests = data.tests
            .filter((t) => !q || t.title.toLowerCase().includes(q))
            .slice(0, 5);

        const olympiads = data.olympiads
            .filter(
                (o) =>
                    !q ||
                    o.name.toLowerCase().includes(q) ||
                    o.short_code.toLowerCase().includes(q)
            )
            .slice(0, 4);

        return { chapters, tests, olympiads };
    }, [data, query]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 backdrop-blur-sm px-4 pt-16 sm:pt-24"
            onClick={onClose}
        >
            <div
                className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100">
                    <Search className="h-5 w-5 text-slate-400 shrink-0" />
                    <input
                        autoFocus
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search chapters, mock tests, or Olympiads (e.g., Real Numbers, IMO, Matter)..."
                        className="w-full text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none bg-transparent"
                    />
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                        aria-label="Close search"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="max-h-[65vh] overflow-y-auto p-3 space-y-4">
                    {results.chapters.length > 0 && (
                        <div>
                            <p className="px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                NCERT Chapters
                            </p>
                            <div className="space-y-1">
                                {results.chapters.map((ch) => (
                                    <Link
                                        key={ch.id}
                                        href={`/chapter/${ch.id}`}
                                        onClick={onClose}
                                        className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-indigo-50/70 transition-colors group"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <span className="h-8 w-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                                                <BookOpen className="h-4 w-4" />
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-indigo-700">
                                                    Ch {ch.chapter_number}: {ch.title}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {ch.className} • {ch.subjectName}
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {results.tests.length > 0 && (
                        <div>
                            <p className="px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                Mock Tests & PYQs
                            </p>
                            <div className="space-y-1">
                                {results.tests.map((test) => (
                                    <Link
                                        key={test.id}
                                        href={`/test/${test.id}`}
                                        onClick={onClose}
                                        className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald-50/70 transition-colors group"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <span className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                                <FileText className="h-4 w-4" />
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-emerald-700">
                                                    {test.title}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {test.duration_minutes} mins • {test.total_marks} marks
                                                </p>
                                            </div>
                                        </div>
                                        <span
                                            className={
                                                test.is_paid
                                                    ? "px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 shrink-0"
                                                    : "px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 shrink-0"
                                            }
                                        >
                                            {test.is_paid ? `₹${test.price}` : "Free"}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {results.olympiads.length > 0 && (
                        <div>
                            <p className="px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                Indian Olympiads
                            </p>
                            <div className="space-y-1">
                                {results.olympiads.map((oly) => (
                                    <Link
                                        href={`/olympiads?category=${encodeURIComponent(oly.id)}`}
                                        key={oly.id}
                                        onClick={onClose}
                                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-amber-50/70 transition-colors group"
                                    >
                                        <span className="h-8 w-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                                            <Trophy className="h-4 w-4" />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-amber-700">
                                                {oly.short_code} — {oly.name}
                                            </p>
                                            <p className="text-xs text-slate-500 truncate">{oly.description}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {results.chapters.length === 0 &&
                        results.tests.length === 0 &&
                        results.olympiads.length === 0 && (
                            <p className="py-10 text-center text-sm text-slate-500">
                                No matches found for &ldquo;{query}&rdquo;. Try searching &ldquo;Real Numbers&rdquo; or &ldquo;IMO&rdquo;.
                            </p>
                        )}
                </div>
            </div>
        </div>
    );
}
