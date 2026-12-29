export type BoardSubject = "Mathematics" | "Science";
export type BoardSection = "A" | "B" | "C" | "D" | "E";
export type BoardQuestionFormat =
  | "mcq"
  | "assertion-reason"
  | "vsa"
  | "sa"
  | "la"
  | "case-study";

export interface BoardAnswerStep {
  label: string;
  content: string;
  marks: string;
}

export interface BoardPYQ {
  id: string;
  subject: BoardSubject;
  chapter: string;
  year: number;
  setLabel: string;
  section: BoardSection;
  format: BoardQuestionFormat;
  marks: number;
  repeatedCount?: number;
  question: string;
  passage?: string;
  assertion?: string;
  reason?: string;
  options?: string[];
  correctOption?: string;
  givenOrRule: string;
  steps: BoardAnswerStep[];
  finalAnswer: string;
  examinerTip: string;
}

export const CBSE_BLUEPRINT_MATHS = [
  { section: "Section A", type: "MCQs (18) + Assertion–Reason (2)", marksPerQ: 1, count: 20, total: 20 },
  { section: "Section B", type: "Very Short Answer (VSA)", marksPerQ: 2, count: 5, total: 10 },
  { section: "Section C", type: "Short Answer (SA)", marksPerQ: 3, count: 6, total: 18 },
  { section: "Section D", type: "Long Answer (LA)", marksPerQ: 5, count: 4, total: 20 },
  { section: "Section E", type: "Case-Based / Source-Based Units", marksPerQ: 4, count: 3, total: 12 },
];

export const CBSE_BLUEPRINT_SCIENCE = [
  { section: "Section A", type: "MCQs (16) + Assertion–Reason (4)", marksPerQ: 1, count: 20, total: 20 },
  { section: "Section B", type: "Very Short Answer (VSA)", marksPerQ: 2, count: 6, total: 12 },
  { section: "Section C", type: "Short Answer (SA)", marksPerQ: 3, count: 7, total: 21 },
  { section: "Section D", type: "Long Answer (LA)", marksPerQ: 5, count: 3, total: 15 },
  { section: "Section E", type: "Case-Based / Data-Driven Units", marksPerQ: 4, count: 3, total: 12 },
];

export const CLASS_10_BOARD_PYQS: BoardPYQ[] = [
  // ==========================================================================
  // MATHEMATICS — SECTION A (1 Mark MCQs & Assertion–Reason)
  // ==========================================================================
  {
    id: "bpyq-m-1",
    subject: "Mathematics",
    chapter: "Ch 1: Real Numbers",
    year: 2025,
    setLabel: "Set 1",
    section: "A",
    format: "mcq",
    marks: 1,
    repeatedCount: 5,
    question:
      "If two positive integers a and b are written as a = x³y² and b = xy³, where x, y are prime numbers, then HCF(a, b) is:",
    options: ["xy", "xy²", "x³y³", "x²y²"],
    correctOption: "xy²",
    givenOrRule: "HCF = product of the smallest power of each common prime factor.",
    steps: [
      { label: "Compare powers of x", content: "min(3, 1) = 1 ⇒ x¹", marks: "½ mark" },
      { label: "Compare powers of y", content: "min(2, 3) = 2 ⇒ y²", marks: "½ mark" },
    ],
    finalAnswer: "xy² (Option B)",
    examinerTip: "For LCM take the GREATEST power (x³y³); for HCF always take the SMALLEST common power (xy²).",
  },
  {
    id: "bpyq-m-2",
    subject: "Mathematics",
    chapter: "Ch 2: Polynomials",
    year: 2024,
    setLabel: "Set 2",
    section: "A",
    format: "mcq",
    marks: 1,
    repeatedCount: 4,
    question:
      "If one zero of the quadratic polynomial (k − 1)x² + kx + 1 is −3, then the value of k is:",
    options: ["4/3", "−4/3", "2/3", "−2/3"],
    correctOption: "4/3",
    givenOrRule: "If α is a zero of p(x), then p(α) = 0.",
    steps: [
      { label: "Substitute x = −3", content: "(k − 1)(−3)² + k(−3) + 1 = 0 ⇒ 9(k − 1) − 3k + 1 = 0", marks: "½ mark" },
      { label: "Simplify & solve", content: "9k − 9 − 3k + 1 = 0 ⇒ 6k − 8 = 0 ⇒ k = 8/6 = 4/3", marks: "½ mark" },
    ],
    finalAnswer: "k = 4/3 (Option A)",
    examinerTip: "Square negative numbers inside brackets: (−3)² = +9, never −9.",
  },
  {
    id: "bpyq-m-3",
    subject: "Mathematics",
    chapter: "Ch 1: Real Numbers",
    year: 2025,
    setLabel: "Set 1",
    section: "A",
    format: "assertion-reason",
    marks: 1,
    repeatedCount: 3,
    question: "Read the Assertion (A) and Reason (R) carefully and choose the correct option.",
    assertion: "The number 6ⁿ cannot end with the digit 0 for any natural number n.",
    reason: "A number ends with digit 0 only if its prime factorisation contains both 2 and 5.",
    options: [
      "Both A and R are true, and R is the correct explanation of A.",
      "Both A and R are true, but R is NOT the correct explanation of A.",
      "A is true, but R is false.",
      "A is false, but R is true.",
    ],
    correctOption: "Both A and R are true, and R is the correct explanation of A.",
    givenOrRule: "Check both statements independently first, then verify the 'because' link.",
    steps: [
      { label: "Check Reason (R)", content: "True — ending in 0 means divisible by 10 = 2 × 5, so both primes 2 and 5 must appear.", marks: "½ mark" },
      { label: "Check Assertion (A) using R", content: "6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ lacks the prime factor 5. Hence A is true AND directly explained by R.", marks: "½ mark" },
    ],
    finalAnswer: "Option A — Both A and R are true, and R is the correct explanation of A.",
    examinerTip: "Say 'A is true BECAUSE R' aloud — if the sentence makes full mathematical sense, pick Option A.",
  },
  {
    id: "bpyq-m-4",
    subject: "Mathematics",
    chapter: "Ch 4: Quadratic Equations",
    year: 2024,
    setLabel: "Set 1",
    section: "A",
    format: "mcq",
    marks: 1,
    repeatedCount: 4,
    question: "The roots of the quadratic equation x² − 0.04 = 0 are:",
    options: ["±0.2", "±0.02", "0.4", "2"],
    correctOption: "±0.2",
    givenOrRule: "For x² = a (a > 0), x = ±√a (include both positive & negative roots).",
    steps: [
      { label: "Isolate x²", content: "x² = 0.04 = 4 / 100", marks: "½ mark" },
      { label: "Take square root", content: "x = ±√(4/100) = ±2/10 = ±0.2", marks: "½ mark" },
    ],
    finalAnswer: "±0.2 (Option A)",
    examinerTip: "Classic decimal trap: √0.04 = 0.2 (NOT 0.02 — verify: 0.2 × 0.2 = 0.04!).",
  },
  {
    id: "bpyq-m-5",
    subject: "Mathematics",
    chapter: "Ch 9: Introduction to Trigonometry",
    year: 2023,
    setLabel: "Set 3",
    section: "A",
    format: "mcq",
    marks: 1,
    repeatedCount: 6,
    question: "The value of 9 sec²A − 9 tan²A is:",
    options: ["1", "9", "8", "0"],
    correctOption: "9",
    givenOrRule: "Pythagorean identity: 1 + tan²A = sec²A ⇒ sec²A − tan²A = 1.",
    steps: [
      { label: "Factor out 9", content: "9(sec²A − tan²A)", marks: "½ mark" },
      { label: "Apply identity", content: "9 × 1 = 9", marks: "½ mark" },
    ],
    finalAnswer: "9 (Option B)",
    examinerTip: "Always factor out the common coefficient before substituting trig identities.",
  },
  {
    id: "bpyq-m-6",
    subject: "Mathematics",
    chapter: "Ch 14: Probability",
    year: 2024,
    setLabel: "Set 1",
    section: "A",
    format: "assertion-reason",
    marks: 1,
    repeatedCount: 3,
    question: "Read the Assertion (A) and Reason (R) carefully and choose the correct option.",
    assertion: "The probability that a leap year has 53 Sundays is 2/7.",
    reason: "A leap year has 366 days, which equals 52 complete weeks and 2 extra days.",
    options: [
      "Both A and R are true, and R is the correct explanation of A.",
      "Both A and R are true, but R is NOT the correct explanation of A.",
      "A is true, but R is false.",
      "A is false, but R is true.",
    ],
    correctOption: "Both A and R are true, and R is the correct explanation of A.",
    givenOrRule: "366 = 52 × 7 + 2 extra consecutive days out of 7 possible pairs.",
    steps: [
      { label: "List possible pairs", content: "{Sun–Mon, Mon–Tue, Tue–Wed, Wed–Thu, Thu–Fri, Fri–Sat, Sat–Sun} (7 total).", marks: "½ mark" },
      { label: "Count pairs with Sunday", content: "2 favourable pairs (Sat–Sun, Sun–Mon) ⇒ P = 2/7. Reason directly explains Assertion.", marks: "½ mark" },
    ],
    finalAnswer: "Option A — Both A and R are true, and R is the correct explanation of A.",
    examinerTip: "Non-leap year (365 days = 52 wks + 1 day) has P(53 Sundays) = 1/7.",
  },

  // ==========================================================================
  // MATHEMATICS — SECTION B (2 Marks Very Short Answer)
  // ==========================================================================
  {
    id: "bpyq-m-7",
    subject: "Mathematics",
    chapter: "Ch 1: Real Numbers",
    year: 2024,
    setLabel: "Set 1",
    section: "B",
    format: "vsa",
    marks: 2,
    repeatedCount: 5,
    question: "Explain why 7 × 11 × 13 + 13 and 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 are composite numbers.",
    givenOrRule: "A composite number has at least one factor other than 1 and itself.",
    steps: [
      { label: "First expression", content: "7 × 11 × 13 + 13 = 13(7 × 11 + 1) = 13 × 78 = 2 × 3 × 13². Since it has prime factors other than 1 and itself, it is composite.", marks: "1 mark" },
      { label: "Second expression", content: "7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 = 5(7 × 6 × 4 × 3 × 2 × 1 + 1) = 5 × 1009. It is divisible by 5 (and 1009), so it is composite.", marks: "1 mark" },
    ],
    finalAnswer: "Both numbers are composite because each can be written as a product of two integers > 1.",
    examinerTip: "Do NOT waste time multiplying 7×6×5×4×3×2×1 fully unless clean — just factor out the common prime immediately!",
  },
  {
    id: "bpyq-m-8",
    subject: "Mathematics",
    chapter: "Ch 6: Coordinate Geometry",
    year: 2023,
    setLabel: "Set 2",
    section: "B",
    format: "vsa",
    marks: 2,
    repeatedCount: 4,
    question: "Find the ratio in which the y-axis divides the line segment joining A(5, −6) and B(−1, −4). Also find the point of intersection.",
    givenOrRule: "Any point on the y-axis has coordinates (0, y). Assume ratio k : 1.",
    steps: [
      { label: "Apply section formula to x-coordinate", content: "0 = [k(−1) + 1(5)] / (k + 1) ⇒ −k + 5 = 0 ⇒ k = 5. Ratio = 5 : 1.", marks: "1 mark" },
      { label: "Find y-coordinate", content: "y = [5(−4) + 1(−6)] / (5 + 1) = (−20 − 6) / 6 = −26/6 = −13/3.", marks: "1 mark" },
    ],
    finalAnswer: "Ratio = 5 : 1; Point of intersection = (0, −13/3).",
    examinerTip: "Always assume ratio k : 1 instead of m : n — it cuts calculation steps in half!",
  },
  {
    id: "bpyq-m-9",
    subject: "Mathematics",
    chapter: "Ch 8: Circles",
    year: 2025,
    setLabel: "Set 1",
    section: "B",
    format: "vsa",
    marks: 2,
    repeatedCount: 4,
    question: "Two concentric circles are of radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle.",
    givenOrRule: "Theorem 10.1: Tangent is perpendicular to radius at point of contact (∠OPA = 90°). Perpendicular from centre bisects the chord.",
    steps: [
      { label: "Apply Pythagoras in right △OPA", content: "OA = 5 cm (outer radius), OP = 3 cm (inner radius). AP = √(5² − 3²) = √(25 − 9) = √16 = 4 cm.", marks: "1 mark" },
      { label: "Double to get full chord", content: "Since OP ⊥ AB bisects AB, AB = 2 × AP = 2 × 4 = 8 cm.", marks: "1 mark" },
    ],
    finalAnswer: "Length of the chord AB = 8 cm.",
    examinerTip: "Students often stop at AP = 4 cm and forget to multiply by 2 — double-check that you reported the FULL chord length!",
  },

  // ==========================================================================
  // MATHEMATICS — SECTION C (3 Marks Short Answer)
  // ==========================================================================
  {
    id: "bpyq-m-10",
    subject: "Mathematics",
    chapter: "Ch 1: Real Numbers",
    year: 2025,
    setLabel: "Set 1",
    section: "C",
    format: "sa",
    marks: 3,
    repeatedCount: 8,
    question: "Prove that √5 is an irrational number.",
    givenOrRule: "Method of Contradiction + Fundamental Theorem: if prime p divides a², then p divides a.",
    steps: [
      { label: "Assumption", content: "Assume to the contrary that √5 is rational. Then √5 = a/b, where a and b are coprime integers and b ≠ 0.", marks: "½ mark" },
      { label: "Square both sides", content: "5 = a²/b² ⇒ a² = 5b². Thus 5 divides a², so by theorem 5 divides a.", marks: "1 mark" },
      { label: "Substitute a = 5c", content: "For some integer c, (5c)² = 5b² ⇒ 25c² = 5b² ⇒ b² = 5c². Thus 5 divides b², so 5 divides b.", marks: "1 mark" },
      { label: "Contradiction & conclusion", content: "Therefore, a and b have 5 as a common factor, contradicting our assumption that they are coprime. Hence √5 is irrational.", marks: "½ mark" },
    ],
    finalAnswer: "Proved: √5 is an irrational number.",
    examinerTip: "CBSE's #1 most repeated 3-mark proof! You MUST write 'a and b are coprime integers, b ≠ 0' to get full marks.",
  },
  {
    id: "bpyq-m-11",
    subject: "Mathematics",
    chapter: "Ch 9: Introduction to Trigonometry",
    year: 2024,
    setLabel: "Set 2",
    section: "C",
    format: "sa",
    marks: 3,
    repeatedCount: 5,
    question: "Prove that: (sin θ − 2 sin³θ) / (2 cos³θ − cos θ) = tan θ.",
    givenOrRule: "Identities: sin²θ + cos²θ = 1 and sin θ / cos θ = tan θ.",
    steps: [
      { label: "Factor numerator & denominator", content: "LHS = [sin θ(1 − 2 sin²θ)] / [cos θ(2 cos²θ − 1)]", marks: "1 mark" },
      { label: "Replace 1 with sin²θ + cos²θ (or cos²θ = 1 − sin²θ)", content: "Denominator bracket: 2(1 − sin²θ) − 1 = 2 − 2 sin²θ − 1 = 1 − 2 sin²θ.", marks: "1 mark" },
      { label: "Cancel common factor", content: "LHS = [sin θ(1 − 2 sin²θ)] / [cos θ(1 − 2 sin²θ)] = sin θ / cos θ = tan θ = RHS. Hence proved.", marks: "1 mark" },
    ],
    finalAnswer: "LHS = RHS = tan θ (Hence proved).",
    examinerTip: "Spot the identical common factor trick — converting cos²θ → (1 − sin²θ) takes just 3 lines!",
  },
  {
    id: "bpyq-m-12",
    subject: "Mathematics",
    chapter: "Ch 5: Arithmetic Progressions",
    year: 2023,
    setLabel: "Set 1",
    section: "C",
    format: "sa",
    marks: 3,
    repeatedCount: 4,
    question: "If the sum of the first 7 terms of an AP is 49 and that of 17 terms is 289, find the sum of the first n terms.",
    givenOrRule: "Sₙ = (n/2)[2a + (n − 1)d].",
    steps: [
      { label: "Form two linear equations", content: "S₇ = (7/2)(2a + 6d) = 49 ⇒ a + 3d = 7 ... (i)\nS₁₇ = (17/2)(2a + 16d) = 289 ⇒ a + 8d = 17 ... (ii)", marks: "1 mark" },
      { label: "Solve (ii) − (i)", content: "5d = 10 ⇒ d = 2. Putting in (i): a + 6 = 7 ⇒ a = 1.", marks: "1 mark" },
      { label: "Substitute into Sₙ", content: "Sₙ = (n/2)[2(1) + (n − 1)(2)] = (n/2)(2n) = n².", marks: "1 mark" },
    ],
    finalAnswer: "Sum of first n terms, Sₙ = n².",
    examinerTip: "Notice the beauty: S₇ = 7² = 49 and S₁₇ = 17² = 289 — instant mental check that Sₙ = n²!",
  },

  // ==========================================================================
  // MATHEMATICS — SECTION D (5 Marks Long Answer)
  // ==========================================================================
  {
    id: "bpyq-m-13",
    subject: "Mathematics",
    chapter: "Ch 7: Triangles",
    year: 2025,
    setLabel: "Set 1",
    section: "D",
    format: "la",
    marks: 5,
    repeatedCount: 7,
    question:
      "State and prove the Basic Proportionality Theorem (Thales' Theorem): If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.",
    givenOrRule: "Given: △ABC with DE ∥ BC. To prove: AD/DB = AE/EC. Construction: Join BE, CD; draw DM ⊥ AC and EN ⊥ AB.",
    steps: [
      { label: "Statement & Labelled Figure", content: "State theorem clearly, write Given, To Prove, and draw neat △ABC with DE ∥ BC, BE, CD, DM ⊥ AC, EN ⊥ AB.", marks: "1½ marks" },
      { label: "Area ratio on side AB", content: "ar(△ADE) / ar(△BDE) = (½ × AD × EN) / (½ × DB × EN) = AD / DB ... (i)", marks: "1 mark" },
      { label: "Area ratio on side AC", content: "ar(△ADE) / ar(△CDE) = (½ × AE × DM) / (½ × EC × DM) = AE / EC ... (ii)", marks: "1 mark" },
      { label: "Equal areas between parallels", content: "△BDE and △CDE lie on the same base DE and between the same parallels DE ∥ BC ⇒ ar(△BDE) = ar(△CDE) ... (iii)", marks: "1 mark" },
      { label: "Conclusion", content: "From (i), (ii), and (iii): AD / DB = AE / EC. Hence proved.", marks: "½ mark" },
    ],
    finalAnswer: "AD / DB = AE / EC (Basic Proportionality Theorem proved).",
    examinerTip: "Always label the two altitudes EN ⊥ AB and DM ⊥ AC in your diagram — skipping construction loses 1 full mark.",
  },
  {
    id: "bpyq-m-14",
    subject: "Mathematics",
    chapter: "Ch 10: Some Applications of Trigonometry",
    year: 2024,
    setLabel: "Set 1",
    section: "D",
    format: "la",
    marks: 5,
    repeatedCount: 5,
    question:
      "As observed from the top of a 75 m high lighthouse from sea-level, the angles of depression of two ships are 30° and 45°. If one ship is exactly behind the other on the same side of the lighthouse, find the distance between the two ships. (Use √3 = 1.732)",
    givenOrRule: "Height AB = 75 m. Angle of depression equals angle of elevation (alternate interior angles). tan 45° = 1, tan 30° = 1/√3.",
    steps: [
      { label: "Labelled Diagram", content: "Draw vertical lighthouse AB = 75 m, ships at C (45°) and D (30°) on the same line BCD. We need CD = BD − BC.", marks: "1 mark" },
      { label: "In right △ABC (angle 45°)", content: "tan 45° = AB / BC ⇒ 1 = 75 / BC ⇒ BC = 75 m.", marks: "1½ marks" },
      { label: "In right △ABD (angle 30°)", content: "tan 30° = AB / BD ⇒ 1/√3 = 75 / BD ⇒ BD = 75√3 m.", marks: "1½ marks" },
      { label: "Distance between ships", content: "CD = BD − BC = 75√3 − 75 = 75(√3 − 1) = 75(1.732 − 1) = 75 × 0.732 = 54.9 m.", marks: "1 mark" },
    ],
    finalAnswer: "Distance between the two ships = 75(√3 − 1) m ≈ 54.9 m.",
    examinerTip: "Give the exact radical form 75(√3 − 1) m first, then convert to decimal 54.9 m with units!",
  },
  {
    id: "bpyq-m-15",
    subject: "Mathematics",
    chapter: "Ch 13: Statistics",
    year: 2024,
    setLabel: "Set 3",
    section: "D",
    format: "la",
    marks: 5,
    repeatedCount: 5,
    question:
      "The median of the following data is 525. Find the values of x and y, if the total frequency is 100:\nClass intervals: 0–100 (2), 100–200 (5), 200–300 (x), 300–400 (12), 400–500 (17), 500–600 (20), 600–700 (y), 700–800 (9), 800–900 (7), 900–1000 (4).",
    givenOrRule: "Median = l + [(N/2 − cf) / f] × h.",
    steps: [
      { label: "Total frequency equation", content: "2 + 5 + x + 12 + 17 + 20 + y + 9 + 7 + 4 = 100 ⇒ 76 + x + y = 100 ⇒ x + y = 24 ... (i)", marks: "1½ marks" },
      { label: "Identify Median Class", content: "Since Median = 525, it lies in 500–600. So l = 500, h = 100, f = 20, N/2 = 50, preceding cf = 2+5+x+12+17 = 36 + x.", marks: "1 mark" },
      { label: "Solve for x using Median formula", content: "525 = 500 + [(50 − (36 + x)) / 20] × 100 ⇒ 25 = 5(14 − x) ⇒ 5 = 14 − x ⇒ x = 9.", marks: "1½ marks" },
      { label: "Solve for y from (i)", content: "9 + y = 24 ⇒ y = 15.", marks: "1 mark" },
    ],
    finalAnswer: "x = 9 and y = 15.",
    examinerTip: "Always pick the median class from the GIVEN MEDIAN VALUE (525 → 500–600), not from the cumulative frequency table containing x!",
  },

  // ==========================================================================
  // MATHEMATICS — SECTION E (4 Marks Case-Based Integrated Unit)
  // ==========================================================================
  {
    id: "bpyq-m-16",
    subject: "Mathematics",
    chapter: "Ch 5: Arithmetic Progressions",
    year: 2025,
    setLabel: "Set 1",
    section: "E",
    format: "case-study",
    marks: 4,
    repeatedCount: 3,
    passage:
      "A school auditorium arranges chairs in rows such that the 1st row has 16 chairs, the 2nd row has 20 chairs, the 3rd row has 24 chairs, and so on in an Arithmetic Progression.",
    question:
      "(i) Find the number of chairs in the 10th row. [1 mark]\n(ii) Which row has exactly 60 chairs? [1 mark]\n(iii) Find the total number of chairs in the first 15 rows. [2 marks]",
    givenOrRule: "AP with first term a = 16 and common difference d = 20 − 16 = 4.",
    steps: [
      { label: "Part (i): 10th row", content: "a₁₀ = a + 9d = 16 + 9(4) = 16 + 36 = 52 chairs.", marks: "1 mark" },
      { label: "Part (ii): Row with 60 chairs", content: "60 = 16 + (n − 1)(4) ⇒ 44 = 4(n − 1) ⇒ n − 1 = 11 ⇒ n = 12th row.", marks: "1 mark" },
      { label: "Part (iii): Sum of first 15 rows", content: "S₁₅ = (15/2)[2(16) + 14(4)] = (15/2)(32 + 56) = (15/2)(88) = 15 × 44 = 660 chairs.", marks: "2 marks" },
    ],
    finalAnswer: "(i) 52 chairs  |  (ii) 12th row  |  (iii) 660 chairs.",
    examinerTip: "Label sub-parts (i), (ii), (iii) cleanly on separate lines so examiners award full marks per part effortlessly.",
  },

  // ==========================================================================
  // SCIENCE — SECTION A (1 Mark MCQs & Assertion–Reason)
  // ==========================================================================
  {
    id: "bpyq-s-1",
    subject: "Science",
    chapter: "Ch 1: Chemical Reactions and Equations",
    year: 2025,
    setLabel: "Set 1",
    section: "A",
    format: "mcq",
    marks: 1,
    repeatedCount: 5,
    question: "Which of the following is an example of a double displacement (precipitation) reaction?",
    options: [
      "CaO(s) + H₂O(l) → Ca(OH)₂(aq)",
      "Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)",
      "Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq)",
      "2AgCl(s) → 2Ag(s) + Cl₂(g)",
    ],
    correctOption: "Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq)",
    givenOrRule: "Double displacement involves exchange of ions between two aqueous compounds, often forming an insoluble precipitate.",
    steps: [
      { label: "Identify ion exchange", content: "Na⁺ pairs with Cl⁻, and Ba²⁺ pairs with SO₄²⁻ to form white insoluble BaSO₄(s) precipitate.", marks: "½ mark" },
      { label: "Eliminate others", content: "Option A: Combination | B: Single displacement | D: Photolytic decomposition.", marks: "½ mark" },
    ],
    finalAnswer: "Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq) (Option C)",
    examinerTip: "Remember the colour: Barium sulphate (BaSO₄) is a classic WHITE precipitate asked almost every year!",
  },
  {
    id: "bpyq-s-2",
    subject: "Science",
    chapter: "Ch 11: Electricity",
    year: 2024,
    setLabel: "Set 2",
    section: "A",
    format: "mcq",
    marks: 1,
    repeatedCount: 5,
    question: "A piece of wire of resistance R is cut into five equal parts. These parts are then connected in parallel. If the equivalent resistance is R', then the ratio R/R' is:",
    options: ["1/25", "1/5", "5", "25"],
    correctOption: "25",
    givenOrRule: "Each cut part has resistance r = R/5. For n identical resistors in parallel: R' = r / n.",
    steps: [
      { label: "Find R' in parallel", content: "R' = (R/5) / 5 = R / 25.", marks: "½ mark" },
      { label: "Compute ratio R/R'", content: "R / R' = R / (R/25) = 25.", marks: "½ mark" },
    ],
    finalAnswer: "25 (Option D)",
    examinerTip: "Shortcut: cutting into n equal parts and connecting in parallel multiplies conductance by n² (here 5² = 25)!",
  },
  {
    id: "bpyq-s-3",
    subject: "Science",
    chapter: "Ch 5: Life Processes",
    year: 2024,
    setLabel: "Set 1",
    section: "A",
    format: "assertion-reason",
    marks: 1,
    repeatedCount: 3,
    question: "Read the Assertion (A) and Reason (R) carefully and choose the correct option.",
    assertion: "Ventricles have thicker muscular walls than atria in the human heart.",
    reason: "Ventricles have to pump blood into various organs under high pressure.",
    options: [
      "Both A and R are true, and R is the correct explanation of A.",
      "Both A and R are true, but R is NOT the correct explanation of A.",
      "A is true, but R is false.",
      "A is false, but R is true.",
    ],
    correctOption: "Both A and R are true, and R is the correct explanation of A.",
    givenOrRule: "Atria only push blood into adjacent ventricles; ventricles pump blood to lungs & whole body.",
    steps: [
      { label: "Verify A & R", content: "Both statements are factually correct — thicker muscular walls withstand and generate higher pumping pressure.", marks: "1 mark" },
    ],
    finalAnswer: "Option A — Both A and R are true, and R is the correct explanation of A.",
    examinerTip: "Bonus fact: the LEFT ventricle has the thickest wall because it pumps oxygenated blood to the entire body via the aorta.",
  },
  {
    id: "bpyq-s-4",
    subject: "Science",
    chapter: "Ch 2: Acids, Bases and Salts",
    year: 2023,
    setLabel: "Set 1",
    section: "A",
    format: "mcq",
    marks: 1,
    repeatedCount: 4,
    question: "A solution turns red litmus blue; its pH is likely to be:",
    options: ["1", "4", "5", "10"],
    correctOption: "10",
    givenOrRule: "Bases turn red litmus BLUE and have pH > 7.",
    steps: [
      { label: "Compare pH values", content: "1, 4, 5 are acidic (< 7). Only 10 is basic (> 7).", marks: "1 mark" },
    ],
    finalAnswer: "10 (Option D)",
    examinerTip: "Mnemonic: Base → Blue (both start with B!).",
  },

  // ==========================================================================
  // SCIENCE — SECTION B (2 Marks Very Short Answer)
  // ==========================================================================
  {
    id: "bpyq-s-5",
    subject: "Science",
    chapter: "Ch 1: Chemical Reactions and Equations",
    year: 2024,
    setLabel: "Set 1",
    section: "B",
    format: "vsa",
    marks: 2,
    repeatedCount: 4,
    question: "Why is respiration considered an exothermic reaction? Write its balanced chemical equation.",
    givenOrRule: "Exothermic reaction = chemical process that releases heat/energy.",
    steps: [
      { label: "Reason", content: "During respiration, glucose combines with oxygen in our cells and breaks down to release energy (ATP) required for life processes.", marks: "1 mark" },
      { label: "Balanced equation with states", content: "C₆H₁₂O₆(aq) + 6O₂(g) → 6CO₂(g) + 6H₂O(l) + Energy", marks: "1 mark" },
    ],
    finalAnswer: "Respiration releases energy (+ Energy on RHS), hence it is exothermic.",
    examinerTip: "Always write state symbols (aq), (g), (l) and '+ Energy' on the right-hand side for full Chemistry marks!",
  },
  {
    id: "bpyq-s-6",
    subject: "Science",
    chapter: "Ch 10: The Human Eye and the Colourful World",
    year: 2025,
    setLabel: "Set 2",
    section: "B",
    format: "vsa",
    marks: 2,
    repeatedCount: 5,
    question: "Why does the sky appear dark instead of blue to an astronaut in outer space?",
    givenOrRule: "Sky looks blue on Earth due to scattering of sunlight by fine atmospheric particles.",
    steps: [
      { label: "No atmosphere in space", content: "In outer space there is no atmosphere (vacuum) and hence no air molecules or particles.", marks: "1 mark" },
      { label: "No scattering", content: "Because no scattering of sunlight takes place, no scattered light enters the astronaut's eyes, making the sky appear dark/black.", marks: "1 mark" },
    ],
    finalAnswer: "Absence of atmosphere ⇒ no scattering of light ⇒ sky appears dark.",
    examinerTip: "Exact CBSE keywords to underline: 'no atmosphere' and 'no scattering of light'.",
  },

  // ==========================================================================
  // SCIENCE — SECTION C (3 Marks Short Answer)
  // ==========================================================================
  {
    id: "bpyq-s-7",
    subject: "Science",
    chapter: "Ch 9: Light — Reflection and Refraction",
    year: 2025,
    setLabel: "Set 1",
    section: "C",
    format: "sa",
    marks: 3,
    repeatedCount: 6,
    question:
      "An object 4 cm in size is placed 25 cm in front of a concave mirror of focal length 15 cm. Find the distance of the screen to obtain a sharp image, and calculate the height of the image.",
    givenOrRule: "Cartesian Sign Convention (concave mirror): u = −25 cm, f = −15 cm, h = +4 cm. Mirror formula: 1/v + 1/u = 1/f.",
    steps: [
      { label: "Given & Sign Convention", content: "u = −25 cm, f = −15 cm, h = +4 cm.", marks: "½ mark" },
      { label: "Find image distance (v)", content: "1/v = 1/f − 1/u = 1/(−15) − 1/(−25) = −1/15 + 1/25 = (−5 + 3)/75 = −2/75 ⇒ v = −37.5 cm.", marks: "1½ marks" },
      { label: "Find image height (h') & nature", content: "m = h'/h = −v/u ⇒ h' = −[(−37.5)/(−25)] × 4 = −1.5 × 4 = −6 cm. (Real, inverted, enlarged).", marks: "1 mark" },
    ],
    finalAnswer: "Screen distance = 37.5 cm in front of the mirror; Image height = 6 cm (inverted & real).",
    examinerTip: "Object is between F (15 cm) and C (30 cm), so image MUST be beyond C (37.5 cm), real, inverted & enlarged — great sanity check!",
  },
  {
    id: "bpyq-s-8",
    subject: "Science",
    chapter: "Ch 2: Acids, Bases and Salts",
    year: 2024,
    setLabel: "Set 2",
    section: "C",
    format: "sa",
    marks: 3,
    repeatedCount: 5,
    question:
      "Write the chemical name, chemical formula, and balanced preparation equation of Plaster of Paris. State why it must be stored in moisture-proof containers.",
    givenOrRule: "Prepared by heating gypsum carefully at 373 K (100 °C).",
    steps: [
      { label: "Chemical name & formula", content: "Calcium sulphate hemihydrate — CaSO₄·½H₂O.", marks: "1 mark" },
      { label: "Preparation equation", content: "CaSO₄·2H₂O(s) —(373 K)→ CaSO₄·½H₂O(s) + 1½ H₂O(g)", marks: "1 mark" },
      { label: "Moisture-proof storage reason", content: "In presence of moisture, POP reacts with water and sets into hard solid gypsum, losing its setting property: CaSO₄·½H₂O + 1½ H₂O → CaSO₄·2H₂O.", marks: "1 mark" },
    ],
    finalAnswer: "CaSO₄·½H₂O; stored dry to prevent premature hardening back into gypsum.",
    examinerTip: "Always mention the temperature **373 K** on the arrow — above 373 K gypsum loses all water and becomes 'dead burnt plaster'.",
  },

  // ==========================================================================
  // SCIENCE — SECTION D (5 Marks Long Answer)
  // ==========================================================================
  {
    id: "bpyq-s-9",
    subject: "Science",
    chapter: "Ch 11: Electricity",
    year: 2025,
    setLabel: "Set 1",
    section: "D",
    format: "la",
    marks: 5,
    repeatedCount: 5,
    question:
      "Three resistors R₁ = 5 Ω, R₂ = 10 Ω, and R₃ = 30 Ω are connected in parallel to a 12 V battery. Calculate: (a) current through each resistor, (b) total current in the circuit, and (c) total equivalent resistance of the circuit.",
    givenOrRule: "In parallel: voltage V = 12 V is SAME across every branch; Iᵢ = V / Rᵢ; 1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃.",
    steps: [
      { label: "Given", content: "V = 12 V, R₁ = 5 Ω, R₂ = 10 Ω, R₃ = 30 Ω.", marks: "½ mark" },
      { label: "(a) Current through each resistor", content: "I₁ = 12/5 = 2.4 A\nI₂ = 12/10 = 1.2 A\nI₃ = 12/30 = 0.4 A", marks: "2 marks" },
      { label: "(b) Total current", content: "I = I₁ + I₂ + I₃ = 2.4 + 1.2 + 0.4 = 4.0 A.", marks: "1 mark" },
      { label: "(c) Equivalent resistance", content: "1/Rₚ = 1/5 + 1/10 + 1/30 = (6 + 3 + 1)/30 = 10/30 = 1/3 ⇒ Rₚ = 3 Ω. (Check: V/I = 12/4 = 3 Ω ✓)", marks: "1½ marks" },
    ],
    finalAnswer: "(a) 2.4 A, 1.2 A, 0.4 A  |  (b) Total I = 4 A  |  (c) Rₚ = 3 Ω.",
    examinerTip: "Always cross-check using Ohm's Law (Rₚ = V / I = 12 / 4 = 3 Ω) — guaranteed zero arithmetic errors!",
  },
  {
    id: "bpyq-s-10",
    subject: "Science",
    chapter: "Ch 5: Life Processes",
    year: 2024,
    setLabel: "Set 1",
    section: "D",
    format: "la",
    marks: 5,
    repeatedCount: 6,
    question:
      "(a) Define double circulation in human beings. Why is it necessary? (b) Write three key differences between arteries and veins.",
    givenOrRule: "Heart acts as a double pump separating oxygenated (left side) and deoxygenated (right side) blood.",
    steps: [
      { label: "(a) Definition of double circulation", content: "Blood passes through the human heart TWICE during one complete cycle of the body — (1) Pulmonary circulation (heart ↔ lungs) and (2) Systemic circulation (heart ↔ body).", marks: "1½ marks" },
      { label: "(a) Why necessary", content: "Prevents mixing of oxygenated & deoxygenated blood, ensuring high-efficiency oxygen supply to warm-blooded birds/mammals for constant body temperature & high energy needs.", marks: "1 mark" },
      { label: "(b) Arteries vs Veins (3 points)", content: "1. Direction: Arteries carry blood AWAY from heart; Veins carry blood TOWARDS heart.\n2. Walls: Arteries have thick, elastic walls (high pressure); Veins have thinner walls.\n3. Valves: Arteries lack valves; Veins have valves to prevent backflow.", marks: "2½ marks" },
    ],
    finalAnswer: "Double circulation = Pulmonary + Systemic loops; ensures efficient O₂ delivery.",
    examinerTip: "Present differences in a clean 2-column TABLE with basis — CBSE examiners scan tables fastest for full marks!",
  },

  // ==========================================================================
  // SCIENCE — SECTION E (4 Marks Case-Based Integrated Unit)
  // ==========================================================================
  {
    id: "bpyq-s-11",
    subject: "Science",
    chapter: "Ch 9: Light — Reflection and Refraction",
    year: 2025,
    setLabel: "Set 1",
    section: "E",
    format: "case-study",
    marks: 4,
    repeatedCount: 3,
    passage:
      "A student uses a convex lens of focal length 20 cm to project the image of a glowing candle onto a screen kept on the other side of the lens. She records readings as she brings the candle closer to the lens.",
    question:
      "(i) Calculate the optical power of this convex lens (with proper sign & SI unit). [1 mark]\n(ii) At what distance should the candle be placed so the image is real, inverted, and of the SAME size? [1 mark]\n(iii) Where will the image form if the candle is placed 10 cm from the lens? State its nature. [2 marks]",
    givenOrRule: "Convex lens: f = +20 cm = +0.20 m. Power P = 1 / f (in metres).",
    steps: [
      { label: "Part (i): Power of lens", content: "P = 1 / (+0.20 m) = +5 D (dioptres).", marks: "1 mark" },
      { label: "Part (ii): Same-size image position", content: "At 2F₁ = 2 × 20 cm = 40 cm in front of the lens (image forms at 2F₂ = +40 cm).", marks: "1 mark" },
      { label: "Part (iii): Object inside focus (u = −10 cm)", content: "1/v = 1/f + 1/u = 1/20 + 1/(−10) = −1/20 ⇒ v = −20 cm. Nature: Virtual, erect, and magnified (on the same side as the object).", marks: "2 marks" },
    ],
    finalAnswer: "(i) +5 D  |  (ii) 40 cm (2F₁)  |  (iii) v = −20 cm (virtual, erect & magnified).",
    examinerTip: "Power formula MUST use focal length in METRES — forgetting to convert 20 cm → 0.20 m is the #1 CBSE mistake!",
  },
];
