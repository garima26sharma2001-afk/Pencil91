import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
    return (
        <footer className="bg-white border-t border-slate-200 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-2 space-y-3">
                        <Logo size="md" />
                        <p className="text-sm text-slate-600 max-w-md leading-relaxed">
                            Modern, distraction-free learning built for Indian students in Classes 8, 9 & 10.
                            Aligned with the New NCERT syllabus and major school Olympiads — backed by instant
                            AI step-by-step tutoring.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold text-slate-900 mb-3">NCERT Classes</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li>
                                <Link href="/class/class-8" className="hover:text-indigo-600 transition-colors">
                                    Class 8 Syllabus & Mocks
                                </Link>
                            </li>
                            <li>
                                <Link href="/class/class-9" className="hover:text-indigo-600 transition-colors">
                                    Class 9 Syllabus & Mocks
                                </Link>
                            </li>
                            <li>
                                <Link href="/class/class-10" className="hover:text-indigo-600 transition-colors">
                                    Class 10 Board Prep
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold text-slate-900 mb-3">Exams & Account</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li>
                                <Link href="/olympiads" className="hover:text-indigo-600 transition-colors">
                                    Indian Olympiads Hub
                                </Link>
                            </li>
                            <li>
                                <Link href="/profile" className="hover:text-indigo-600 transition-colors">
                                    Student Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link href="/login" className="hover:text-indigo-600 transition-colors">
                                    Student / Admin Login
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
                    <p>© {new Date().getFullYear()} Pencil91 EdTech. Made for Indian students.</p>
                    <p>New NCERT Curriculum • SOF IMO / NSO / IEO • SilverZone • IOQM</p>
                </div>
            </div>
        </footer>
    );
}
