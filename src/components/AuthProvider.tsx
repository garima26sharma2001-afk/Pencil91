"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { ClassName, Profile } from "@/types/database";
import { readLocalStore, upsertProfileRecord } from "@/lib/data-service";

const SESSION_KEY = "pencil91_demo_user_id";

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

  const loadCurrentUser = useCallback(async () => {
    try {
      const savedId = window.localStorage.getItem(SESSION_KEY);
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
  }, []);

  useEffect(() => {
    loadCurrentUser();
  }, [loadCurrentUser]);

  const signInWithGoogle = useCallback(async () => {
    const store = readLocalStore();
    const student = store.profiles.find((p) => p.role === "student") ?? store.profiles[0];
    if (student) {
      window.localStorage.setItem(SESSION_KEY, student.id);
      setUser(student);
    }
    return {};
  }, []);

  const signInWithEmail = useCallback(async (email: string, _password: string) => {
    const store = readLocalStore();
    const found = store.profiles.find(
      (p) => p.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (found) {
      window.localStorage.setItem(SESSION_KEY, found.id);
      setUser(found);
      return {};
    }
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
    window.localStorage.setItem(SESSION_KEY, newStudent.id);
    setUser(newStudent);
    return {};
  }, []);

  const signUpWithEmail = useCallback(
    async (email: string, _password: string, fullName: string) => {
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
      window.localStorage.setItem(SESSION_KEY, newStudent.id);
      setUser(newStudent);
      return {};
    },
    []
  );

  const signInAsDemo = useCallback((role: "student" | "admin") => {
    const store = readLocalStore();
    const target = store.profiles.find((p) => p.role === role);
    if (target) {
      window.localStorage.setItem(SESSION_KEY, target.id);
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
      const updated: Profile = { ...user, ...updates };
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
    window.localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isDemoMode: true,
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
