import type { Question } from "@/types/database";

// ============================================================================
// 1. SOF IMO (Class 10) — 25 Authentic Exam-Pattern Questions
// Sections: Logical Reasoning (Q1–5), Mathematical Reasoning (Q6–15),
//           Everyday Mathematics (Q16–20), Achievers Section (Q21–25)
// ============================================================================
export const SOF_IMO_10_2025_QUESTIONS: Question[] = [
  {
    id: "q-sofimo-1",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Logical Reasoning] In a certain code, PENCIL is written as QFOEJM. How is SCHOOL written in that code?",
    options_json: ["TDIPPM", "TDIPPL", "TDJPPM", "SCIPPM"],
    correct_answer: "TDIPPM",
    marks: 1,
  },
  {
    id: "q-sofimo-2",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Logical Reasoning] Find the missing term in the series: 3, 8, 18, 38, 78, ?",
    options_json: ["148", "156", "158", "160"],
    correct_answer: "158",
    marks: 1,
  },
  {
    id: "q-sofimo-3",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Logical Reasoning] Pointing to a photograph, Riya said, 'He is the only son of my grandfather's only son.' How is the boy related to Riya?",
    options_json: ["Father", "Brother", "Cousin", "Uncle"],
    correct_answer: "Brother",
    marks: 1,
  },
  {
    id: "q-sofimo-4",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Logical Reasoning] A man walks 5 km North, turns right and walks 12 km. What is his shortest distance from the starting point?",
    options_json: ["7 km", "13 km", "15 km", "17 km"],
    correct_answer: "13 km",
    marks: 1,
  },
  {
    id: "q-sofimo-5",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Logical Reasoning] If '+' means '×', '×' means '−', '−' means '÷', and '÷' means '+', then 18 − 6 + 4 ÷ 2 × 5 = ?",
    options_json: ["7", "9", "11", "14"],
    correct_answer: "9",
    marks: 1,
  },
  {
    id: "q-sofimo-6",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "If α and β are zeroes of x² − 5x + 6, then the value of α² + β² is:",
    options_json: ["11", "13", "17", "25"],
    correct_answer: "13",
    marks: 1,
  },
  {
    id: "q-sofimo-7",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text: "What is the unit digit of 7²⁰²⁵?",
    options_json: ["1", "3", "7", "9"],
    correct_answer: "7",
    marks: 1,
  },
  {
    id: "q-sofimo-8",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "If HCF(a, 18) = 2 and LCM(a, 18) = 36, then the value of a is:",
    options_json: ["2", "4", "6", "12"],
    correct_answer: "4",
    marks: 1,
  },
  {
    id: "q-sofimo-9",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "For what value of k will the pair 3x + y = 1 and (2k − 1)x + (k − 1)y = 2k + 1 have NO solution?",
    options_json: ["k = 1", "k = 2", "k = −2", "k = 3"],
    correct_answer: "k = 2",
    marks: 1,
  },
  {
    id: "q-sofimo-10",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "Which term of the AP 21, 18, 15, ... is −81?",
    options_json: ["33rd", "34th", "35th", "36th"],
    correct_answer: "35th",
    marks: 1,
  },
  {
    id: "q-sofimo-11",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "If sin A = 3/5 (A is acute), then the value of tan A + sec A is:",
    options_json: ["3/2", "2", "5/2", "3"],
    correct_answer: "2",
    marks: 1,
  },
  {
    id: "q-sofimo-12",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "The distance between the points (a cos θ, 0) and (0, a sin θ) is:",
    options_json: ["a", "a(cos θ + sin θ)", "a²", "2a"],
    correct_answer: "a",
    marks: 1,
  },
  {
    id: "q-sofimo-13",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "If △ABC ~ △DEF such that AB = 4 cm, DE = 6 cm, and perimeter of △ABC = 18 cm, then perimeter of △DEF is:",
    options_json: ["24 cm", "27 cm", "30 cm", "36 cm"],
    correct_answer: "27 cm",
    marks: 1,
  },
  {
    id: "q-sofimo-14",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "Two tangents PA and PB are drawn from external point P to a circle with centre O such that ∠APB = 70°. Then ∠AOB equals:",
    options_json: ["35°", "55°", "110°", "140°"],
    correct_answer: "110°",
    marks: 1,
  },
  {
    id: "q-sofimo-15",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "If the mean of a frequency distribution is 24 and its mode is 18, then using the empirical formula its median is:",
    options_json: ["20", "21", "22", "23"],
    correct_answer: "22",
    marks: 1,
  },
  {
    id: "q-sofimo-16",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Everyday Math] A motorboat travels 30 km downstream in 2 hours and returns upstream in 3 hours. Find the speed of the boat in still water.",
    options_json: ["10 km/h", "12 km/h", "12.5 km/h", "15 km/h"],
    correct_answer: "12.5 km/h",
    marks: 1,
  },
  {
    id: "q-sofimo-17",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Everyday Math] The minute hand of a clock is 14 cm long. The area swept by it in 15 minutes is (π = 22/7):",
    options_json: ["77 cm²", "154 cm²", "220 cm²", "308 cm²"],
    correct_answer: "154 cm²",
    marks: 1,
  },
  {
    id: "q-sofimo-18",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Everyday Math] A metallic sphere of radius 6 cm is melted and recast into small spheres of radius 2 cm. How many small spheres are formed?",
    options_json: ["9", "18", "27", "36"],
    correct_answer: "27",
    marks: 1,
  },
  {
    id: "q-sofimo-19",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Everyday Math] A shadow of a vertical pole is √3 times its height. What is the angle of elevation of the Sun?",
    options_json: ["30°", "45°", "60°", "75°"],
    correct_answer: "30°",
    marks: 1,
  },
  {
    id: "q-sofimo-20",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Everyday Math] Two fair dice are rolled simultaneously. What is the probability of getting a sum greater than 9?",
    options_json: ["1/9", "1/6", "5/36", "1/4"],
    correct_answer: "1/6",
    marks: 1,
  },
  {
    id: "q-sofimo-21",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Achievers] If the roots of the quadratic equation (b − c)x² + (c − a)x + (a − b) = 0 are equal, then:",
    options_json: ["2b = a + c", "2a = b + c", "2c = a + b", "a + b + c = 0"],
    correct_answer: "2b = a + c",
    marks: 3,
  },
  {
    id: "q-sofimo-22",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Achievers] If sin θ + cos θ = √2 cos θ, then tan θ equals:",
    options_json: ["√2 − 1", "√2 + 1", "1/√2", "√2"],
    correct_answer: "√2 − 1",
    marks: 3,
  },
  {
    id: "q-sofimo-23",
    test_id: "test-oly-imo-10-2025",
    type: "mcq",
    question_text:
      "[Achievers] What is the probability that a randomly selected leap year has exactly 53 Sundays?",
    options_json: ["1/7", "2/7", "3/7", "5/7"],
    correct_answer: "2/7",
    marks: 3,
  },
  {
    id: "q-sofimo-24",
    test_id: "test-oly-imo-10-2025",
    type: "short",
    question_text:
      "[Achievers] Find the sum of all two-digit positive integers divisible by 7.",
    options_json: null,
    correct_answer:
      "AP: 14, 21, ..., 98. n = (98 − 14)/7 + 1 = 13. Sum = (13/2)(14 + 98) = 13 × 56 = 728.",
    marks: 3,
  },
  {
    id: "q-sofimo-25",
    test_id: "test-oly-imo-10-2025",
    type: "long",
    question_text:
      "[Achievers] A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the area of the corresponding minor segment (use π = 3.14).",
    options_json: null,
    correct_answer:
      "Area of minor sector = (90/360) × 3.14 × 10² = 78.5 cm². Area of right △OAB = ½ × 10 × 10 = 50 cm². Area of minor segment = 78.5 − 50 = 28.5 cm².",
    marks: 3,
  },
];

// ============================================================================
// 2. IMO GLOBAL (Junior Foundation) — 25 Authentic Olympiad Questions
// ============================================================================
export const IMO_GLOBAL_2025_QUESTIONS: Question[] = [
  {
    id: "q-imog-1",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text: "What is the remainder when 3²⁰²⁵ is divided by 5?",
    options_json: ["1", "2", "3", "4"],
    correct_answer: "3",
    marks: 2,
  },
  {
    id: "q-imog-2",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text: "How many positive divisors does 720 have?",
    options_json: ["24", "28", "30", "36"],
    correct_answer: "30",
    marks: 2,
  },
  {
    id: "q-imog-3",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "If x + 1/x = 3, what is the value of x³ + 1/x³?",
    options_json: ["18", "21", "24", "27"],
    correct_answer: "18",
    marks: 2,
  },
  {
    id: "q-imog-4",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "The smallest positive integer n such that 2ⁿ > n³ (for n > 1) is:",
    options_json: ["8", "9", "10", "12"],
    correct_answer: "10",
    marks: 2,
  },
  {
    id: "q-imog-5",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "Find the last two digits of 2¹⁰ + 3¹⁰:",
    options_json: ["73", "83", "93", "63"],
    correct_answer: "73",
    marks: 2,
  },
  {
    id: "q-imog-6",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "If a, b, c are positive reals such that a + b + c = 12, the maximum possible value of abc is:",
    options_json: ["36", "48", "64", "72"],
    correct_answer: "64",
    marks: 2,
  },
  {
    id: "q-imog-7",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "How many diagonals does a regular 12-gon (dodecagon) have?",
    options_json: ["44", "54", "60", "66"],
    correct_answer: "54",
    marks: 2,
  },
  {
    id: "q-imog-8",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "In a triangle with sides 5, 12, 13, what is the radius of its circumcircle?",
    options_json: ["5", "6", "6.5", "7.5"],
    correct_answer: "6.5",
    marks: 2,
  },
  {
    id: "q-imog-9",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "How many trailing zeros are there at the end of 50! (50 factorial)?",
    options_json: ["10", "11", "12", "13"],
    correct_answer: "12",
    marks: 2,
  },
  {
    id: "q-imog-10",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "If a + b + c = 0 and a² + b² + c² = 20, then ab + bc + ca equals:",
    options_json: ["−10", "10", "−20", "0"],
    correct_answer: "−10",
    marks: 2,
  },
  {
    id: "q-imog-11",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "Find the sum of all positive integers k such that (k + 12) / k is an integer.",
    options_json: ["24", "27", "28", "30"],
    correct_answer: "28",
    marks: 2,
  },
  {
    id: "q-imog-12",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "In how many ways can 4 distinct books be arranged on a shelf if 2 particular books must stay together?",
    options_json: ["6", "12", "18", "24"],
    correct_answer: "12",
    marks: 2,
  },
  {
    id: "q-imog-13",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "What is the sum of the interior angles of a convex octagon?",
    options_json: ["720°", "900°", "1080°", "1260°"],
    correct_answer: "1080°",
    marks: 2,
  },
  {
    id: "q-imog-14",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "Which of the following numbers is a perfect square?",
    options_json: ["1! + 2! + 3!", "1! + 2! + 3! + 4!", "1! + 2! + 3! + 4! + 5!", "2! + 3! + 4!"],
    correct_answer: "1! + 2! + 3!",
    marks: 2,
  },
  {
    id: "q-imog-15",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "The minimum value of x + 9/x for all positive real numbers x is:",
    options_json: ["3", "4.5", "6", "9"],
    correct_answer: "6",
    marks: 2,
  },
  {
    id: "q-imog-16",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "How many 3-digit numbers have strictly increasing digits (e.g., 123, 259)?",
    options_json: ["72", "84", "96", "120"],
    correct_answer: "84",
    marks: 2,
  },
  {
    id: "q-imog-17",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "If p and q are prime numbers such that p + q = 25, what is pq?",
    options_json: ["23", "46", "69", "Cannot be determined"],
    correct_answer: "46",
    marks: 2,
  },
  {
    id: "q-imog-18",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "Two chords AB and CD of a circle intersect inside at P. If AP = 4, PB = 9, and CP = 6, then PD equals:",
    options_json: ["5", "6", "7", "8"],
    correct_answer: "6",
    marks: 2,
  },
  {
    id: "q-imog-19",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "What is the remainder when x¹⁰⁰ + 1 is divided by x − 1?",
    options_json: ["0", "1", "2", "100"],
    correct_answer: "2",
    marks: 2,
  },
  {
    id: "q-imog-20",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text:
      "How many subsets (including the empty set) does a set with 6 elements have?",
    options_json: ["32", "36", "64", "128"],
    correct_answer: "64",
    marks: 2,
  },
  {
    id: "q-imog-21",
    test_id: "test-int-imog-10-2025",
    type: "short",
    question_text:
      "Find all positive integers n such that n² + 2n − 3 is a prime number.",
    options_json: null,
    correct_answer:
      "n² + 2n − 3 = (n + 3)(n − 1). Since n ≥ 1, n + 3 ≥ 4, so n − 1 must equal 1 ⇒ n = 2, giving 5 (prime). Only solution: n = 2.",
    marks: 4,
  },
  {
    id: "q-imog-22",
    test_id: "test-int-imog-10-2025",
    type: "short",
    question_text:
      "Find the greatest common divisor (HCF) of 2025 and 2034 using Euclid's algorithm.",
    options_json: null,
    correct_answer:
      "gcd(2034, 2025) = gcd(2025, 9). Since 2025 = 9 × 225 (digit sum 2+0+2+5 = 9), gcd = 9.",
    marks: 4,
  },
  {
    id: "q-imog-23",
    test_id: "test-int-imog-10-2025",
    type: "short",
    question_text:
      "Compute the telescoping sum: 1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(99×100).",
    options_json: null,
    correct_answer:
      "Using 1/[k(k+1)] = 1/k − 1/(k+1), all middle terms cancel: 1 − 1/100 = 99/100.",
    marks: 4,
  },
  {
    id: "q-imog-24",
    test_id: "test-int-imog-10-2025",
    type: "long",
    question_text:
      "Prove that among any 5 points chosen inside or on a square of side length 2, at least two points lie at distance at most √2 apart.",
    options_json: null,
    correct_answer:
      "Partition the 2×2 square into 4 congruent 1×1 unit squares. By the Pigeonhole Principle, at least one 1×1 square contains 2 points. The maximum distance between any two points in a 1×1 square is its diagonal √(1² + 1²) = √2.",
    marks: 4,
  },
  {
    id: "q-imog-25",
    test_id: "test-int-imog-10-2025",
    type: "long",
    question_text:
      "Prove that there are infinitely many prime numbers (Euclid's classic proof).",
    options_json: null,
    correct_answer:
      "Assume finitely many primes p₁, p₂, ..., pₙ exist. Consider N = p₁p₂...pₙ + 1. Dividing N by any pᵢ leaves remainder 1, so none of p₁...pₙ divides N. Thus N is either prime itself or has a prime factor not in our list — contradiction. Hence infinitely many primes exist.",
    marks: 4,
  },
];

// ============================================================================
// 3. SASMO (Grade 8) — 25 Authentic SASMO-Format Questions
// Section A: 15 MCQs | Section B: 10 Open-Ended / Short Answer
// ============================================================================
export const SASMO_8_2025_QUESTIONS: Question[] = [
  {
    id: "q-sasmo-1",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] In a room of 10 students, everyone shakes hands with everyone else exactly once. How many handshakes happen?",
    options_json: ["40", "45", "50", "90"],
    correct_answer: "45",
    marks: 2,
  },
  {
    id: "q-sasmo-2",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] Find the next term in the pattern: 2, 6, 12, 20, 30, ___",
    options_json: ["36", "40", "42", "44"],
    correct_answer: "42",
    marks: 2,
  },
  {
    id: "q-sasmo-3",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] What is the value of 2025² − 2024²?",
    options_json: ["1", "2024", "4049", "4050"],
    correct_answer: "4049",
    marks: 2,
  },
  {
    id: "q-sasmo-4",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] If today is Tuesday, what day of the week will it be 100 days from today?",
    options_json: ["Wednesday", "Thursday", "Friday", "Saturday"],
    correct_answer: "Thursday",
    marks: 2,
  },
  {
    id: "q-sasmo-5",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] Which fraction is the largest?",
    options_json: ["5/7", "7/9", "9/11", "11/13"],
    correct_answer: "11/13",
    marks: 2,
  },
  {
    id: "q-sasmo-6",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] The sum of three consecutive even numbers is 78. What is the largest of the three?",
    options_json: ["24", "26", "28", "30"],
    correct_answer: "28",
    marks: 2,
  },
  {
    id: "q-sasmo-7",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] A wooden cube is painted red on all 6 faces and cut into 27 identical small cubes. How many small cubes have NO red paint?",
    options_json: ["0", "1", "4", "6"],
    correct_answer: "1",
    marks: 2,
  },
  {
    id: "q-sasmo-8",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] What is the angle between the hour and minute hands of a clock at 3:30?",
    options_json: ["60°", "75°", "80°", "90°"],
    correct_answer: "75°",
    marks: 2,
  },
  {
    id: "q-sasmo-9",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] If 4 workers can build a wall in 12 days, how many days will 6 workers take at the same rate?",
    options_json: ["6 days", "8 days", "9 days", "18 days"],
    correct_answer: "8 days",
    marks: 2,
  },
  {
    id: "q-sasmo-10",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] A number increases by 20% and then decreases by 20%. Compared to the original number, it:",
    options_json: ["Stays the same", "Decreases by 4%", "Increases by 4%", "Decreases by 2%"],
    correct_answer: "Decreases by 4%",
    marks: 2,
  },
  {
    id: "q-sasmo-11",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] Find the units digit of 2³⁰ × 3²⁰:",
    options_json: ["2", "4", "6", "8"],
    correct_answer: "4",
    marks: 2,
  },
  {
    id: "q-sasmo-12",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] If A ★ B = (A + B) × 2 − 1, what is (3 ★ 4) ★ 2?",
    options_json: ["27", "29", "31", "33"],
    correct_answer: "29",
    marks: 2,
  },
  {
    id: "q-sasmo-13",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] A bag has 5 red, 6 blue, and 7 green socks. Without looking, what is the minimum number of socks to draw to guarantee a matching pair?",
    options_json: ["2", "3", "4", "6"],
    correct_answer: "4",
    marks: 2,
  },
  {
    id: "q-sasmo-14",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] If the length of a rectangle increases by 50% and its width stays the same, its area increases by:",
    options_json: ["25%", "50%", "75%", "100%"],
    correct_answer: "50%",
    marks: 2,
  },
  {
    id: "q-sasmo-15",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "[Section A] How many triangles of all sizes are there in a pentagon drawn with two diagonals from a single vertex?",
    options_json: ["3", "4", "5", "6"],
    correct_answer: "3",
    marks: 2,
  },
  {
    id: "q-sasmo-16",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "[Section B] A frog climbs a 12 m well. Each day it climbs 4 m up and slips 2 m down at night. On which day does it finally reach the top?",
    options_json: null,
    correct_answer:
      "Net gain per day-night cycle = 2 m. After 4 full cycles it is at 8 m. On Day 5, it climbs 4 m to reach 12 m and exits without slipping! Answer: Day 5.",
    marks: 4,
  },
  {
    id: "q-sasmo-17",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "[Section B] Compute: 1 − 2 + 3 − 4 + 5 − 6 + ... + 99 − 100.",
    options_json: null,
    correct_answer:
      "Group into 50 pairs: (1−2) + (3−4) + ... + (99−100) = 50 × (−1) = −50.",
    marks: 4,
  },
  {
    id: "q-sasmo-18",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "[Section B] In a farm of chickens and rabbits, there are 20 heads and 56 legs. How many rabbits are there?",
    options_json: null,
    correct_answer:
      "Assumption method: If all 20 were chickens → 40 legs. Extra legs = 56 − 40 = 16. Each rabbit adds 2 extra legs ⇒ 16 ÷ 2 = 8 rabbits (and 12 chickens).",
    marks: 4,
  },
  {
    id: "q-sasmo-19",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "[Section B] Find the smallest 4-digit number divisible by 2, 3, 4, 5, and 6.",
    options_json: null,
    correct_answer:
      "LCM(2, 3, 4, 5, 6) = 60. Smallest 4-digit multiple of 60: 1000 ÷ 60 = 16.67 ⇒ 17 × 60 = 1020.",
    marks: 4,
  },
  {
    id: "q-sasmo-20",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "[Section B] Solve the cryptarithm: AB + A = 92 (where A and B are distinct digits). Find A and B.",
    options_json: null,
    correct_answer:
      "10A + B + A = 11A + B = 92. Largest multiple of 11 ≤ 92 is 88 (A = 8) ⇒ B = 92 − 88 = 4. Check: 84 + 8 = 92 ✓. Answer: A = 8, B = 4.",
    marks: 4,
  },
  {
    id: "q-sasmo-21",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "[Section B] How many 2-digit numbers contain the digit '5' at least once?",
    options_json: null,
    correct_answer:
      "Tens digit 5: 50–59 (10 numbers). Units digit 5 (other tens): 15,25,35,45,65,75,85,95 (8 numbers). Total = 10 + 8 = 18.",
    marks: 4,
  },
  {
    id: "q-sasmo-22",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "[Section B] A rectangle has perimeter 34 cm and diagonal 13 cm. Find its area.",
    options_json: null,
    correct_answer:
      "l + b = 17 and l² + b² = 13² = 169. Using (l + b)² = l² + b² + 2lb: 289 = 169 + 2lb ⇒ 2lb = 120 ⇒ Area lb = 60 cm².",
    marks: 4,
  },
  {
    id: "q-sasmo-23",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "[Section B] What is the sum of all digits of the number 10²⁰ − 1?",
    options_json: null,
    correct_answer:
      "10²⁰ − 1 consists of exactly twenty 9s (999...9). Sum of digits = 20 × 9 = 180.",
    marks: 4,
  },
  {
    id: "q-sasmo-24",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "[Section B] Find the exact value of (1 − 1/2)(1 − 1/3)(1 − 1/4)...(1 − 1/20).",
    options_json: null,
    correct_answer:
      "Rewrite as (1/2) × (2/3) × (3/4) × ... × (19/20). All diagonals cancel cleanly → 1/20.",
    marks: 4,
  },
  {
    id: "q-sasmo-25",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "[Section B] A train 150 m long crosses a pole in 6 seconds. How many seconds does it take to cross a 250 m bridge at the same speed?",
    options_json: null,
    correct_answer:
      "Speed = 150 m / 6 s = 25 m/s. Total distance to cross bridge = 150 + 250 = 400 m. Time = 400 / 25 = 16 seconds.",
    marks: 4,
  },
];
