export type UserRole = "student" | "admin";
export type ClassName = "Class 8" | "Class 9" | "Class 10";
export type QuestionType = "mcq" | "short" | "long";
export type VideoSourceType = "link" | "upload";
export type PaymentStatus = "pending" | "completed";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  student_class: ClassName | null;
  school_name: string;
  role: UserRole;
  created_at: string;
}

export interface ClassRecord {
  id: string;
  name: ClassName;
}

export interface Subject {
  id: string;
  class_id: string;
  name: string;
}

export interface Chapter {
  id: string;
  subject_id: string;
  chapter_number: number;
  title: string;
  description: string;
}

export interface Note {
  id: string;
  chapter_id: string;
  title: string;
  content_markdown: string;
  pdf_url: string | null;
  created_at: string;
}

export interface VideoLecture {
  id: string;
  chapter_id: string;
  title: string;
  source_type: VideoSourceType;
  video_url: string;
  duration: string;
  created_at: string;
}

export type OlympiadScope = "indian" | "international";

export interface OlympiadCategory {
  id: string;
  name: string;
  short_code: string;
  description: string;
  scope?: OlympiadScope;
}

export interface TestRecord {
  id: string;
  chapter_id: string | null;
  olympiad_id: string | null;
  class_id: string;
  year: number | null;
  title: string;
  mock_number: number;
  is_paid: boolean;
  price: number;
  total_marks: number;
  duration_minutes: number;
}

export interface Question {
  id: string;
  test_id: string;
  type: QuestionType;
  question_text: string;
  options_json: string[] | null;
  correct_answer: string;
  /** Crisp minimum-step Olympiad / exam-scoring solution shown in review & AI Tutor */
  solution?: string;
  marks: number;
}

export interface TestAttempt {
  id: string;
  user_id: string;
  test_id: string;
  answers_json: Record<string, string>;
  score: number;
  created_at: string;
}

export interface UserPurchase {
  id: string;
  user_id: string;
  test_id: string;
  payment_status: PaymentStatus;
  payment_ref: string;
  unlocked_at: string;
}

export interface AIMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface AIAnswerResponse {
  answer: string;
  keyConcepts?: string[];
  feedback?: string;
  provider: "gemini" | "openai" | "demo";
  model: string;
}
