"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, ShieldCheck, Sparkles, X } from "lucide-react";
import type { TestRecord } from "@/types/database";
import { formatCurrency } from "@/lib/utils";
import { useAuth } from "./AuthProvider";
import { unlockPaidTest } from "@/lib/data-service";

interface UnlockTestModalProps {
    test: TestRecord | null;
    onClose: () => void;
    onUnlocked: (testId: string) => void;
}

export function UnlockTestModal({ test, onClose, onUnlocked }: UnlockTestModalProps) {
    const { user, isDemoMode } = useAuth();
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState("");

    if (!test) return null;

    const handleUnlock = async () => {
        if (!user) return;
        setProcessing(true);
        setError("");
        try {
            await unlockPaidTest(user.id, test.id);
            onUnlocked(test.id);
            onClose();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not unlock this test.");
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-md rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="bg-gradient-to-br from-amber-500 to-orange-500 px-6 py-5 text-white flex items-start justify-between">
                    <div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-bold mb-2">
                            <Lock className="h-3.5 w-3.5" />
                            Premium Test Series
                        </span>
                        <h3 className="text-xl font-extrabold leading-snug">{test.title}</h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                        aria-label="Close"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="p-6 space-y-5">
                    <div className="flex items-baseline justify-between border-b border-slate-100 pb-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                One-time Unlock
                            </p>
                            <p className="text-3xl font-extrabold text-slate-900 mt-0.5">
                                {formatCurrency(test.price)}
                            </p>
                        </div>
                        <div className="text-right text-xs text-slate-500">
                            <p>{test.duration_minutes} mins timer</p>
                            <p>{test.total_marks} total marks</p>
                        </div>
                    </div>

                    <ul className="space-y-2.5 text-sm text-slate-700">
                        <li className="flex items-center gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                            Unlimited re-attempts & score history tracking
                        </li>
                        <li className="flex items-center gap-2.5">
                            <Sparkles className="h-4 w-4 text-indigo-600 shrink-0" />
                            Instant AI step-by-step answers & follow-up chat
                        </li>
                        <li className="flex items-center gap-2.5">
                            <ShieldCheck className="h-4 w-4 text-amber-600 shrink-0" />
                            Ready for Razorpay / UPI checkout integration
                        </li>
                    </ul>

                    {error && (
                        <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                            {error}
                        </p>
                    )}

                    {!user ? (
                        <Link
                            href="/login"
                            className="block w-full text-center py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-colors"
                        >
                            Sign in to Unlock
                        </Link>
                    ) : (
                        <div className="space-y-2">
                            <button
                                onClick={handleUnlock}
                                disabled={processing}
                                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-sm shadow-sm shadow-indigo-200 transition-colors"
                            >
                                {processing
                                    ? "Unlocking..."
                                    : isDemoMode
                                        ? `Unlock Now (Demo Checkout • ${formatCurrency(test.price)})`
                                        : `Unlock with Demo Payment • ${formatCurrency(test.price)}`}
                            </button>
                            <p className="text-[11px] text-center text-slate-400">
                                Payment gateway placeholder — records a completed purchase in{" "}
                                <code>user_purchases</code>.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
