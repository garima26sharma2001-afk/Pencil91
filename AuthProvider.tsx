"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { ClassName, Profile } from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { readLocalStore, upsertProfileRecord } from "@/lib/data-service";

const DEMO_SESSION_KEY = "pencil91_demo_user_id";

interface AuthContextValue {
    user: Profile | null;
    loading: boolean;
    isDemoMode: boolean;
    refreshProfile: () => Promise<void>;
    signInWithGoogle: () => Promise<{ error?: string }>;
    signInWithEmail: (email: string, password: string) => Promise<{ error?: string }>;
    signUpWithEmail: (
        email: string,
        password: string,
        fullName: string
    ) => Promise<{ error?: string; needsConfirmation?: boolean }>;
    signInAsDemo: (role: "student" | "admin") => void;
    updateProfile: (updates: {
        full_name: string;
        student_class: ClassName | null;
        school_name: string;
    }) => Promise<{ error?: string }>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const demoMode = !isSupabaseConfigured();

    const loadCurrentUser = useCallback(async () => {
        if (demoMode) {
            try {
                const savedId = window.localStorage.getItem(DEMO_SESSION_KEY);
                if (savedId) {
                    const store = readLocalStore();
                    const match = store.profiles.find((p) => p.id === savedId) ?? null;
                    setUser(match);
                } else {
                    setUser(null);
                }
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
            return;
        }

        const sb = createClient();
        if (!sb) {
            setLoading(false);
            return;
        }

        try {
            const {
                data: { session },
            } = await sb.auth.getSession();

            if (!session?.user) {
                setUser(null);
                setLoading(false);
                return;
            }

            const { data: profile } = await sb
                .from("profiles")
                .select("*")
                .eq("id", session.user.id)
                .single();

            if (profile) {
                setUser(profile as Profile);
            } else {
                const fallbackProfile: Profile = {
                    id: session.user.id,
                    email: session.user.email ?? "",
                    full_name:
                        session.user.user_metadata?.full_name ??
                        session.user.user_metadata?.name ??
                        "",
                    student_class: null,
                    school_name: "",
                    role: "student",
                    created_at: new Date().toISOString(),
                };
                await sb.from("profiles").upsert(fallbackProfile);
                setUser(fallbackProfile);
            }
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, [demoMode]);

    useEffect(() => {
        loadCurrentUser();

        if (!demoMode) {
            const sb = createClient();
            if (sb) {
                const {
                    data: { subscription },
                } = sb.auth.onAuthStateChange(() => {
                    loadCurrentUser();
                });
                return () => subscription.unsubscribe();
            }
        }
    }, [demoMode, loadCurrentUser]);

    const signInWithGoogle = useCallback(async () => {
        if (demoMode) {
            // Simulate Google sign-in for student in Demo Mode
            const store = readLocalStore();
            const student = store.profiles.find((p) => p.role === "student") ?? store.profiles[0];
            if (student) {
                window.localStorage.setItem(DEMO_SESSION_KEY, student.id);
                setUser(student);
            }
            return {};
        }

        const sb = createClient();
        if (!sb) return { error: "Supabase is not configured." };
        const { error } = await sb.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/login?onboarding=1`,
            },
        });
        return error ? { error: error.message } : {};
    }, [demoMode]);

    const signInWithEmail = useCallback(
        async (email: string, password: string) => {
            if (demoMode) {
                const store = readLocalStore();
                const found = store.profiles.find(
                    (p) => p.email.toLowerCase() === email.trim().toLowerCase()
                );
                if (found) {
                    window.localStorage.setItem(DEMO_SESSION_KEY, found.id);
                    setUser(found);
                    return {};
                }
                // Auto-create a demo student for convenience
                const newStudent: Profile = {
                    id: `demo-${Date.now().toString(36)}`,
                    email: email.trim().toLowerCase(),
                    full_name: email.split("@")[0].replace(/[._-]/g, " "),
                    student_class: null,
                    school_name: "",
                    role: email.toLowerCase().includes("admin") ? "admin" : "student",
                    created_at: new Date().toISOString(),
                };
                await upsertProfileRecord(newStudent);
                window.localStorage.setItem(DEMO_SESSION_KEY, newStudent.id);
                setUser(newStudent);
                return {};
            }

            const sb = createClient();
            if (!sb) return { error: "Supabase is not configured." };
            const { error } = await sb.auth.signInWithPassword({ email, password });
            if (error) return { error: error.message };
            await loadCurrentUser();
            return {};
        },
        [demoMode, loadCurrentUser]
    );

    const signUpWithEmail = useCallback(
        async (email: string, password: string, fullName: string) => {
            if (demoMode) {
                const newStudent: Profile = {
                    id: `demo-${Date.now().toString(36)}`,
                    email: email.trim().toLowerCase(),
                    full_name: fullName.trim(),
                    student_class: null,
                    school_name: "",
                    role: "student",
                    created_at: new Date().toISOString(),
                };
                await upsertProfileRecord(newStudent);
                window.localStorage.setItem(DEMO_SESSION_KEY, newStudent.id);
                setUser(newStudent);
                return {};
            }

            const sb = createClient();
            if (!sb) return { error: "Supabase is not configured." };
            const { data, error } = await sb.auth.signUp({
                email,
                password,
                options: {
                    data: { full_name: fullName },
                },
            });
            if (error) return { error: error.message };
            if (!data.session) {
                return { needsConfirmation: true };
            }
            await loadCurrentUser();
            return {};
        },
        [demoMode, loadCurrentUser]
    );

    const signInAsDemo = useCallback((role: "student" | "admin") => {
        const store = readLocalStore();
        const target = store.profiles.find((p) => p.role === role);
        if (target) {
            window.localStorage.setItem(DEMO_SESSION_KEY, target.id);
            setUser(target);
        }
    }, []);

    const updateProfile = useCallback(
        async (updates: {
            full_name: string;
            student_class: ClassName | null;
            school_name: string;
        }) => {
            if (!user) return { error: "Please log in first." };
            const updated: Profile = {
                ...user,
                ...updates,
            };
            try {
                const saved = await upsertProfileRecord(updated);
                setUser(saved);
                return {};
            } catch (err) {
                return { error: err instanceof Error ? err.message : "Could not update profile." };
            }
        },
        [user]
    );

    const signOut = useCallback(async () => {
        if (demoMode) {
            window.localStorage.removeItem(DEMO_SESSION_KEY);
            setUser(null);
            return;
        }
        const sb = createClient();
        if (sb) {
            await sb.auth.signOut();
        }
        setUser(null);
    }, [demoMode]);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isDemoMode: demoMode,
                refreshProfile: loadCurrentUser,
                signInWithGoogle,
                signInWithEmail,
                signUpWithEmail,
                signInAsDemo,
                updateProfile,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used inside <AuthProvider />");
    }
    return ctx;
}
