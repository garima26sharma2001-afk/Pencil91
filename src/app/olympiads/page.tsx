"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  Filter,
  Globe,
  Lock,
  Sparkles,
  Trophy,
  Unlock,
} from "lucide-react";
import {
  fetchAllCurriculumData,
  fetchUserPurchases,
  type LocalStore,
} from "@/lib/data-service";
import { useAuth } from "@/components/AuthProvider";
import { UnlockTestModal } from "@/components/UnlockTestModal";
import type { OlympiadScope, TestRecord } from "@/types/database";
import { cn, formatCurrency } from "@/lib/utils";

const YEARS = [2025, 2024, 2023, 2022, 2021];

function OlympiadsContent() {
  const searchParams = useSearchParams();
  const { user } = useAuth();

  const [store, setStore] = useState<LocalStore | null>(null);
  const [scopeFilter, setScopeFilter] = useState<"all" | OlympiadScope>(
    (searchParams.get("scope") as OlympiadScope) || "all"
  );
  const [selectedOly, setSelectedOly] = useState<string>(
    searchParams.get("category") ?? "all"
  );
  const [selectedClass, setSelectedClass] = useState<string>(
    searchParams.get("class") ?? "all"
  );
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<"all" | "free" | "paid">("all");
  const [purchasedIds, setPurchasedIds] = useState<Set<string>>(new Set());
  const [unlockModalTest, setUnlockModalTest] = useState<TestRecord | null>(null);

  useEffect(() => {
    fetchAllCurriculumData().then(setStore);
  }, []);

  useEffect(() => {
    if (!user) {
      setPurchasedIds(new Set());
      return;
    }
    fetchUserPurchases(user.id).then((list) =>
      setPurchasedIds(new Set(list.map((p) => p.test_id)))
    );
  }, [user]);

  const allOlympiads = useMemo(() => store?.olympiads ?? [], [store]);

  const getScope = (scope?: OlympiadScope): OlympiadScope =>
    scope === "international" ? "international" : "indian";

  const indianCount = useMemo(
    () => allOlympiads.filter((o) => getScope(o.scope) === "indian").length,
    [allOlympiads]
  );
  const intlCount = useMemo(
    () => allOlympiads.filter((o) => getScope(o.scope) === "international").length,
    [allOlympiads]
  );

  const visibleOlympiads = useMemo(
    () =>
      allOlympiads.filter(
        (o) => scopeFilter === "all" || getScope(o.scope) === scopeFilter
      ),
    [allOlympiads, scopeFilter]
  );

  const filteredTests = useMemo(() => {
    const allowedOlyIds = new Set(visibleOlympiads.map((o) => o.id));
    const list = (store?.tests ?? []).filter(
      (t) => !!t.olympiad_id && allowedOlyIds.has(t.olympiad_id)
    );
    return list
      .filter((t) => selectedOly === "all" || t.olympiad_id === selectedOly)
      .filter((t) => selectedClass === "all" || t.class_id === selectedClass)
      .filter((t) => selectedYear === "all" || String(t.year) === selectedYear)
      .filter((t) =>
        priceFilter === "all" ? true : priceFilter === "free" ? !t.is_paid : t.is_paid
      )
      .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  }, [store, visibleOlympiads, selectedOly, selectedClass, selectedYear, priceFilter]);

  const handleScopeChange = (next: "all" | OlympiadScope) => {
    setScopeFilter(next);
    setSelectedOly("all");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 text-white p-7 sm:p-11 shadow-xl">
        <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />
        <div className="absolute right-24 -bottom-12 h-52 w-52 rounded-full bg-sky-400/20 blur-3xl pointer-events-none" />
        <div className="relative space-y-3 max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-xs font-bold">
            <Globe className="h-4 w-4 text-sky-300" />
            Previous 5 Years Question Papers (2021–2025)
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Indian & International Olympiads Hub
          </h1>
          <p className="text-indigo-100/90 text-sm sm:text-base leading-relaxed">
            Interactive timed test series covering India&apos;s top school Olympiads (
            <strong>SOF IMO, NSO, IEO, SilverZone, IOQM</strong>) and premier{" "}
            <strong>International Olympiads</strong> (
            <strong>AMC 8/10, IMO Global, SASMO, Kangaroo Math, IJSO, IPhO/IChO Jr</strong>) —
            complete with instant AI step-by-step solutions.
          </p>
        </div>
      </div>

      {/* Scope Tabs: All | Indian | International */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          onClick={() => handleScopeChange("all")}
          className={cn(
            "inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold border transition-all",
            scopeFilter === "all"
              ? "bg-slate-900 text-white border-slate-900 shadow-sm"
              : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300"
          )}
        >
          <Trophy className="h-4 w-4 text-amber-400" />
          All Olympiads ({allOlympiads.length})
        </button>

        <button
          onClick={() => handleScopeChange("indian")}
          className={cn(
            "inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold border transition-all",
            scopeFilter === "indian"
              ? "bg-amber-500 text-white border-amber-500 shadow-sm shadow-amber-200"
              : "bg-white text-slate-700 border-slate-200 hover:border-amber-300"
          )}
        >
          <Award className="h-4 w-4" />
          Indian Olympiads ({indianCount})
        </button>

        <button
          onClick={() => handleScopeChange("international")}
          className={cn(
            "inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold border transition-all",
            scopeFilter === "international"
              ? "bg-sky-600 text-white border-sky-600 shadow-sm shadow-sky-200"
              : "bg-white text-slate-700 border-slate-200 hover:border-sky-300"
          )}
        >
          <Globe className="h-4 w-4" />
          International Olympiads ({intlCount})
        </button>
      </div>

      {/* Category Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {visibleOlympiads.map((oly) => {
          const active = selectedOly === oly.id;
          const isIntl = getScope(oly.scope) === "international";
          const count = (store?.tests ?? []).filter((t) => t.olympiad_id === oly.id).length;
          return (
            <button
              key={oly.id}
              onClick={() => setSelectedOly(active ? "all" : oly.id)}
              className={cn(
                "text-left rounded-2xl border p-4 transition-all",
                active
                  ? isIntl
                    ? "bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-200"
                    : "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200"
                  : isIntl
                    ? "bg-white border-slate-200 hover:border-sky-300 hover:shadow-sm"
                    : "bg-white border-slate-200 hover:border-amber-300 hover:shadow-sm"
              )}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold",
                    active
                      ? "bg-white/20 text-white"
                      : isIntl
                        ? "bg-sky-50 text-sky-700 border border-sky-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                  )}
                >
                  {isIntl ? <Globe className="h-3 w-3" /> : <Award className="h-3 w-3" />}
                  {isIntl ? "Global" : "India"}
                </span>
                <span
                  className={cn(
                    "px-2 py-0.5 rounded-full text-[10px] font-bold",
                    active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                  )}
                >
                  {count} Paper{count === 1 ? "" : "s"}
                </span>
              </div>
              <p className={cn("text-sm font-extrabold", active ? "text-white" : "text-slate-900")}>
                {oly.short_code}
              </p>
              <p
                className={cn(
                  "text-[11px] line-clamp-2 mt-1",
                  active ? "text-white/90" : "text-slate-500"
                )}
              >
                {oly.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
          <Filter className="h-4 w-4" /> Filters
        </span>

        <select
          value={selectedOly}
          onChange={(e) => setSelectedOly(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 outline-none focus:border-indigo-400"
        >
          <option value="all">
            {scopeFilter === "indian"
              ? "All Indian Olympiads"
              : scopeFilter === "international"
                ? "All International Olympiads"
                : "All Olympiads"}
          </option>
          {visibleOlympiads.map((o) => (
            <option key={o.id} value={o.id}>
              {o.short_code} — {o.name}
            </option>
          ))}
        </select>

        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 outline-none focus:border-indigo-400"
        >
          <option value="all">All Classes (8–10)</option>
          <option value="class-8">Class 8</option>
          <option value="class-9">Class 9</option>
          <option value="class-10">Class 10</option>
        </select>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 outline-none focus:border-indigo-400"
        >
          <option value="all">All Years (2021–2025)</option>
          {YEARS.map((y) => (
            <option key={y} value={String(y)}>
              {y} PYQ Paper
            </option>
          ))}
        </select>

        <div className="inline-flex rounded-xl bg-slate-100 p-1 ml-auto">
          {(["all", "free", "paid"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPriceFilter(p)}
              className={cn(
                "px-3 py-1 rounded-lg text-xs font-bold capitalize transition-colors",
                priceFilter === p
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      <div className="space-y-4">
        <p className="text-sm font-bold text-slate-600">
          Showing {filteredTests.length} Olympiad PYQ Paper{filteredTests.length === 1 ? "" : "s"}
        </p>

        {filteredTests.length === 0 ? (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-14 text-center space-y-2">
            <p className="text-sm font-bold text-slate-700">No papers match these filters</p>
            <button
              onClick={() => {
                setScopeFilter("all");
                setSelectedOly("all");
                setSelectedClass("all");
                setSelectedYear("all");
                setPriceFilter("all");
              }}
              className="text-xs font-bold text-indigo-600 hover:underline"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTests.map((test) => {
              const oly = allOlympiads.find((o) => o.id === test.olympiad_id);
              const isIntl = getScope(oly?.scope) === "international";
              const isUnlocked =
                !test.is_paid || purchasedIds.has(test.id) || user?.role === "admin";

              return (
                <div
                  key={test.id}
                  className={cn(
                    "rounded-2xl bg-white border p-5 flex flex-col justify-between gap-4 transition-all",
                    isUnlocked
                      ? "border-slate-200 hover:border-indigo-300 hover:shadow-md"
                      : "border-amber-200 bg-amber-50/20"
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold",
                          isIntl
                            ? "bg-sky-50 text-sky-700"
                            : "bg-indigo-50 text-indigo-700"
                        )}
                      >
                        {isIntl && <Globe className="h-3 w-3" />}
                        {oly?.short_code ?? "Olympiad"} •{" "}
                        {test.class_id.replace("class-", "Class ")}
                      </span>
                      {test.is_paid ? (
                        isUnlocked ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                            <Unlock className="h-3 w-3" /> Unlocked
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                            <Lock className="h-3 w-3" /> {formatCurrency(test.price)}
                          </span>
                        )
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                          Free
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                      {test.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
                      {test.year && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-amber-500" /> {test.year}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {test.duration_minutes} mins
                      </span>
                      <span>
                        {(store?.questions ?? []).filter((q) => q.test_id === test.id).length} Qs
                      </span>
                      <span>{test.total_marks} Marks</span>
                    </div>
                  </div>

                  {isUnlocked ? (
                    <Link
                      href={`/test/${test.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm transition-colors"
                    >
                      <Sparkles className="h-4 w-4" /> Start PYQ Test
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <button
                      onClick={() => setUnlockModalTest(test)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm transition-colors"
                    >
                      <Lock className="h-4 w-4" /> Unlock PYQ ({formatCurrency(test.price)})
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <UnlockTestModal
        test={unlockModalTest}
        onClose={() => setUnlockModalTest(null)}
        onUnlocked={(id) => setPurchasedIds((prev) => new Set([...prev, id]))}
      />
    </div>
  );
}

export default function OlympiadsPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-sm text-slate-500">Loading Olympiads...</div>}>
      <OlympiadsContent />
    </Suspense>
  );
}
