"use client";

import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Loader2, Send, Sparkles, X } from "lucide-react";
import type { AIAnswerResponse, AIMessage, Question } from "@/types/database";

interface AIAnswerDrawerProps {
    open: boolean;
    onClose: () => void;
    testTitle: string;
    question: Question | null;
    studentAnswer: string;
    thread: AIMessage[];
    onUpdateThread: (questionId: string, messages: AIMessage[]) => void;
}

export function AIAnswerDrawer({
    open,
    onClose,
    testTitle,
    question,
    studentAnswer,
    thread,
    onUpdateThread,
}: AIAnswerDrawerProps) {
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [providerBadge, setProviderBadge] = useState<string>("AI Tutor");
    const bottomRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [thread, loading]);

    // Auto-generate initial step-by-step explanation when opened on a fresh question
    useEffect(() => {
        if (!open || !question) return;
        if (thread.length > 0) return;

        let cancelled = false;
        const fetchInitial = async () => {
            setLoading(true);
            try {
                const res = await fetch("/api/ai-answer", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        testTitle,
                        question: question.question_text,
                        questionType: question.type,
                        options: question.options_json,
                        correctAnswer: question.correct_answer,
                        studentAnswer,
                    }),
                });
                const data = (await res.json()) as AIAnswerResponse;
                if (!cancelled) {
                    setProviderBadge(
                        data.provider === "gemini"
                            ? `Gemini (${data.model})`
                            : data.provider === "openai"
                                ? `OpenAI (${data.model})`
                                : "Local Demo Tutor"
                    );
                    onUpdateThread(question.id, [
                        {
                            role: "assistant",
                            content: data.answer || "Could not generate an answer right now.",
                            timestamp: new Date().toISOString(),
                        },
                    ]);
                }
            } catch {
                if (!cancelled) {
                    onUpdateThread(question.id, [
                        {
                            role: "assistant",
                            content: "Sorry, something went wrong reaching `/api/ai-answer`. Please try again.",
                            timestamp: new Date().toISOString(),
                        },
                    ]);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        fetchInitial();
        return () => {
            cancelled = true;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, question?.id]);

    if (!open || !question) return null;

    const handleFollowUp = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = input.trim();
        if (!trimmed || loading) return;

        const userMsg: AIMessage = {
            role: "user",
            content: trimmed,
            timestamp: new Date().toISOString(),
        };
        const nextThread = [...thread, userMsg];
        onUpdateThread(question.id, nextThread);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch("/api/ai-answer", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    testTitle,
                    question: question.question_text,
                    questionType: question.type,
                    options: question.options_json,
                    correctAnswer: question.correct_answer,
                    studentAnswer,
                    followUpMessages: nextThread,
                    userMessage: trimmed,
                }),
            });
            const data = (await res.json()) as AIAnswerResponse;
            setProviderBadge(
                data.provider === "gemini"
                    ? `Gemini (${data.model})`
                    : data.provider === "openai"
                        ? `OpenAI (${data.model})`
                        : "Local Demo Tutor"
            );
            onUpdateThread(question.id, [
                ...nextThread,
                {
                    role: "assistant",
                    content: data.answer || "Could not generate a reply.",
                    timestamp: new Date().toISOString(),
                },
            ]);
        } catch {
            onUpdateThread(question.id, [
                ...nextThread,
                {
                    role: "assistant",
                    content: "Could not reach the AI endpoint. Please try again.",
                    timestamp: new Date().toISOString(),
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const quickPrompts = [
        "Explain this more simply",
        "Give me a shortcut trick",
        "Why is my answer right/wrong?",
    ];

    return (
        <div className="flex flex-col h-full rounded-3xl bg-white border border-indigo-200 shadow-xl overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                    <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-amber-300 shrink-0" />
                        <h3 className="text-sm sm:text-base font-extrabold truncate">
                            Pencil91 AI Answer & Doubt Chat
                        </h3>
                    </div>
                    <p className="text-[11px] text-indigo-100 mt-0.5">{providerBadge}</p>
                </div>
                <button
                    onClick={onClose}
                    className="p-1.5 rounded-lg hover:bg-white/20 transition-colors shrink-0"
                    aria-label="Close AI Tutor"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>

            {/* Question Context Pill */}
            <div className="px-4 py-2.5 bg-indigo-50/70 border-b border-indigo-100 text-xs text-indigo-900 shrink-0">
                <span className="font-bold uppercase tracking-wider text-[10px] text-indigo-600 mr-1.5">
                    {question.type}
                </span>
                <span className="line-clamp-2 font-medium">{question.question_text}</span>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[260px] max-h-[520px]">
                {thread.map((msg, idx) => (
                    <div
                        key={idx}
                        className={
                            msg.role === "user"
                                ? "ml-8 rounded-2xl rounded-tr-sm bg-indigo-600 text-white px-4 py-2.5 text-sm shadow-sm"
                                : "mr-4 rounded-2xl rounded-tl-sm bg-slate-50 border border-slate-200 px-4 py-3 text-slate-800"
                        }
                    >
                        {msg.role === "user" ? (
                            <p className="whitespace-pre-wrap">{msg.content}</p>
                        ) : (
                            <div className="prose-pencil91 prose-pencil91-sm">
                                <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                            </div>
                        )}
                    </div>
                ))}

                {loading && (
                    <div className="mr-8 flex items-center gap-2 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs font-semibold text-indigo-700">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Generating step-by-step explanation...
                    </div>
                )}
                <div ref={bottomRef} />
            </div>

            {/* Quick Follow-Up Chips */}
            <div className="px-4 py-2 border-t border-slate-100 flex flex-wrap gap-1.5 shrink-0 bg-slate-50/60">
                {quickPrompts.map((p) => (
                    <button
                        key={p}
                        type="button"
                        disabled={loading}
                        onClick={() => setInput(p)}
                        className="px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-700 text-[11px] font-semibold text-slate-600 transition-colors"
                    >
                        {p}
                    </button>
                ))}
            </div>

            {/* Input */}
            <form
                onSubmit={handleFollowUp}
                className="p-3 border-t border-slate-200 bg-white flex items-center gap-2 shrink-0"
            >
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a follow-up doubt about this question..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-400 outline-none text-xs sm:text-sm"
                />
                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white transition-colors shrink-0"
                    aria-label="Send doubt"
                >
                    <Send className="h-4 w-4" />
                </button>
            </form>
        </div>
    );
}
