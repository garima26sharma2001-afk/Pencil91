"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowRight,
    Award,
    CheckCircle2,
    ClipboardCheck,
    Edit3,
    LogOut,
    School,
    ShieldCheck,
    Sparkles,
    Trophy,
    Unlock,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import {
    fetchAllCurriculumData,
    fetchUserAttempts,
    fetchUserPurchases,
    type LocalStore,
} from "@/lib/data-service";
import type { ClassName, TestAttempt, UserPurchase } from "@/types/database";
import { formatCurrency, formatDateTime } from "@/lib/utils";

export default function ProfilePage() {
    const router = useRouter();
    const { user, loading, updateProfile, signOut } = useAuth();

    const [store, setStore] = useState<LocalStore | null>(null);
    const [attempts, setAttempts] = useState<TestAttempt[]>([]);
    const [purchases, setPurchases] = useState<UserPurchase[]>([]);

    const [editing, setEditing] = useState(false);
    const [nameInput, setNameInput] = useState("");
    const [classInput, setClassInput] = useState<ClassName>("Class 10");
    const [schoolInput, setSchoolInput] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchAllCurriculumData().then(setStore);
    }, []);

    useEffect(() => {
        if (!user) return;
        setNameInput(user.full_name || "");
        setClassInput(user.student_class || "Class 10");
        setSchoolInput(user.school_name || "");
        fetchUserAttempts(user.id).then(setAttempts);
        fetchUserPurchases(user.id).then(setPurchases);
    }, [user]);

    if (loading) {
        return <div className="py-24 text-center text-sm text-slate-500">Loading profile...</div>;
    }

    if (!user) {
        return (
            <div className="max-w-lg mx-auto px-4 py-20 text-center">
                <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm space-y-4">
                    <h1 className="text-2xl font-extrabold text-slate-900">Sign in to view your Profile</h1>
                    <p className="text-sm text-slate-600">
                        Track your mock test attempts, scores, unlocked test series, and Olympiad history.
                    </p>
                    <Link
                        href="/login"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-colors"
                    >
                        Go to Login <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        );
    }

    const tests = store?.tests ?? [];
    const freeTests = tests.filter((t) => !t.is_paid);
    const purchasedTestIds = new Set(purchases.map((p) => p.test_id));
    const unlockedPaidTests = tests.filter((t) => t.is_paid && purchasedTestIds.has(t.id));

    const avgPct =
        attempts.length > 0
            ? Math.round(
                attempts.reduce((sum, a) => {
                    const test = tests.find((t) => t.id === a.test_id);
                    const total = test?.total_marks || 20;
                    return sum + (a.score / total) * 100;
                }, 0) / attempts.length
            )
            : 0;

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        await updateProfile({
            full_name: nameInput.trim(),
            student_class: classInput,
            school_name: schoolInput.trim(),
        });
        setSaving(false);
        setEditing(false);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
            {/* Header Profile Card */}
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start sm:items-center gap-4">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white text-2xl font-extrabold flex items-center justify-center shrink-0 shadow-md shadow-indigo-200">
                            {(user.full_name || user.email || "S")[0].toUpperCase()}
                        </div>
                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-2xl font-extrabold text-slate-900">
                                    {user.full_name || "Pencil91 Student"}
                                </h1>
                                {user.role === "admin" ? (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
                                        <ShieldCheck className="h-3.5 w-3.5" /> Admin
                                    </span>
                                ) : (
                                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                                        {user.student_class || "Set Class"}
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-slate-500 mt-0.5">{user.email}</p>
                            {user.school_name && (
                                <p className="text-xs text-slate-500 mt-1 inline-flex items-center gap-1.5">
                                    <School className="h-3.5 w-3.5" /> {user.school_name}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <button
                            onClick={() => setEditing((v) => !v)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white text-slate-700 text-sm font-semibold transition-colors"
                        >
                            <Edit3 className="h-4 w-4" /> Edit Profile
                        </button>
                        {user.role === "admin" && (
                            <Link
                                href="/admin"
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
                            >
                                <ShieldCheck className="h-4 w-4" /> Admin Panel
                            </Link>
                        )}
                        <button
                            onClick={async () => {
                                await signOut();
                                router.push("/");
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-semibold transition-colors"
                        >
                            <LogOut className="h-4 w-4" /> Sign Out
                        </button>
                    </div>
                </div>

                {editing && (
                    <form
                        onSubmit={handleSave}
                        className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
                    >
                        <div>
                            <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
                            <input
                                required
                                type="text"
                                value={nameInput}
                                onChange={(e) => setNameInput(e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-indigo-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-600 mb-1">Class</label>
                            <select
                                value={classInput}
                                onChange={(e) => setClassInput(e.target.value as ClassName)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-indigo-500 outline-none bg-white"
                            >
                                <option value="Class 8">Class 8</option>
                                <option value="Class 9">Class 9</option>
                                <option value="Class 10">Class 10</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-600 mb-1">School / City</label>
                            <input
                                type="text"
                                value={schoolInput}
                                onChange={(e) => setSchoolInput(e.target.value)}
                                placeholder="Optional"
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-indigo-500 outline-none"
                            />
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm"
                            >
                                {saving ? "Saving..." : "Save"}
                            </button>
                            <button
                                type="button"
                                onClick={() => setEditing(false)}
                                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>

            {/* KPI Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-white border border-slate-200 p-5">
                    <ClipboardCheck className="h-5 w-5 text-indigo-600 mb-2" />
                    <p className="text-2xl font-extrabold text-slate-900">{attempts.length}</p>
                    <p className="text-xs font-medium text-slate-500">Tests Completed</p>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 p-5">
                    <Award className="h-5 w-5 text-emerald-600 mb-2" />
                    <p className="text-2xl font-extrabold text-emerald-600">{avgPct}%</p>
                    <p className="text-xs font-medium text-slate-500">Average Score</p>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 p-5">
                    <Unlock className="h-5 w-5 text-amber-500 mb-2" />
                    <p className="text-2xl font-extrabold text-slate-900">{unlockedPaidTests.length}</p>
                    <p className="text-xs font-medium text-slate-500">Paid Tests Unlocked</p>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 p-5">
                    <Sparkles className="h-5 w-5 text-violet-600 mb-2" />
                    <p className="text-2xl font-extrabold text-slate-900">{freeTests.length}</p>
                    <p className="text-xs font-medium text-slate-500">Free Tests Ready</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* My Test Attempts & Progress */}
                <section className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-extrabold text-slate-900">
                            My Test Attempts & Progress
                        </h2>
                        <Link
                            href={
                                user.student_class === "Class 8"
                                    ? "/class/class-8"
                                    : user.student_class === "Class 9"
                                        ? "/class/class-9"
                                        : "/class/class-10"
                            }
                            className="text-xs font-bold text-indigo-600 hover:underline"
                        >
                            Take a new test
                        </Link>
                    </div>

                    {attempts.length === 0 ? (
                        <div className="py-12 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-200">
                            <p className="text-sm font-semibold text-slate-700">No attempts yet</p>
                            <p className="text-xs text-slate-500 mt-1 mb-4">
                                Attempt a chapter mock or Olympiad PYQ to see your score analytics here.
                            </p>
                            <Link
                                href="/test/test-10m1-mock1"
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
                            >
                                Try Free Mock Test 1
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {attempts.map((att) => {
                                const test = tests.find((t) => t.id === att.test_id);
                                const max = test?.total_marks || 20;
                                const pct = Math.min(100, Math.round((att.score / max) * 100));
                                return (
                                    <div
                                        key={att.id}
                                        className="rounded-2xl border border-slate-200 p-4 hover:border-indigo-200 transition-colors"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    {test?.olympiad_id && (
                                                        <Trophy className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                                                    )}
                                                    <p className="text-sm font-bold text-slate-900">
                                                        {test?.title ?? att.test_id}
                                                    </p>
                                                </div>
                                                <p className="text-xs text-slate-500 mt-0.5">
                                                    Attempted on {formatDateTime(att.created_at)}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="text-right">
                                                    <p className="text-sm font-extrabold text-indigo-700">
                                                        {att.score} / {max}
                                                    </p>
                                                    <p className="text-[11px] font-semibold text-emerald-600">{pct}%</p>
                                                </div>
                                                <Link
                                                    href={`/test/${att.test_id}`}
                                                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 text-xs font-bold text-slate-700 hover:text-indigo-700 transition-colors"
                                                >
                                                    Retake
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all"
                                                style={{ width: `${pct}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>

                {/* My Enrolled / Purchased Test Series */}
                <section className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-6 space-y-5">
                    <h2 className="text-lg font-extrabold text-slate-900">
                        My Enrolled & Unlocked Series
                    </h2>

                    {/* Unlocked Paid */}
                    <div className="space-y-2.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
                            Paid Tests Unlocked ({unlockedPaidTests.length})
                        </p>
                        {unlockedPaidTests.length === 0 ? (
                            <p className="text-xs text-slate-500 bg-amber-50/60 border border-amber-200/70 rounded-xl p-3">
                                No paid tests unlocked yet. Ready for Razorpay checkout when you upgrade any
                                Pro mock or Olympiad paper!
                            </p>
                        ) : (
                            unlockedPaidTests.map((t) => (
                                <Link
                                    key={t.id}
                                    href={`/test/${t.id}`}
                                    className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/50 p-3 hover:bg-amber-50 transition-colors"
                                >
                                    <div className="min-w-0">
                                        <p className="text-xs font-bold text-slate-900 truncate">{t.title}</p>
                                        <p className="text-[11px] text-amber-700 font-semibold">
                                            Unlocked • Paid {formatCurrency(t.price)}
                                        </p>
                                    </div>
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                                </Link>
                            ))
                        )}
                    </div>

                    {/* Free Included Series */}
                    <div className="space-y-2.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                            Free Access Included ({freeTests.length})
                        </p>
                        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                            {freeTests.slice(0, 6).map((t) => (
                                <Link
                                    key={t.id}
                                    href={`/test/${t.id}`}
                                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 hover:border-emerald-300 transition-colors"
                                >
                                    <p className="text-xs font-semibold text-slate-800 truncate">{t.title}</p>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 shrink-0">
                                        Free
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
