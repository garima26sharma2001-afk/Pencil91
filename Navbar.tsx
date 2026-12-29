"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    ChevronDown,
    Menu,
    Search,
    ShieldCheck,
    Trophy,
    User,
    X,
} from "lucide-react";
import { Logo } from "./Logo";
import { useAuth } from "./AuthProvider";
import { QuickSearchModal } from "./QuickSearchModal";
import { cn } from "@/lib/utils";

const CLASS_LINKS = [
    { id: "class-8", label: "Class 8", subtitle: "New NCERT Foundation" },
    { id: "class-9", label: "Class 9", subtitle: "Core Concepts & Olympiads" },
    { id: "class-10", label: "Class 10", subtitle: "Board + HOTS Mastery" },
];

export function Navbar() {
    const pathname = usePathname();
    const { user, loading } = useAuth();
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [classDropdown, setClassDropdown] = useState(false);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setSearchOpen(true);
            }
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
        setClassDropdown(false);
    }, [pathname]);

    return (
        <>
            <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                        <Logo size="md" />

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-1">
                            {/* Class Selector Dropdown */}
                            <div className="relative">
                                <button
                                    onClick={() => setClassDropdown((v) => !v)}
                                    className={cn(
                                        "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors",
                                        pathname.startsWith("/class") || pathname.startsWith("/chapter")
                                            ? "bg-indigo-50 text-indigo-700"
                                            : "text-slate-700 hover:bg-slate-100"
                                    )}
                                >
                                    Classes
                                    <ChevronDown className="h-4 w-4" />
                                </button>

                                {classDropdown && (
                                    <>
                                        <div
                                            className="fixed inset-0 z-10"
                                            onClick={() => setClassDropdown(false)}
                                        />
                                        <div className="absolute left-0 mt-2 w-64 rounded-2xl bg-white border border-slate-200 shadow-xl p-2 z-20">
                                            {CLASS_LINKS.map((cl) => (
                                                <Link
                                                    key={cl.id}
                                                    href={`/class/${cl.id}`}
                                                    className="block rounded-xl px-3.5 py-2.5 hover:bg-indigo-50 transition-colors"
                                                >
                                                    <p className="text-sm font-bold text-slate-900">{cl.label}</p>
                                                    <p className="text-xs text-slate-500">{cl.subtitle}</p>
                                                </Link>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>

                            {CLASS_LINKS.map((cl) => (
                                <Link
                                    key={cl.id}
                                    href={`/class/${cl.id}`}
                                    className={cn(
                                        "hidden lg:inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                                        pathname === `/class/${cl.id}`
                                            ? "bg-indigo-50 text-indigo-700 font-semibold"
                                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                                    )}
                                >
                                    {cl.label}
                                </Link>
                            ))}

                            <Link
                                href="/olympiads"
                                className={cn(
                                    "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors",
                                    pathname.startsWith("/olympiads")
                                        ? "bg-amber-50 text-amber-800"
                                        : "text-slate-700 hover:bg-slate-100"
                                )}
                            >
                                <Trophy className="h-4 w-4 text-amber-500" />
                                Olympiads
                            </Link>
                        </nav>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2.5">
                        <button
                            onClick={() => setSearchOpen(true)}
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-indigo-300 text-slate-500 text-sm transition-colors"
                            aria-label="Quick Search"
                        >
                            <Search className="h-4 w-4" />
                            <span className="hidden sm:inline">Search...</span>
                            <kbd className="hidden xl:inline-flex px-1.5 py-0.5 text-[10px] font-semibold bg-white border border-slate-200 rounded text-slate-400">
                                Ctrl K
                            </kbd>
                        </button>

                        {user?.role === "admin" && (
                            <Link
                                href="/admin"
                                className={cn(
                                    "hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border transition-colors",
                                    pathname.startsWith("/admin")
                                        ? "bg-slate-900 text-white border-slate-900"
                                        : "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100"
                                )}
                            >
                                <ShieldCheck className="h-4 w-4" />
                                Admin Panel
                            </Link>
                        )}

                        {!loading && user ? (
                            <Link
                                href="/profile"
                                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-sm font-semibold text-slate-800 transition-colors"
                            >
                                <span className="h-7 w-7 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                                    {(user.full_name || user.email || "S")[0].toUpperCase()}
                                </span>
                                <span className="hidden sm:inline max-w-[110px] truncate">
                                    {user.full_name || "Profile"}
                                </span>
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-200 transition-colors"
                            >
                                <User className="h-4 w-4" />
                                <span>Login</span>
                            </Link>
                        )}

                        <button
                            onClick={() => setMobileOpen((v) => !v)}
                            className="md:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
                            aria-label="Toggle Menu"
                        >
                            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
                        <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Select Class
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                            {CLASS_LINKS.map((cl) => (
                                <Link
                                    key={cl.id}
                                    href={`/class/${cl.id}`}
                                    className="text-center py-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 text-sm font-semibold text-slate-800"
                                >
                                    {cl.label}
                                </Link>
                            ))}
                        </div>
                        <Link
                            href="/olympiads"
                            className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-semibold text-sm"
                        >
                            <Trophy className="h-4 w-4 text-amber-600" />
                            Indian Olympiads (5-Year PYQs)
                        </Link>
                        {user?.role === "admin" && (
                            <Link
                                href="/admin"
                                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 font-semibold text-sm"
                            >
                                <ShieldCheck className="h-4 w-4" />
                                Admin Dashboard
                            </Link>
                        )}
                    </div>
                )}
            </header>

            <QuickSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        </>
    );
}
