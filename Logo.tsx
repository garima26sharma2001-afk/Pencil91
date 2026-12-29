"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
    size?: "sm" | "md" | "lg";
    className?: string;
}

export function Logo({ size = "md", className }: LogoProps) {
    const iconBox =
        size === "sm" ? "h-8 w-8 rounded-lg" : size === "lg" ? "h-11 w-11 rounded-2xl" : "h-9 w-9 rounded-xl";
    const textSize =
        size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

    return (
        <Link href="/" className={cn("inline-flex items-center gap-2.5 group", className)}>
            <span
                className={cn(
                    iconBox,
                    "bg-gradient-to-br from-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-sm shadow-indigo-200 group-hover:scale-[1.03] transition-transform"
                )}
            >
                {/* Custom Pencil + Notebook SVG Logo Mark */}
                <svg
                    viewBox="0 0 24 24"
                    className={cn(size === "sm" ? "h-4.5 w-4.5" : size === "lg" ? "h-6 w-6" : "h-5 w-5")}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M4 19.5V5a2 2 0 0 1 2-2h7.5" />
                    <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H18a2 2 0 0 0 2-2v-6.5" />
                    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L12 14l-4 1 1-4Z" />
                </svg>
            </span>
            <span className={cn("font-display font-extrabold tracking-tight text-slate-900", textSize)}>
                Pencil<span className="text-indigo-600">91</span>
            </span>
        </Link>
    );
}
