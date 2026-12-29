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
import { CLASS_8_MATHS_CHAPTERS, CLASS_8_MATHS_NOTES } from "./class8-maths-notes";
import { CLASS_9_MATHS_CHAPTERS, CLASS_9_MATHS_NOTES } from "./class9-maths-notes";
import { CLASS_10_MATHS_CHAPTERS, CLASS_10_MATHS_NOTES } from "./class10-maths-notes";
import {
  INTERNATIONAL_OLYMPIADS,
  INTERNATIONAL_OLYMPIAD_QUESTIONS,
  INTERNATIONAL_OLYMPIAD_TESTS,
} from "./international-olympiads";
import {
  IMO_GLOBAL_2025_QUESTIONS,
  SASMO_8_2025_QUESTIONS,
  SOF_IMO_10_2025_QUESTIONS,
} from "./olympiad-papers-imo-sasmo";
import {
  IOQM_10_2025_QUESTIONS,
  SILVERZONE_8_2024_QUESTIONS,
  SOF_IEO_8_2025_QUESTIONS,
  SOF_NSO_9_2025_QUESTIONS,
} from "./olympiad-papers-indian";
import {
  AMC_10_2025_QUESTIONS,
  IJSO_9_2025_QUESTIONS,
  IPHO_ICHO_10_2025_QUESTIONS,
  KANGAROO_8_2025_QUESTIONS,
} from "./olympiad-papers-international";
import { OLYMPIAD_SOLUTIONS } from "./olympiad-solutions";
import { CHAPTER_MOCK_SOLUTIONS } from "./chapter-mock-solutions";

export const SEED_CLASSES: ClassRecord[] = [
  { id: "class-8", name: "Class 8" },
  { id: "class-9", name: "Class 9" },
  { id: "class-10", name: "Class 10" },
];

export const SEED_SUBJECTS: Subject[] = [
  { id: "sub-8-math", class_id: "class-8", name: "Mathematics" },
  { id: "sub-8-sci", class_id: "class-8", name: "Science" },
  { id: "sub-8-eng", class_id: "class-8", name: "English" },
  { id: "sub-9-math", class_id: "class-9", name: "Mathematics" },
  { id: "sub-9-sci", class_id: "class-9", name: "Science" },
  { id: "sub-9-eng", class_id: "class-9", name: "English" },
  { id: "sub-10-math", class_id: "class-10", name: "Mathematics" },
  { id: "sub-10-sci", class_id: "class-10", name: "Science" },
  { id: "sub-10-eng", class_id: "class-10", name: "English" },
];

export const SEED_CHAPTERS: Chapter[] = [
  // Class 8 — Mathematics (New NCERT Ganita Prakash Parts 1 & 2 — 14 Chapters)
  ...CLASS_8_MATHS_CHAPTERS,
  // Class 8 — Science & English
  {
    id: "ch-8-sci-1",
    subject_id: "sub-8-sci",
    chapter_number: 1,
    title: "Crop Production and Management",
    description:
      "Kharif & Rabi crops, soil preparation, sowing, irrigation techniques, weeding, harvesting, and grain storage.",
  },
  {
    id: "ch-8-sci-2",
    subject_id: "sub-8-sci",
    chapter_number: 2,
    title: "Microorganisms: Friend and Foe",
    description:
      "Useful microbes in curd, bread, nitrogen fixation, vaccines, and harmful disease-causing pathogens.",
  },
  {
    id: "ch-8-eng-1",
    subject_id: "sub-8-eng",
    chapter_number: 1,
    title: "The Best Christmas Present in the World",
    description:
      "Reading comprehension, vocabulary analysis, past tense verbs, and themes of peace and empathy.",
  },

  // Class 9 — Mathematics (New NCERT Ganita Manjari Parts I & II — 14 Chapters)
  ...CLASS_9_MATHS_CHAPTERS,
  // Class 9 — Science & English
  {
    id: "ch-9-sci-1",
    subject_id: "sub-9-sci",
    chapter_number: 1,
    title: "Matter in Our Surroundings",
    description:
      "Physical nature of matter, states of matter, effect of temperature and pressure, latent heat, and evaporation.",
  },
  {
    id: "ch-9-sci-2",
    subject_id: "sub-9-sci",
    chapter_number: 2,
    title: "Motion",
    description:
      "Distance vs displacement, speed, velocity, acceleration, distance-time & velocity-time graphs, and equations of motion.",
  },
  {
    id: "ch-9-eng-1",
    subject_id: "sub-9-eng",
    chapter_number: 1,
    title: "The Fun They Had",
    description:
      "Isaac Asimov's futuristic look at schools, comprehension skills, adverbs, and contrast writing.",
  },

  // Class 10 — Mathematics (Rationalised New NCERT — 14 Chapters)
  ...CLASS_10_MATHS_CHAPTERS,
  // Class 10 — Science & English
  {
    id: "ch-10-sci-1",
    subject_id: "sub-10-sci",
    chapter_number: 1,
    title: "Chemical Reactions and Equations",
    description:
      "Balancing chemical equations, combination, decomposition, displacement, double displacement, and redox reactions.",
  },
  {
    id: "ch-10-sci-2",
    subject_id: "sub-10-sci",
    chapter_number: 2,
    title: "Acids, Bases and Salts",
    description:
      "Chemical properties, pH scale, importance of pH in everyday life, bleaching powder, baking soda, and POP.",
  },
  {
    id: "ch-10-eng-1",
    subject_id: "sub-10-eng",
    chapter_number: 1,
    title: "A Letter to God",
    description:
      "Themes of faith and irony, metaphors, relative clauses, and board-style analytical long answers.",
  },
];

export const SEED_NOTES: Note[] = [
  // All 14 New NCERT Class 8 Maths (Ganita Prakash) Detailed Notes
  ...CLASS_8_MATHS_NOTES,
  // All 14 New NCERT Class 9 Maths (Ganita Manjari) Detailed Notes
  ...CLASS_9_MATHS_NOTES,
  // All 14 New NCERT Class 10 Maths Detailed Notes
  ...CLASS_10_MATHS_NOTES,
  {
    id: "note-9-sci-1",
    chapter_id: "ch-9-sci-1",
    title: "Matter in Our Surroundings — Concept Map & Notes",
    pdf_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    created_at: "2025-11-12T10:15:00Z",
    content_markdown: `# Matter in Our Surroundings (Class 9 — New NCERT)

Anything that occupies **space** and has **mass** is called **matter**.

## 1. Three Characteristics of Particles
1. Particles of matter have **spaces** between them.
2. Particles of matter are **continuously moving** (kinetic energy increases with temperature).
3. Particles of matter **attract** each other (strongest in solids, weakest in gases).

## 2. Comparison of States of Matter

| Property | Solid | Liquid | Gas |
| :--- | :--- | :--- | :--- |
| Shape | Definite | Takes container shape | Indefinite |
| Volume | Definite | Definite | Indefinite |
| Compressibility | Negligible | Very low | Very high |
| Diffusion Rate | Slowest | Moderate | Fastest |

## 3. Latent Heat & Temperature Scales
- **Kelvin Conversion:** \`T (K) = T (°C) + 273.15\` (approx. \`+ 273\` in NCERT problems)
- **Latent Heat of Fusion:** Heat energy required to change 1 kg of solid to liquid at atmospheric pressure at its melting point.
- **Latent Heat of Vaporisation:** Heat energy required to change 1 kg of liquid to gas at its boiling point.

## 4. Factors Increasing Evaporation
- Increase in **surface area**
- Increase in **temperature**
- Decrease in **humidity**
- Increase in **wind speed**

> **Why do we wear cotton clothes in summer?** Cotton absorbs sweat and exposes it to the atmosphere for faster evaporation, which absorbs latent heat from the body and produces a cooling effect.
`,
  },
  {
    id: "note-10-sci-1",
    chapter_id: "ch-10-sci-1",
    title: "Chemical Reactions and Equations — Balanced Guide",
    pdf_url: null,
    created_at: "2025-11-18T14:20:00Z",
    content_markdown: `# Chemical Reactions and Equations (Class 10 — New NCERT)

## Types of Chemical Reactions
1. **Combination:** \`CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat\` (Exothermic)
2. **Decomposition:**
   - Thermal: \`2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g)\`
   - Electrolytic: \`2H₂O(l) → 2H₂(g) + O₂(g)\`
   - Photolytic: \`2AgCl(s) → 2Ag(s) + Cl₂(g)\`
3. **Displacement:** \`Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)\`
4. **Double Displacement:** \`Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq)\`
5. **Redox:** Simultaneous **oxidation** (gain of O / loss of H) and **reduction** (loss of O / gain of H).
`,
  },
];

export const SEED_VIDEOS: VideoLecture[] = [
  {
    id: "vid-8-math-1",
    chapter_id: "ch-8-math-1",
    title: "A Square and A Cube — Patterns, Square Roots & Cube Roots",
    source_type: "link",
    video_url: "https://www.youtube.com/watch?v=9y_a_pG-bM8",
    duration: "14:20",
    created_at: "2025-11-11T09:00:00Z",
  },
  {
    id: "vid-9-math-1",
    chapter_id: "ch-9-math-1",
    title: "Coordinates, Distance, Midpoint & Section Formula Explained",
    source_type: "link",
    video_url: "https://www.youtube.com/watch?v=9G6bY8S3C7M",
    duration: "17:35",
    created_at: "2025-11-12T10:00:00Z",
  },
  {
    id: "vid-9-sci-1",
    chapter_id: "ch-9-sci-1",
    title: "States of Matter, Latent Heat & Evaporation",
    source_type: "link",
    video_url: "https://www.youtube.com/watch?v=QQsybALJoew",
    duration: "16:45",
    created_at: "2025-11-13T12:00:00Z",
  },
  {
    id: "vid-10-math-1",
    chapter_id: "ch-10-math-1",
    title: "Fundamental Theorem of Arithmetic & HCF/LCM Shortcuts",
    source_type: "link",
    video_url: "https://www.youtube.com/watch?v=uV1h6x0p9bE",
    duration: "19:30",
    created_at: "2025-11-16T08:30:00Z",
  },
  {
    id: "vid-10-math-2",
    chapter_id: "ch-10-math-1",
    title: "How to Prove √2, √3 & √5 are Irrational (Board Full Marks)",
    source_type: "upload",
    video_url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    duration: "11:05",
    created_at: "2025-11-17T15:10:00Z",
  },
  {
    id: "vid-10-sci-1",
    chapter_id: "ch-10-sci-1",
    title: "Balancing Equations & Redox Reactions in 15 Minutes",
    source_type: "link",
    video_url: "https://www.youtube.com/watch?v=zmdxMlb88Fs",
    duration: "15:10",
    created_at: "2025-11-19T10:00:00Z",
  },
];

export const SEED_OLYMPIADS: OlympiadCategory[] = [
  {
    id: "oly-imo",
    name: "SOF International Mathematics Olympiad",
    short_code: "SOF IMO",
    description:
      "India's largest school math Olympiad testing Logical Reasoning, Mathematical Reasoning, Everyday Math & Achievers Section.",
  },
  {
    id: "oly-nso",
    name: "SOF National Science Olympiad",
    short_code: "SOF NSO",
    description:
      "Conceptual science assessment focusing on Physics, Chemistry, Biology & higher-order analytical reasoning.",
  },
  {
    id: "oly-ieo",
    name: "SOF International English Olympiad",
    short_code: "SOF IEO",
    description:
      "Evaluates grammar, vocabulary, reading comprehension, and spoken & written English proficiency.",
  },
  {
    id: "oly-sz",
    name: "SilverZone International Olympiad of Mathematics",
    short_code: "SilverZone",
    description:
      "National-level competitive math paper strengthening algebraic thinking and problem-solving speed.",
  },
  {
    id: "oly-ioqm",
    name: "Indian Olympiad Qualifier in Mathematics",
    short_code: "IOQM/PRMO",
    scope: "indian",
    description:
      "Official HBCSE pathway to INMO & IMO covering number theory, geometry, combinatorics & algebra.",
  },
  ...INTERNATIONAL_OLYMPIADS,
];

export const SEED_TESTS: TestRecord[] = [
  // Class 10 Maths Ch 1 — 5 Mock Tests (3 Free, 2 Paid)
  {
    id: "test-10m1-mock1",
    chapter_id: "ch-10-math-1",
    olympiad_id: null,
    class_id: "class-10",
    year: null,
    title: "Mock Test 1: Prime Factorisation Basics",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 18,
    duration_minutes: 20,
  },
  {
    id: "test-10m1-mock2",
    chapter_id: "ch-10-math-1",
    olympiad_id: null,
    class_id: "class-10",
    year: null,
    title: "Mock Test 2: HCF & LCM Word Problems",
    mock_number: 2,
    is_paid: false,
    price: 0,
    total_marks: 15,
    duration_minutes: 20,
  },
  {
    id: "test-10m1-mock3",
    chapter_id: "ch-10-math-1",
    olympiad_id: null,
    class_id: "class-10",
    year: null,
    title: "Mock Test 3: Proofs of Irrationality",
    mock_number: 3,
    is_paid: false,
    price: 0,
    total_marks: 20,
    duration_minutes: 25,
  },
  {
    id: "test-10m1-mock4",
    chapter_id: "ch-10-math-1",
    olympiad_id: null,
    class_id: "class-10",
    year: null,
    title: "Mock Test 4: CBSE Competency & Case-Study Set",
    mock_number: 4,
    is_paid: true,
    price: 99,
    total_marks: 25,
    duration_minutes: 30,
  },
  {
    id: "test-10m1-mock5",
    chapter_id: "ch-10-math-1",
    olympiad_id: null,
    class_id: "class-10",
    year: null,
    title: "Mock Test 5: Real Numbers Grand Mock (HOTS)",
    mock_number: 5,
    is_paid: true,
    price: 149,
    total_marks: 30,
    duration_minutes: 40,
  },

  // Class 9 Maths Ch 1 (Orienting Yourself: Coordinates) — 5 Mock Tests
  {
    id: "test-9m1-mock1",
    chapter_id: "ch-9-math-1",
    olympiad_id: null,
    class_id: "class-9",
    year: null,
    title: "Mock Test 1: Cartesian Plane & Quadrants",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 18,
    duration_minutes: 20,
  },
  {
    id: "test-9m1-mock2",
    chapter_id: "ch-9-math-1",
    olympiad_id: null,
    class_id: "class-9",
    year: null,
    title: "Mock Test 2: Distance Formula Practice",
    mock_number: 2,
    is_paid: false,
    price: 0,
    total_marks: 15,
    duration_minutes: 20,
  },
  {
    id: "test-9m1-mock3",
    chapter_id: "ch-9-math-1",
    olympiad_id: null,
    class_id: "class-9",
    year: null,
    title: "Mock Test 3: Midpoint & Section Formula",
    mock_number: 3,
    is_paid: false,
    price: 0,
    total_marks: 20,
    duration_minutes: 25,
  },
  {
    id: "test-9m1-mock4",
    chapter_id: "ch-9-math-1",
    olympiad_id: null,
    class_id: "class-9",
    year: null,
    title: "Mock Test 4: Collinearity & Polygon Proofs",
    mock_number: 4,
    is_paid: true,
    price: 79,
    total_marks: 25,
    duration_minutes: 30,
  },
  {
    id: "test-9m1-mock5",
    chapter_id: "ch-9-math-1",
    olympiad_id: null,
    class_id: "class-9",
    year: null,
    title: "Mock Test 5: Coordinates Grand Mock (HOTS)",
    mock_number: 5,
    is_paid: true,
    price: 99,
    total_marks: 30,
    duration_minutes: 35,
  },

  // Class 9 Science Ch 1 — 5 Mock Tests
  {
    id: "test-9s1-mock1",
    chapter_id: "ch-9-sci-1",
    olympiad_id: null,
    class_id: "class-9",
    year: null,
    title: "Mock Test 1: States of Matter Basics",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 15,
    duration_minutes: 20,
  },
  {
    id: "test-9s1-mock2",
    chapter_id: "ch-9-sci-1",
    olympiad_id: null,
    class_id: "class-9",
    year: null,
    title: "Mock Test 2: Temperature & Kelvin Conversions",
    mock_number: 2,
    is_paid: false,
    price: 0,
    total_marks: 15,
    duration_minutes: 20,
  },
  {
    id: "test-9s1-mock3",
    chapter_id: "ch-9-sci-1",
    olympiad_id: null,
    class_id: "class-9",
    year: null,
    title: "Mock Test 3: Evaporation & Cooling Reasoning",
    mock_number: 3,
    is_paid: false,
    price: 0,
    total_marks: 20,
    duration_minutes: 25,
  },
  {
    id: "test-9s1-mock4",
    chapter_id: "ch-9-sci-1",
    olympiad_id: null,
    class_id: "class-9",
    year: null,
    title: "Mock Test 4: Latent Heat Numericals",
    mock_number: 4,
    is_paid: true,
    price: 79,
    total_marks: 25,
    duration_minutes: 30,
  },
  {
    id: "test-9s1-mock5",
    chapter_id: "ch-9-sci-1",
    olympiad_id: null,
    class_id: "class-9",
    year: null,
    title: "Mock Test 5: Full Chapter Mastery Mock",
    mock_number: 5,
    is_paid: true,
    price: 99,
    total_marks: 30,
    duration_minutes: 35,
  },

  // Class 8 Maths Ch 1 (A Square and A Cube) — 5 Mock Tests
  {
    id: "test-8m1-mock1",
    chapter_id: "ch-8-math-1",
    olympiad_id: null,
    class_id: "class-8",
    year: null,
    title: "Mock Test 1: Perfect Squares & Unit Digit Rules",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 12,
    duration_minutes: 15,
  },
  {
    id: "test-8m1-mock2",
    chapter_id: "ch-8-math-1",
    olympiad_id: null,
    class_id: "class-8",
    year: null,
    title: "Mock Test 2: Square Roots by Prime Factorisation",
    mock_number: 2,
    is_paid: false,
    price: 0,
    total_marks: 15,
    duration_minutes: 20,
  },
  {
    id: "test-8m1-mock3",
    chapter_id: "ch-8-math-1",
    olympiad_id: null,
    class_id: "class-8",
    year: null,
    title: "Mock Test 3: Cube Numbers & Cube Roots",
    mock_number: 3,
    is_paid: false,
    price: 0,
    total_marks: 18,
    duration_minutes: 20,
  },
  {
    id: "test-8m1-mock4",
    chapter_id: "ch-8-math-1",
    olympiad_id: null,
    class_id: "class-8",
    year: null,
    title: "Mock Test 4: Hardy–Ramanujan & Olympiad Drill",
    mock_number: 4,
    is_paid: true,
    price: 49,
    total_marks: 20,
    duration_minutes: 25,
  },
  {
    id: "test-8m1-mock5",
    chapter_id: "ch-8-math-1",
    olympiad_id: null,
    class_id: "class-8",
    year: null,
    title: "Mock Test 5: A Square and A Cube — Grand Mock",
    mock_number: 5,
    is_paid: true,
    price: 79,
    total_marks: 25,
    duration_minutes: 30,
  },

  // Indian Olympiads — Last 5 Years (2021–2025) PYQ Test Series
  {
    id: "test-oly-imo-10-2025",
    chapter_id: null,
    olympiad_id: "oly-imo",
    class_id: "class-10",
    year: 2025,
    title: "SOF IMO Class 10 — 2025 PYQ Paper",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 20,
    duration_minutes: 30,
  },
  {
    id: "test-oly-imo-10-2024",
    chapter_id: null,
    olympiad_id: "oly-imo",
    class_id: "class-10",
    year: 2024,
    title: "SOF IMO Class 10 — 2024 PYQ Paper",
    mock_number: 2,
    is_paid: false,
    price: 0,
    total_marks: 20,
    duration_minutes: 30,
  },
  {
    id: "test-oly-imo-10-2023",
    chapter_id: null,
    olympiad_id: "oly-imo",
    class_id: "class-10",
    year: 2023,
    title: "SOF IMO Class 10 — 2023 PYQ Paper",
    mock_number: 3,
    is_paid: true,
    price: 79,
    total_marks: 20,
    duration_minutes: 30,
  },
  {
    id: "test-oly-imo-10-2022",
    chapter_id: null,
    olympiad_id: "oly-imo",
    class_id: "class-10",
    year: 2022,
    title: "SOF IMO Class 10 — 2022 PYQ Paper",
    mock_number: 4,
    is_paid: true,
    price: 79,
    total_marks: 20,
    duration_minutes: 30,
  },
  {
    id: "test-oly-imo-10-2021",
    chapter_id: null,
    olympiad_id: "oly-imo",
    class_id: "class-10",
    year: 2021,
    title: "SOF IMO Class 10 — 2021 PYQ Paper",
    mock_number: 5,
    is_paid: true,
    price: 79,
    total_marks: 20,
    duration_minutes: 30,
  },
  {
    id: "test-oly-nso-9-2025",
    chapter_id: null,
    olympiad_id: "oly-nso",
    class_id: "class-9",
    year: 2025,
    title: "SOF NSO Class 9 — 2025 PYQ Paper",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 20,
    duration_minutes: 30,
  },
  {
    id: "test-oly-nso-9-2024",
    chapter_id: null,
    olympiad_id: "oly-nso",
    class_id: "class-9",
    year: 2024,
    title: "SOF NSO Class 9 — 2024 PYQ Paper",
    mock_number: 2,
    is_paid: true,
    price: 69,
    total_marks: 20,
    duration_minutes: 30,
  },
  {
    id: "test-oly-ieo-8-2025",
    chapter_id: null,
    olympiad_id: "oly-ieo",
    class_id: "class-8",
    year: 2025,
    title: "SOF IEO Class 8 — 2025 PYQ Paper",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 20,
    duration_minutes: 25,
  },
  {
    id: "test-oly-sz-8-2024",
    chapter_id: null,
    olympiad_id: "oly-sz",
    class_id: "class-8",
    year: 2024,
    title: "SilverZone iOM Class 8 — 2024 PYQ Paper",
    mock_number: 1,
    is_paid: true,
    price: 99,
    total_marks: 25,
    duration_minutes: 35,
  },
  {
    id: "test-oly-ioqm-10-2025",
    chapter_id: null,
    olympiad_id: "oly-ioqm",
    class_id: "class-10",
    year: 2025,
    title: "IOQM Qualifier — 2025 Practice PYQ",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 25,
    duration_minutes: 45,
  },
  {
    id: "test-oly-ioqm-9-2023",
    chapter_id: null,
    olympiad_id: "oly-ioqm",
    class_id: "class-9",
    year: 2023,
    title: "IOQM Qualifier — 2023 Selected PYQ Set",
    mock_number: 2,
    is_paid: true,
    price: 149,
    total_marks: 30,
    duration_minutes: 45,
  },
  ...INTERNATIONAL_OLYMPIAD_TESTS,
];

export const SEED_QUESTIONS: Question[] = [
  // Class 10 Maths Ch 1 Mock 1 (Mix of MCQ, Short, Long)
  {
    id: "q-10m1-1",
    test_id: "test-10m1-mock1",
    type: "mcq",
    question_text: "Express 140 as a product of its prime factors:",
    options_json: ["2 × 5 × 7", "2² × 5 × 7", "2² × 5² × 7", "2 × 3 × 5 × 7"],
    correct_answer: "2² × 5 × 7",
    marks: 2,
  },
  {
    id: "q-10m1-2",
    test_id: "test-10m1-mock1",
    type: "mcq",
    question_text: "Given that HCF(306, 657) = 9, what is LCM(306, 657)?",
    options_json: ["22338", "23238", "21338", "22383"],
    correct_answer: "22338",
    marks: 2,
  },
  {
    id: "q-10m1-3",
    test_id: "test-10m1-mock1",
    type: "mcq",
    question_text: "Which of the following numbers can end with the digit 0 for some natural number n?",
    options_json: ["4ⁿ", "6ⁿ", "10ⁿ", "9ⁿ"],
    correct_answer: "10ⁿ",
    marks: 2,
  },
  {
    id: "q-10m1-4",
    test_id: "test-10m1-mock1",
    type: "short",
    question_text: "Explain why 7 × 11 × 13 + 13 is a composite number.",
    options_json: null,
    correct_answer:
      "Take 13 common: 13 × (7 × 11 + 1) = 13 × 78 = 2 × 3 × 13². Since it is expressed as a product of more than two prime factors (other than 1 and itself), it is a composite number.",
    marks: 5,
  },
  {
    id: "q-10m1-5",
    test_id: "test-10m1-mock1",
    type: "long",
    question_text:
      "Prove using the method of contradiction that √5 is an irrational number. State the key theorem used.",
    options_json: null,
    correct_answer:
      "Assume √5 is rational, so √5 = a/b where a, b are coprime integers and b ≠ 0. Squaring both sides gives 5b² = a², so 5 divides a². By the theorem (if prime p divides a², then p divides a), 5 divides a. Let a = 5c. Substituting gives 5b² = 25c² ⇒ b² = 5c², so 5 divides b. Thus both a and b share 5 as a common factor, contradicting that they are coprime. Hence √5 is irrational.",
    marks: 7,
  },

  // Class 10 Maths Ch 1 Mock 2
  {
    id: "q-10m2-1",
    test_id: "test-10m1-mock2",
    type: "mcq",
    question_text:
      "Sonia takes 18 minutes to drive one round of a field, while Ravi takes 12 minutes. Starting together, after how many minutes will they meet again at the starting point?",
    options_json: ["24 min", "30 min", "36 min", "72 min"],
    correct_answer: "36 min",
    marks: 3,
  },
  {
    id: "q-10m2-2",
    test_id: "test-10m1-mock2",
    type: "mcq",
    question_text: "The HCF of the smallest composite number and the smallest prime number is:",
    options_json: ["1", "2", "4", "0"],
    correct_answer: "2",
    marks: 2,
  },
  {
    id: "q-10m2-3",
    test_id: "test-10m1-mock2",
    type: "short",
    question_text:
      "Find the largest positive integer that divides 2053 and 967 leaving remainders 5 and 7 respectively.",
    options_json: null,
    correct_answer:
      "Subtract remainders: 2053 − 5 = 2048 and 967 − 7 = 960. Find HCF(2048, 960): 2048 = 2¹¹, 960 = 2⁶ × 3 × 5. HCF = 2⁶ = 64.",
    marks: 5,
  },
  {
    id: "q-10m2-4",
    test_id: "test-10m1-mock2",
    type: "long",
    question_text:
      "Three alarm clocks ring at intervals of 4, 7, and 14 minutes. If they ring together at 6:00 AM, find when they will next ring together and how many times they ring together in 3 hours.",
    options_json: null,
    correct_answer:
      "LCM(4, 7, 14) = 2² × 7 = 28 minutes. Next ring: 6:28 AM. In 3 hours (180 minutes), 180 ÷ 28 = 6 remainder 12, so they ring together 6 more times after 6:00 AM (7 times counting 6:00 AM).",
    marks: 5,
  },

  // Class 10 Maths Ch 1 Mock 3
  {
    id: "q-10m3-1",
    test_id: "test-10m1-mock3",
    type: "mcq",
    question_text: "If p is a prime number and p divides k², then p also divides:",
    options_json: ["2k²", "k", "k − 1", "k + 1"],
    correct_answer: "k",
    marks: 3,
  },
  {
    id: "q-10m3-2",
    test_id: "test-10m1-mock3",
    type: "short",
    question_text: "Prove that 3 + 2√5 is irrational, given that √5 is irrational.",
    options_json: null,
    correct_answer:
      "Assume 3 + 2√5 = a/b is rational (b ≠ 0). Then √5 = (a − 3b)/(2b). Since a, b are integers, RHS is rational, implying √5 is rational — a contradiction. Hence 3 + 2√5 is irrational.",
    marks: 7,
  },
  {
    id: "q-10m3-3",
    test_id: "test-10m1-mock3",
    type: "long",
    question_text: "Prove that √2 + √3 is an irrational number.",
    options_json: null,
    correct_answer:
      "Assume √2 + √3 = r (rational). Square both sides: 5 + 2√6 = r² ⇒ √6 = (r² − 5)/2, which is rational. This contradicts the fact that √6 is irrational. Hence √2 + √3 is irrational.",
    marks: 10,
  },

  // Class 9 Maths Ch 1 Mock 1 (Orienting Yourself: Coordinates)
  {
    id: "q-9m1-1",
    test_id: "test-9m1-mock1",
    type: "mcq",
    question_text: "In which quadrant does the point (−4, 5) lie?",
    options_json: ["Quadrant I", "Quadrant II", "Quadrant III", "Quadrant IV"],
    correct_answer: "Quadrant II",
    marks: 2,
  },
  {
    id: "q-9m1-2",
    test_id: "test-9m1-mock1",
    type: "mcq",
    question_text: "What is the distance of the point (6, 8) from the origin (0, 0)?",
    options_json: ["14 units", "10 units", "√14 units", "2 units"],
    correct_answer: "10 units",
    marks: 2,
  },
  {
    id: "q-9m1-3",
    test_id: "test-9m1-mock1",
    type: "mcq",
    question_text: "The midpoint of the line segment joining (2, −6) and (8, 4) is:",
    options_json: ["(5, −1)", "(6, 10)", "(5, 5)", "(3, −5)"],
    correct_answer: "(5, −1)",
    marks: 2,
  },
  {
    id: "q-9m1-4",
    test_id: "test-9m1-mock1",
    type: "short",
    question_text: "Find the distance between A(−3, 4) and B(5, −2) using the distance formula.",
    options_json: null,
    correct_answer:
      "AB = √[(5 − (−3))² + (−2 − 4)²] = √[8² + (−6)²] = √(64 + 36) = √100 = 10 units.",
    marks: 5,
  },
  {
    id: "q-9m1-5",
    test_id: "test-9m1-mock1",
    type: "long",
    question_text:
      "State the section formula and find the coordinates of the point that divides the segment joining (−1, 7) and (4, −3) internally in the ratio 2 : 3.",
    options_json: null,
    correct_answer:
      "Section formula: P = ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)). Substituting m=2, n=3: x = (2×4 + 3×(−1))/5 = (8−3)/5 = 1; y = (2×(−3) + 3×7)/5 = (−6+21)/5 = 3. Hence P = (1, 3).",
    marks: 7,
  },

  // Class 9 Science Ch 1 Mock 1
  {
    id: "q-9s1-1",
    test_id: "test-9s1-mock1",
    type: "mcq",
    question_text: "Convert 300 K to the Celsius scale:",
    options_json: ["27 °C", "37 °C", "573 °C", "26 °C"],
    correct_answer: "27 °C",
    marks: 2,
  },
  {
    id: "q-9s1-2",
    test_id: "test-9s1-mock1",
    type: "mcq",
    question_text: "Which process converts a solid directly into a gas without passing through the liquid state?",
    options_json: ["Evaporation", "Sublimation", "Condensation", "Fusion"],
    correct_answer: "Sublimation",
    marks: 2,
  },
  {
    id: "q-9s1-3",
    test_id: "test-9s1-mock1",
    type: "short",
    question_text: "Why does a desert cooler cool better on a hot, dry day?",
    options_json: null,
    correct_answer:
      "On a hot, dry day, temperature is high and humidity is low. Both factors increase the rate of evaporation of water, absorbing more latent heat and providing stronger cooling.",
    marks: 5,
  },
  {
    id: "q-9s1-4",
    test_id: "test-9s1-mock1",
    type: "long",
    question_text:
      "Compare solids, liquids, and gases on the basis of shape, volume, compressibility, rigidity, and intermolecular forces.",
    options_json: null,
    correct_answer:
      "Solids have definite shape/volume, negligible compressibility, high rigidity, and strongest attraction. Liquids have indefinite shape, definite volume, low compressibility, fluidity, and moderate attraction. Gases have indefinite shape/volume, very high compressibility, highest fluidity, and weakest attraction.",
    marks: 6,
  },

  // Class 8 Maths Ch 1 Mock 1 (A Square and A Cube)
  {
    id: "q-8m1-1",
    test_id: "test-8m1-mock1",
    type: "mcq",
    question_text: "Which of the following numbers can NEVER be a perfect square?",
    options_json: ["1296", "2025", "3457", "4096"],
    correct_answer: "3457",
    marks: 2,
  },
  {
    id: "q-8m1-2",
    test_id: "test-8m1-mock1",
    type: "mcq",
    question_text: "What is the sum of the first 9 consecutive odd natural numbers (1 + 3 + 5 + ... + 17)?",
    options_json: ["64", "81", "90", "100"],
    correct_answer: "81",
    marks: 2,
  },
  {
    id: "q-8m1-3",
    test_id: "test-8m1-mock1",
    type: "short",
    question_text: "Write the Hardy–Ramanujan number as the sum of two cubes in two different ways.",
    options_json: null,
    correct_answer: "1729 = 1³ + 12³ = 9³ + 10³ (since 1 + 1728 = 1729 and 729 + 1000 = 1729).",
    marks: 3,
  },
  {
    id: "q-8m1-4",
    test_id: "test-8m1-mock1",
    type: "long",
    question_text:
      "Find the square root of 784 using prime factorisation, and find the smallest natural number by which 256 must be multiplied to become a perfect cube.",
    options_json: null,
    correct_answer:
      "784 = 2⁴ × 7² ⇒ √784 = 2² × 7 = 28. Also 256 = 2⁸ = (2³) × (2³) × 2². Multiplying by 2 completes the last triplet giving 512 = 8³.",
    marks: 5,
  },

  // SOF IMO Class 10 — 2025 PYQ
  {
    id: "q-imo10-2025-1",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text: "If α and β are zeroes of x² − 5x + 6, then the value of α² + β² is:",
    options_json: ["11", "13", "17", "25"],
    correct_answer: "13",
    marks: 4,
  },
  {
    id: "q-imo10-2025-2",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "In a coded language, PENCIL is written as QFOEJM. How is SCHOOL written in that same code?",
    options_json: ["TDIPPM", "TDIPPL", "TDJPPM", "SCIPPM"],
    correct_answer: "TDIPPM",
    marks: 4,
  },
  {
    id: "q-imo10-2025-3",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text: "What is the unit digit of 7²⁰²⁵?",
    options_json: ["1", "3", "7", "9"],
    correct_answer: "7",
    marks: 4,
  },
  {
    id: "q-imo10-2025-4",
    test_id: "test-oly-imo-10-2025",
    type: "short",
    question_text: "Achievers Section: Find the sum of all two-digit positive integers divisible by 7.",
    options_json: null,
    correct_answer:
      "AP: 14, 21, ..., 98. Number of terms n = (98−14)/7 + 1 = 13. Sum = (13/2)(14 + 98) = 13 × 56 = 728.",
    marks: 8,
  },

  // SOF IMO Class 10 — 2024 PYQ
  {
    id: "q-imo10-2024-1",
    test_id: "test-oly-imo-10-2024",
    type: "mcq",
    question_text: "The discriminant of the quadratic equation 2x² − 4x + 3 = 0 is:",
    options_json: ["−8", "8", "40", "−4"],
    correct_answer: "−8",
    marks: 4,
  },
  {
    id: "q-imo10-2024-2",
    test_id: "test-oly-imo-10-2024",
    type: "mcq",
    question_text: "The distance between points (a, b) and (−a, −b) is:",
    options_json: ["√(a² + b²)", "2√(a² + b²)", "0", "2(a + b)"],
    correct_answer: "2√(a² + b²)",
    marks: 4,
  },
  {
    id: "q-imo10-2024-3",
    test_id: "test-oly-imo-10-2024",
    type: "short",
    question_text: "Find the probability of getting a sum of 8 when two fair dice are thrown simultaneously.",
    options_json: null,
    correct_answer:
      "Favourable outcomes: (2,6),(3,5),(4,4),(5,3),(6,2) = 5. Total outcomes = 36. Probability = 5/36.",
    marks: 12,
  },

  // SOF NSO Class 9 — 2025 PYQ
  {
    id: "q-nso9-2025-1",
    test_id: "test-oly-nso-9-2025",
    type: "mcq",
    question_text: "A car accelerates uniformly from 18 km/h to 36 km/h in 5 s. Its acceleration is:",
    options_json: ["1 m/s²", "2 m/s²", "3.6 m/s²", "0.5 m/s²"],
    correct_answer: "1 m/s²",
    marks: 5,
  },
  {
    id: "q-nso9-2025-2",
    test_id: "test-oly-nso-9-2025",
    type: "mcq",
    question_text: "Which organelle is known as the 'powerhouse of the cell'?",
    options_json: ["Golgi apparatus", "Mitochondria", "Lysosome", "Ribosome"],
    correct_answer: "Mitochondria",
    marks: 5,
  },
  {
    id: "q-nso9-2025-3",
    test_id: "test-oly-nso-9-2025",
    type: "short",
    question_text: "Explain why a passenger falls forward when a moving bus suddenly stops.",
    options_json: null,
    correct_answer:
      "Due to inertia of motion (Newton's First Law). The lower body stops with the bus while the upper body tends to stay in motion, causing a forward jerk.",
    marks: 10,
  },

  // SOF IEO Class 8 — 2025 PYQ
  {
    id: "q-ieo8-2025-1",
    test_id: "test-oly-ieo-8-2025",
    type: "mcq",
    question_text: "Choose the correct synonym for 'METICULOUS':",
    options_json: ["Careless", "Thorough", "Hasty", "Vague"],
    correct_answer: "Thorough",
    marks: 5,
  },
  {
    id: "q-ieo8-2025-2",
    test_id: "test-oly-ieo-8-2025",
    type: "mcq",
    question_text: "Neither the teacher nor the students ___ present yesterday.",
    options_json: ["was", "were", "is", "has been"],
    correct_answer: "were",
    marks: 5,
  },
  {
    id: "q-ieo8-2025-3",
    test_id: "test-oly-ieo-8-2025",
    type: "short",
    question_text: "Rewrite in passive voice: 'Aarav solved the toughest Olympiad puzzle.'",
    options_json: null,
    correct_answer: "The toughest Olympiad puzzle was solved by Aarav.",
    marks: 10,
  },

  // IOQM Class 10 — 2025 PYQ
  {
    id: "q-ioqm10-2025-1",
    test_id: "test-oly-ioqm-10-2025",
    type: "mcq",
    question_text: "How many positive divisors does the number 360 have?",
    options_json: ["18", "20", "24", "30"],
    correct_answer: "24",
    marks: 5,
  },
  {
    id: "q-ioqm10-2025-2",
    test_id: "test-oly-ioqm-10-2025",
    type: "short",
    question_text: "Find the remainder when 2¹⁰⁰ is divided by 7.",
    options_json: null,
    correct_answer:
      "Note 2³ = 8 ≡ 1 (mod 7). Since 100 = 3×33 + 1, 2¹⁰⁰ = (2³)³³ × 2¹ ≡ 1³³ × 2 = 2 (mod 7). Remainder is 2.",
    marks: 10,
  },
  {
    id: "q-ioqm10-2025-3",
    test_id: "test-oly-ioqm-10-2025",
    type: "long",
    question_text:
      "Show that for any integer n, n³ − n is always divisible by 6.",
    options_json: null,
    correct_answer:
      "Factor: n³ − n = (n − 1)n(n + 1). This is the product of 3 consecutive integers. Among any 3 consecutive integers, at least one is even (divisible by 2) and exactly one is divisible by 3. Since gcd(2, 3) = 1, the product is divisible by 2 × 3 = 6.",
    marks: 10,
  },
  ...INTERNATIONAL_OLYMPIAD_QUESTIONS,
];

export const SEED_PROFILES: Profile[] = [
  {
    id: "demo-student-1",
    email: "aarav.sharma@gmail.com",
    full_name: "Aarav Sharma",
    student_class: "Class 10",
    school_name: "Delhi Public School, New Delhi",
    role: "student",
    created_at: "2025-10-02T09:00:00Z",
  },
  {
    id: "demo-student-2",
    email: "ananya.verma@gmail.com",
    full_name: "Ananya Verma",
    student_class: "Class 9",
    school_name: "Kendriya Vidyalaya, Bengaluru",
    role: "student",
    created_at: "2025-10-14T11:30:00Z",
  },
  {
    id: "demo-student-3",
    email: "kabir.mehta@gmail.com",
    full_name: "Kabir Mehta",
    student_class: "Class 8",
    school_name: "St. Xavier's High School, Mumbai",
    role: "student",
    created_at: "2025-11-01T16:15:00Z",
  },
  {
    id: "demo-admin-1",
    email: "admin@pencil91.in",
    full_name: "Priya Nair (Admin)",
    student_class: null,
    school_name: "Pencil91 Academic Team",
    role: "admin",
    created_at: "2025-09-01T08:00:00Z",
  },
];

export const SEED_ATTEMPTS: TestAttempt[] = [
  {
    id: "att-seed-1",
    user_id: "demo-student-1",
    test_id: "test-10m1-mock1",
    answers_json: {
      "q-10m1-1": "2² × 5 × 7",
      "q-10m1-2": "22338",
      "q-10m1-3": "10ⁿ",
      "q-10m1-4": "Because 13 can be factored out leaving 13 × 78, so it has more than two factors.",
    },
    score: 14,
    created_at: "2025-12-10T17:45:00Z",
  },
  {
    id: "att-seed-2",
    user_id: "demo-student-1",
    test_id: "test-oly-imo-10-2025",
    answers_json: {
      "q-imo10-2025-1": "13",
      "q-imo10-2025-2": "TDIPPM",
      "q-imo10-2025-3": "9",
    },
    score: 12,
    created_at: "2025-12-18T19:10:00Z",
  },
];

export const SEED_PURCHASES: UserPurchase[] = [
  {
    id: "pur-seed-1",
    user_id: "demo-student-1",
    test_id: "test-10m1-mock4",
    payment_status: "completed",
    payment_ref: "rzp_demo_P91_001",
    unlocked_at: "2025-12-08T14:20:00Z",
  },
  {
    id: "pur-seed-2",
    user_id: "demo-student-2",
    test_id: "test-oly-nso-9-2024",
    payment_status: "completed",
    payment_ref: "rzp_demo_P91_002",
    unlocked_at: "2025-12-11T10:05:00Z",
  },
];

// ============================================================================
// ENSURE EVERY CHAPTER (Classes 8, 9 & 10) HAS NOTES, VIDEOS & 5 MOCK TESTS
// ============================================================================
const existingNoteChapters = new Set(SEED_NOTES.map((n) => n.chapter_id));
const existingVideoChapters = new Set(SEED_VIDEOS.map((v) => v.chapter_id));
const existingTestIdsByChapter = new Map<string, number>();
for (const t of SEED_TESTS) {
  if (t.chapter_id) {
    existingTestIdsByChapter.set(
      t.chapter_id,
      (existingTestIdsByChapter.get(t.chapter_id) ?? 0) + 1
    );
  }
}

for (const ch of SEED_CHAPTERS) {
  const subject = SEED_SUBJECTS.find((s) => s.id === ch.subject_id);
  const classId = subject?.class_id ?? "class-10";
  const classLabel = classId.replace("class-", "Class ");
  const subjectName = subject?.name ?? "NCERT";

  if (!existingNoteChapters.has(ch.id)) {
    SEED_NOTES.push({
      id: `note-${ch.id}`,
      chapter_id: ch.id,
      title: `${ch.title} — New NCERT Revision Notes`,
      pdf_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      created_at: "2025-11-20T09:00:00Z",
      content_markdown: `# ${ch.title} (${classLabel} ${subjectName})

## Chapter Overview
${ch.description}

## Key Learning Checklist
1. Read every **NCERT definition** and highlighted formula carefully.
2. Solve the in-text examples before attempting the **5 Mock Tests** in this chapter.
3. Review **previous-year competency questions** using the integrated AI Tutor.

## Quick Revision Strategy
| Step | Focus Area | Time |
| :--- | :--- | :---: |
| 1 | Core concepts & definitions | 15 mins |
| 2 | Solved NCERT examples | 20 mins |
| 3 | Timed Mock Test + AI review | 25 mins |

> **Exam Tip:** Underline key terms and show every step clearly in short and long answers to secure full CBSE step-marking.
`,
    });
  }

  if (!existingVideoChapters.has(ch.id)) {
    SEED_VIDEOS.push({
      id: `vid-${ch.id}`,
      chapter_id: ch.id,
      title: `${ch.title} — Complete Concept Lecture (${classLabel})`,
      source_type: "link",
      video_url: "https://www.youtube.com/watch?v=9G6bY8S3C7M",
      duration: "16:00",
      created_at: "2025-11-20T10:00:00Z",
    });
  }

  const count = existingTestIdsByChapter.get(ch.id) ?? 0;
  const mockTitles = [
    "Core Concepts & Definitions",
    "NCERT Exercise Practice",
    "Application & Reasoning Set",
    "Competency & Case-Study Mock",
    "Full Chapter Grand Mock (HOTS)",
  ];
  for (let m = count + 1; m <= 5; m++) {
    const isPaid = m >= 4;
    const testId = `test-${ch.id}-mock${m}`;
    SEED_TESTS.push({
      id: testId,
      chapter_id: ch.id,
      olympiad_id: null,
      class_id: classId,
      year: null,
      title: `Mock Test ${m}: ${mockTitles[m - 1] ?? "Revision Drill"}`,
      mock_number: m,
      is_paid: isPaid,
      price: m === 4 ? 79 : m === 5 ? 99 : 0,
      total_marks: 15 + m * 3,
      duration_minutes: 15 + m * 5,
    });
  }
}

// ============================================================================
// REPLACE FLAGSHIP OLYMPIAD PAPERS WITH FULL 25-QUESTION PAPERS (275 Qs TOTAL)
// ============================================================================
const FULL_OLYMPIAD_PAPERS = [
  SOF_IMO_10_2025_QUESTIONS,
  IMO_GLOBAL_2025_QUESTIONS,
  SASMO_8_2025_QUESTIONS,
  SOF_NSO_9_2025_QUESTIONS,
  SOF_IEO_8_2025_QUESTIONS,
  SILVERZONE_8_2024_QUESTIONS,
  IOQM_10_2025_QUESTIONS,
  AMC_10_2025_QUESTIONS,
  KANGAROO_8_2025_QUESTIONS,
  IJSO_9_2025_QUESTIONS,
  IPHO_ICHO_10_2025_QUESTIONS,
];

const replacedTestIds = new Set(FULL_OLYMPIAD_PAPERS.map((list) => list[0].test_id));
const filteredQuestions = SEED_QUESTIONS.filter((q) => !replacedTestIds.has(q.test_id));
SEED_QUESTIONS.length = 0;
SEED_QUESTIONS.push(...filteredQuestions, ...FULL_OLYMPIAD_PAPERS.flat());

// Sync exact total_marks and 60-minute timer for all full 25-question papers
for (const paper of FULL_OLYMPIAD_PAPERS) {
  const testId = paper[0].test_id;
  const totalMarks = paper.reduce((sum, q) => sum + q.marks, 0);
  const testObj = SEED_TESTS.find((t) => t.id === testId);
  if (testObj) {
    testObj.total_marks = totalMarks;
    testObj.duration_minutes = 60;
  }
}

// Attach verified minimum-step solutions to ALL Olympiad AND Chapter Mock questions
const ALL_SOLUTIONS: Record<string, string> = {
  ...CHAPTER_MOCK_SOLUTIONS,
  ...OLYMPIAD_SOLUTIONS,
};
for (const q of SEED_QUESTIONS) {
  if (!q.solution && ALL_SOLUTIONS[q.id]) {
    q.solution = ALL_SOLUTIONS[q.id];
  }
}
