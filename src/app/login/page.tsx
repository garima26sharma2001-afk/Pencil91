"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  GraduationCap,
  LogIn,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { Logo } from "@/components/Logo";
import type { ClassName } from "@/types/database";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    user,
    isDemoMode,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    signInAsDemo,
    updateProfile,
  } = useAuth();

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Onboarding fields
  const [obName, setObName] = useState("");
  const [obClass, setObClass] = useState<ClassName>("Class 10");
  const [obSchool, setObSchool] = useState("");

  const needsOnboarding =
    !!user &&
    user.role === "student" &&
    (!user.student_class || !user.full_name || searchParams.get("onboarding") === "1");

  useEffect(() => {
    if (user) {
      setObName(user.full_name || "");
      setObClass(user.student_class || "Class 10");
      setObSchool(user.school_name || "");
    }
  }, [user]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);
    try {
      if (mode === "login") {
        const res = await signInWithEmail(email, password);
        if (res.error) setError(res.error);
      } else {
        const res = await signUpWithEmail(email, password, fullName);
        if (res.error) {
          setError(res.error);
        } else if (res.needsConfirmation) {
          setNotice("Account created! Please check your email inbox to confirm your account.");
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    const res = await signInWithGoogle();
    if (res.error) setError(res.error);
  };

  const handleOnboardingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await updateProfile({
        full_name: obName.trim(),
        student_class: obClass,
        school_name: obSchool.trim(),
      });
      if (res.error) {
        setError(res.error);
      } else {
        router.push("/profile");
      }
    } finally {
      setSubmitting(false);
    }
  };

  // If authenticated and already onboarded, let them head straight to dashboard
  if (user && !needsOnboarding) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm space-y-5">
          <div className="h-14 w-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Welcome back, {user.full_name || "Student"}!
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Signed in as {user.email} ({user.role === "admin" ? "Admin" : user.student_class})
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2.5">
            <button
              onClick={() => router.push("/profile")}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-colors"
            >
              Go to Student Dashboard
            </button>
            {user.role === "admin" && (
              <button
                onClick={() => router.push("/admin")}
                className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
              >
                Open Admin Panel
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ONBOARDING STEP
  if (needsOnboarding && user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 sm:py-16">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-6 text-white">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-bold mb-2">
              <GraduationCap className="h-3.5 w-3.5" />
              Quick Onboarding
            </span>
            <h1 className="text-2xl font-extrabold">Complete Your Student Profile</h1>
            <p className="text-indigo-100 text-sm mt-1">
              We&apos;ll personalize your New NCERT syllabus and Olympiad tests.
            </p>
          </div>

          <form onSubmit={handleOnboardingSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={obName}
                onChange={(e) => setObName(e.target.value)}
                placeholder="e.g., Aarav Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Gmail ID (from Auth)
              </label>
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 text-sm cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Select Your Class *
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {(["Class 8", "Class 9", "Class 10"] as ClassName[]).map((cls) => (
                  <button
                    type="button"
                    key={cls}
                    onClick={() => setObClass(cls)}
                    className={
                      obClass === cls
                        ? "py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold border border-indigo-600 shadow-sm"
                        : "py-2.5 rounded-xl bg-white text-slate-700 text-sm font-semibold border border-slate-200 hover:border-indigo-300"
                    }
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                School Name / City <span className="text-slate-400 normal-case">(Optional)</span>
              </label>
              <input
                type="text"
                value={obSchool}
                onChange={(e) => setObSchool(e.target.value)}
                placeholder="e.g., Delhi Public School, Pune"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none text-sm"
              />
            </div>

            {error && (
              <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-sm shadow-sm shadow-indigo-200 transition-colors"
            >
              {submitting ? "Saving Profile..." : "Save & Open My Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Brand Pitch */}
        <div className="lg:col-span-6 space-y-6">
          <Logo size="lg" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            One account for <span className="text-indigo-600">New NCERT</span>, Mock Tests &{" "}
            <span className="text-amber-500">Olympiads</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Sign in with your Gmail or Email to save test attempts, unlock paid mock series,
            track chapter progress, and chat with the Pencil91 AI Tutor on any question.
          </p>

          {/* Demo Access Helper */}
          <div className="rounded-2xl bg-indigo-50/80 border border-indigo-200 p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <Sparkles className="h-4 w-4" />
              {isDemoMode ? "Instant Preview Mode (No Live Keys Needed)" : "Quick Sandbox Roles"}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isDemoMode
                ? "Supabase keys are not configured in .env.local yet. Jump right in as a demo Student or Admin — all changes persist in your browser."
                : "Try Pencil91 instantly with pre-seeded demo profiles, or sign in with Google / Email on the right."}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  signInAsDemo("student");
                  router.push("/profile");
                }}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white hover:bg-indigo-600 hover:text-white border border-indigo-200 text-indigo-700 font-bold text-xs transition-colors"
              >
                <GraduationCap className="h-4 w-4" />
                Demo Student
              </button>
              <button
                type="button"
                onClick={() => {
                  signInAsDemo("admin");
                  router.push("/admin");
                }}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
              >
                <ShieldCheck className="h-4 w-4" />
                Demo Admin
              </button>
            </div>
          </div>
        </div>

        {/* Right Auth Card */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-white border border-slate-200 shadow-lg p-6 sm:p-8 space-y-5">
            <div className="flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className={
                  mode === "login"
                    ? "flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white text-slate-900 font-bold text-sm shadow-sm"
                    : "flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-slate-500 font-semibold text-sm"
                }
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setError("");
                }}
                className={
                  mode === "signup"
                    ? "flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white text-slate-900 font-bold text-sm shadow-sm"
                    : "flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-slate-500 font-semibold text-sm"
                }
              >
                <UserPlus className="h-4 w-4" />
                Sign Up
              </button>
            </div>

            {/* Google OAuth Button */}
            <button
              type="button"
              onClick={handleGoogle}
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm transition-colors"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google (Gmail)
            </button>

            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-slate-200" />
              <span className="absolute bg-white px-3 text-xs font-semibold text-slate-400">
                or use email
              </span>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email / Gmail</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <input
                  required
                  type="password"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none text-sm"
                />
              </div>

              {error && (
                <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}
              {notice && (
                <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                  {notice}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-sm shadow-sm shadow-indigo-200 transition-colors"
              >
                {submitting
                  ? "Please wait..."
                  : mode === "login"
                    ? "Sign In"
                    : "Create Student Account"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-slate-500">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
