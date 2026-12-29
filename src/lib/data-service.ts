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
import { generateId } from "./utils";

const STORAGE_KEY = "pencil91_store_v8";
const LEGACY_STORAGE_KEYS = [
  "pencil91_store_v7",
  "pencil91_store_v6",
  "pencil91_store_v5",
  "pencil91_store_v4",
  "pencil91_store_v3",
  "pencil91_store_v2",
  "pencil91_store_v1",
];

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
      // Preserve any existing user profile, test attempts, or unlocked purchases
      const legacyRaw = LEGACY_STORAGE_KEYS.map((k) => window.localStorage.getItem(k)).find(Boolean);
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
    // Ignore storage quota errors
  }
}

export function resetLocalStore() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

// ============================================================================
// READ HELPERS (Local browser persistence)
// ============================================================================

export async function fetchAllCurriculumData(): Promise<LocalStore> {
  return readLocalStore();
}

export async function fetchUserAttempts(userId: string): Promise<TestAttempt[]> {
  return readLocalStore()
    .attempts.filter((a) => a.user_id === userId)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export async function fetchUserPurchases(userId: string): Promise<UserPurchase[]> {
  return readLocalStore().purchases.filter(
    (p) => p.user_id === userId && p.payment_status === "completed"
  );
}

export async function fetchAllProfiles(): Promise<Profile[]> {
  return readLocalStore().profiles;
}

export async function fetchAllPurchases(): Promise<UserPurchase[]> {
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
// ADMIN CRUD HELPERS + LOCAL FILE PREVIEW UPLOADS
// ============================================================================

export async function uploadFileToBucket(
  _bucket: "notes-pdfs" | "videos",
  file: File
): Promise<{ url: string; mode: "demo" }> {
  return { url: URL.createObjectURL(file), mode: "demo" };
}

export async function createChapterRecord(chapter: Omit<Chapter, "id">): Promise<Chapter> {
  const newChapter: Chapter = { ...chapter, id: generateId("ch") };
  const store = readLocalStore();
  store.chapters.push(newChapter);
  writeLocalStore(store);
  return newChapter;
}

export async function deleteChapterRecord(chapterId: string): Promise<void> {
  const store = readLocalStore();
  store.chapters = store.chapters.filter((c) => c.id !== chapterId);
  writeLocalStore(store);
}

export async function createSubjectRecord(subject: Omit<Subject, "id">): Promise<Subject> {
  const newSubject: Subject = { ...subject, id: generateId("sub") };
  const store = readLocalStore();
  store.subjects.push(newSubject);
  writeLocalStore(store);
  return newSubject;
}

export async function createOlympiadRecord(
  oly: Omit<OlympiadCategory, "id">
): Promise<OlympiadCategory> {
  const newOly: OlympiadCategory = { ...oly, id: generateId("oly") };
  const store = readLocalStore();
  store.olympiads.push(newOly);
  writeLocalStore(store);
  return newOly;
}

export async function deleteOlympiadRecord(olympiadId: string): Promise<void> {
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
  const store = readLocalStore();
  store.notes = [newNote, ...store.notes];
  writeLocalStore(store);
  return newNote;
}

export async function deleteNoteRecord(noteId: string): Promise<void> {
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
  const store = readLocalStore();
  store.videos = [newVideo, ...store.videos];
  writeLocalStore(store);
  return newVideo;
}

export async function deleteVideoRecord(videoId: string): Promise<void> {
  const store = readLocalStore();
  store.videos = store.videos.filter((v) => v.id !== videoId);
  writeLocalStore(store);
}

export async function createTestRecord(test: Omit<TestRecord, "id">): Promise<TestRecord> {
  const newTest: TestRecord = { ...test, id: generateId("test") };
  const store = readLocalStore();
  store.tests.push(newTest);
  writeLocalStore(store);
  return newTest;
}

export async function deleteTestRecord(testId: string): Promise<void> {
  const store = readLocalStore();
  store.tests = store.tests.filter((t) => t.id !== testId);
  store.questions = store.questions.filter((q) => q.test_id !== testId);
  writeLocalStore(store);
}

export async function createQuestionRecord(question: Omit<Question, "id">): Promise<Question> {
  const newQ: Question = { ...question, id: generateId("q") };
  const store = readLocalStore();
  store.questions.push(newQ);
  writeLocalStore(store);
  return newQ;
}

export async function deleteQuestionRecord(questionId: string): Promise<void> {
  const store = readLocalStore();
  store.questions = store.questions.filter((q) => q.id !== questionId);
  writeLocalStore(store);
}
