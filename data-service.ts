"use client";

import type {
    Chapter,
    ClassRecord,
    Note,
    OlympiadCategory,
    Profile,
    Question,
    Subject,
    TestAttempt,
    TestRecord,
    UserPurchase,
    VideoLecture,
} from "@/types/database";
import {
    SEED_ATTEMPTS,
    SEED_CHAPTERS,
    SEED_CLASSES,
    SEED_NOTES,
    SEED_OLYMPIADS,
    SEED_PROFILES,
    SEED_PURCHASES,
    SEED_QUESTIONS,
    SEED_SUBJECTS,
    SEED_TESTS,
    SEED_VIDEOS,
} from "./seed-data";
import { createClient } from "./supabase/client";
import { isSupabaseConfigured } from "./supabase/config";
import { generateId } from "./utils";

const STORAGE_KEY = "pencil91_store_v2";
const LEGACY_STORAGE_KEY = "pencil91_store_v1";

export interface LocalStore {
    classes: ClassRecord[];
    subjects: Subject[];
    chapters: Chapter[];
    notes: Note[];
    videos: VideoLecture[];
    olympiads: OlympiadCategory[];
    tests: TestRecord[];
    questions: Question[];
    profiles: Profile[];
    attempts: TestAttempt[];
    purchases: UserPurchase[];
}

function defaultStore(): LocalStore {
    return {
        classes: SEED_CLASSES,
        subjects: SEED_SUBJECTS,
        chapters: SEED_CHAPTERS,
        notes: SEED_NOTES,
        videos: SEED_VIDEOS,
        olympiads: SEED_OLYMPIADS,
        tests: SEED_TESTS,
        questions: SEED_QUESTIONS,
        profiles: SEED_PROFILES,
        attempts: SEED_ATTEMPTS,
        purchases: SEED_PURCHASES,
    };
}

export function readLocalStore(): LocalStore {
    if (typeof window === "undefined") {
        return defaultStore();
    }
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            const initial = defaultStore();
            // Preserve any existing demo user profile/attempts/purchases from v1
            const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
            if (legacyRaw) {
                try {
                    const legacy = JSON.parse(legacyRaw) as Partial<LocalStore>;
                    if (Array.isArray(legacy.profiles)) {
                        const seedIds = new Set(initial.profiles.map((p) => p.id));
                        const customProfiles = legacy.profiles.filter((p) => !seedIds.has(p.id));
                        initial.profiles = [...customProfiles, ...initial.profiles];
                    }
                    if (Array.isArray(legacy.attempts)) {
                        const seedIds = new Set(initial.attempts.map((a) => a.id));
                        const customAttempts = legacy.attempts.filter((a) => !seedIds.has(a.id));
                        initial.attempts = [...customAttempts, ...initial.attempts];
                    }
                    if (Array.isArray(legacy.purchases)) {
                        const seedIds = new Set(initial.purchases.map((p) => p.id));
                        const customPurchases = legacy.purchases.filter((p) => !seedIds.has(p.id));
                        initial.purchases = [...customPurchases, ...initial.purchases];
                    }
                } catch {
                    // Ignore malformed legacy store
                }
            }
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
            return initial;
        }
        return { ...defaultStore(), ...JSON.parse(raw) };
    } catch {
        return defaultStore();
    }
}

export function writeLocalStore(store: LocalStore) {
    if (typeof window === "undefined") return;
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
        // Ignore storage quota errors in demo mode
    }
}

export function resetLocalStore() {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(STORAGE_KEY);
}

// ============================================================================
// READ HELPERS (Supabase when configured, local seed store fallback otherwise)
// ============================================================================

export async function fetchAllCurriculumData(): Promise<LocalStore> {
    const local = readLocalStore();
    if (!isSupabaseConfigured()) return local;

    const sb = createClient();
    if (!sb) return local;

    try {
        const [
            classesRes,
            subjectsRes,
            chaptersRes,
            notesRes,
            videosRes,
            olympiadsRes,
            testsRes,
            questionsRes,
        ] = await Promise.all([
            sb.from("classes").select("*").order("id"),
            sb.from("subjects").select("*").order("name"),
            sb.from("chapters").select("*").order("chapter_number"),
            sb.from("notes").select("*").order("created_at", { ascending: false }),
            sb.from("videos").select("*").order("created_at", { ascending: false }),
            sb.from("olympiad_categories").select("*").order("short_code"),
            sb.from("tests").select("*").order("mock_number"),
            sb.from("questions").select("*"),
        ]);

        return {
            ...local,
            classes: classesRes.data?.length ? (classesRes.data as ClassRecord[]) : local.classes,
            subjects: subjectsRes.data?.length ? (subjectsRes.data as Subject[]) : local.subjects,
            chapters: chaptersRes.data?.length ? (chaptersRes.data as Chapter[]) : local.chapters,
            notes: notesRes.data ? (notesRes.data as Note[]) : local.notes,
            videos: videosRes.data ? (videosRes.data as VideoLecture[]) : local.videos,
            olympiads: olympiadsRes.data?.length
                ? (olympiadsRes.data as OlympiadCategory[])
                : local.olympiads,
            tests: testsRes.data ? (testsRes.data as TestRecord[]) : local.tests,
            questions: questionsRes.data ? (questionsRes.data as Question[]) : local.questions,
        };
    } catch {
        return local;
    }
}

export async function fetchUserAttempts(userId: string): Promise<TestAttempt[]> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb
                .from("test_attempts")
                .select("*")
                .eq("user_id", userId)
                .order("created_at", { ascending: false });
            if (!error && data) return data as TestAttempt[];
        }
    }
    return readLocalStore()
        .attempts.filter((a) => a.user_id === userId)
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export async function fetchUserPurchases(userId: string): Promise<UserPurchase[]> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb
                .from("user_purchases")
                .select("*")
                .eq("user_id", userId)
                .eq("payment_status", "completed");
            if (!error && data) return data as UserPurchase[];
        }
    }
    return readLocalStore().purchases.filter(
        (p) => p.user_id === userId && p.payment_status === "completed"
    );
}

export async function fetchAllProfiles(): Promise<Profile[]> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb
                .from("profiles")
                .select("*")
                .order("created_at", { ascending: false });
            if (!error && data) return data as Profile[];
        }
    }
    return readLocalStore().profiles;
}

export async function fetchAllPurchases(): Promise<UserPurchase[]> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb
                .from("user_purchases")
                .select("*")
                .order("unlocked_at", { ascending: false });
            if (!error && data) return data as UserPurchase[];
        }
    }
    return readLocalStore().purchases;
}

// ============================================================================
// WRITE HELPERS (Attempts, Purchases, Profiles)
// ============================================================================

export async function saveTestAttempt(
    attempt: Omit<TestAttempt, "id" | "created_at">
): Promise<TestAttempt> {
    const newAttempt: TestAttempt = {
        ...attempt,
        id: generateId("att"),
        created_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb
                .from("test_attempts")
                .insert({
                    user_id: attempt.user_id,
                    test_id: attempt.test_id,
                    answers_json: attempt.answers_json,
                    score: attempt.score,
                })
                .select()
                .single();
            if (!error && data) return data as TestAttempt;
        }
    }

    const store = readLocalStore();
    store.attempts = [newAttempt, ...store.attempts];
    writeLocalStore(store);
    return newAttempt;
}

export async function unlockPaidTest(
    userId: string,
    testId: string,
    paymentRef?: string
): Promise<UserPurchase> {
    const purchase: UserPurchase = {
        id: generateId("pur"),
        user_id: userId,
        test_id: testId,
        payment_status: "completed",
        payment_ref: paymentRef ?? `rzp_demo_${Date.now().toString(36).toUpperCase()}`,
        unlocked_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb
                .from("user_purchases")
                .upsert(
                    {
                        user_id: userId,
                        test_id: testId,
                        payment_status: "completed",
                        payment_ref: purchase.payment_ref,
                    },
                    { onConflict: "user_id,test_id" }
                )
                .select()
                .single();
            if (!error && data) return data as UserPurchase;
        }
    }

    const store = readLocalStore();
    const exists = store.purchases.some(
        (p) => p.user_id === userId && p.test_id === testId && p.payment_status === "completed"
    );
    if (!exists) {
        store.purchases = [purchase, ...store.purchases];
        writeLocalStore(store);
    }
    return purchase;
}

export async function upsertProfileRecord(profile: Profile): Promise<Profile> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb
                .from("profiles")
                .update({
                    full_name: profile.full_name,
                    student_class: profile.student_class,
                    school_name: profile.school_name,
                })
                .eq("id", profile.id)
                .select()
                .single();
            if (!error && data) return data as Profile;
        }
    }

    const store = readLocalStore();
    const idx = store.profiles.findIndex((p) => p.id === profile.id);
    if (idx >= 0) {
        store.profiles[idx] = profile;
    } else {
        store.profiles = [profile, ...store.profiles];
    }
    writeLocalStore(store);
    return profile;
}

// ============================================================================
// ADMIN CRUD HELPERS + SUPABASE STORAGE UPLOADS
// ============================================================================

export async function uploadFileToBucket(
    bucket: "notes-pdfs" | "videos",
    file: File
): Promise<{ url: string; mode: "supabase" | "demo" }> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
            const path = `${Date.now()}-${safeName}`;
            const { error } = await sb.storage.from(bucket).upload(path, file, {
                cacheControl: "3600",
                upsert: false,
            });
            if (error) {
                throw new Error(`Upload failed: ${error.message}`);
            }
            const { data } = sb.storage.from(bucket).getPublicUrl(path);
            return { url: data.publicUrl, mode: "supabase" };
        }
    }
    // Demo mode: create a temporary local object URL so preview works immediately
    return { url: URL.createObjectURL(file), mode: "demo" };
}

export async function createChapterRecord(
    chapter: Omit<Chapter, "id">
): Promise<Chapter> {
    const newChapter: Chapter = { ...chapter, id: generateId("ch") };
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb.from("chapters").insert(newChapter).select().single();
            if (error) throw new Error(error.message);
            return data as Chapter;
        }
    }
    const store = readLocalStore();
    store.chapters.push(newChapter);
    writeLocalStore(store);
    return newChapter;
}

export async function deleteChapterRecord(chapterId: string): Promise<void> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { error } = await sb.from("chapters").delete().eq("id", chapterId);
            if (error) throw new Error(error.message);
            return;
        }
    }
    const store = readLocalStore();
    store.chapters = store.chapters.filter((c) => c.id !== chapterId);
    writeLocalStore(store);
}

export async function createSubjectRecord(
    subject: Omit<Subject, "id">
): Promise<Subject> {
    const newSubject: Subject = { ...subject, id: generateId("sub") };
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb.from("subjects").insert(newSubject).select().single();
            if (error) throw new Error(error.message);
            return data as Subject;
        }
    }
    const store = readLocalStore();
    store.subjects.push(newSubject);
    writeLocalStore(store);
    return newSubject;
}

export async function createOlympiadRecord(
    oly: Omit<OlympiadCategory, "id">
): Promise<OlympiadCategory> {
    const newOly: OlympiadCategory = { ...oly, id: generateId("oly") };
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb
                .from("olympiad_categories")
                .insert(newOly)
                .select()
                .single();
            if (error) throw new Error(error.message);
            return data as OlympiadCategory;
        }
    }
    const store = readLocalStore();
    store.olympiads.push(newOly);
    writeLocalStore(store);
    return newOly;
}

export async function deleteOlympiadRecord(olympiadId: string): Promise<void> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { error } = await sb.from("olympiad_categories").delete().eq("id", olympiadId);
            if (error) throw new Error(error.message);
            return;
        }
    }
    const store = readLocalStore();
    store.olympiads = store.olympiads.filter((o) => o.id !== olympiadId);
    writeLocalStore(store);
}

export async function createNoteRecord(note: Omit<Note, "id" | "created_at">): Promise<Note> {
    const newNote: Note = {
        ...note,
        id: generateId("note"),
        created_at: new Date().toISOString(),
    };
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb
                .from("notes")
                .insert({
                    id: newNote.id,
                    chapter_id: newNote.chapter_id,
                    title: newNote.title,
                    content_markdown: newNote.content_markdown,
                    pdf_url: newNote.pdf_url,
                })
                .select()
                .single();
            if (error) throw new Error(error.message);
            return data as Note;
        }
    }
    const store = readLocalStore();
    store.notes = [newNote, ...store.notes];
    writeLocalStore(store);
    return newNote;
}

export async function deleteNoteRecord(noteId: string): Promise<void> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { error } = await sb.from("notes").delete().eq("id", noteId);
            if (error) throw new Error(error.message);
            return;
        }
    }
    const store = readLocalStore();
    store.notes = store.notes.filter((n) => n.id !== noteId);
    writeLocalStore(store);
}

export async function createVideoRecord(
    video: Omit<VideoLecture, "id" | "created_at">
): Promise<VideoLecture> {
    const newVideo: VideoLecture = {
        ...video,
        id: generateId("vid"),
        created_at: new Date().toISOString(),
    };
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb
                .from("videos")
                .insert({
                    id: newVideo.id,
                    chapter_id: newVideo.chapter_id,
                    title: newVideo.title,
                    source_type: newVideo.source_type,
                    video_url: newVideo.video_url,
                    duration: newVideo.duration,
                })
                .select()
                .single();
            if (error) throw new Error(error.message);
            return data as VideoLecture;
        }
    }
    const store = readLocalStore();
    store.videos = [newVideo, ...store.videos];
    writeLocalStore(store);
    return newVideo;
}

export async function deleteVideoRecord(videoId: string): Promise<void> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { error } = await sb.from("videos").delete().eq("id", videoId);
            if (error) throw new Error(error.message);
            return;
        }
    }
    const store = readLocalStore();
    store.videos = store.videos.filter((v) => v.id !== videoId);
    writeLocalStore(store);
}

export async function createTestRecord(test: Omit<TestRecord, "id">): Promise<TestRecord> {
    const newTest: TestRecord = { ...test, id: generateId("test") };
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb.from("tests").insert(newTest).select().single();
            if (error) throw new Error(error.message);
            return data as TestRecord;
        }
    }
    const store = readLocalStore();
    store.tests.push(newTest);
    writeLocalStore(store);
    return newTest;
}

export async function deleteTestRecord(testId: string): Promise<void> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { error } = await sb.from("tests").delete().eq("id", testId);
            if (error) throw new Error(error.message);
            return;
        }
    }
    const store = readLocalStore();
    store.tests = store.tests.filter((t) => t.id !== testId);
    store.questions = store.questions.filter((q) => q.test_id !== testId);
    writeLocalStore(store);
}

export async function createQuestionRecord(question: Omit<Question, "id">): Promise<Question> {
    const newQ: Question = { ...question, id: generateId("q") };
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { data, error } = await sb.from("questions").insert(newQ).select().single();
            if (error) throw new Error(error.message);
            return data as Question;
        }
    }
    const store = readLocalStore();
    store.questions.push(newQ);
    writeLocalStore(store);
    return newQ;
}

export async function deleteQuestionRecord(questionId: string): Promise<void> {
    if (isSupabaseConfigured()) {
        const sb = createClient();
        if (sb) {
            const { error } = await sb.from("questions").delete().eq("id", questionId);
            if (error) throw new Error(error.message);
            return;
        }
    }
    const store = readLocalStore();
    store.questions = store.questions.filter((q) => q.id !== questionId);
    writeLocalStore(store);
}
