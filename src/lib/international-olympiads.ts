import type { OlympiadCategory, Question, TestRecord } from "@/types/database";

export const INTERNATIONAL_OLYMPIADS: OlympiadCategory[] = [
  {
    id: "oly-amc",
    name: "American Mathematics Competitions (AMC 8 / AMC 10)",
    short_code: "AMC 8/10",
    scope: "international",
    description:
      "Prestigious MAA competition testing creative algebra, number theory, counting, probability & clever problem-solving.",
  },
  {
    id: "oly-imo-global",
    name: "International Mathematical Olympiad (Junior Foundation)",
    short_code: "IMO Global",
    scope: "international",
    description:
      "Global gold-standard proof & problem-solving sets preparing middle and high schoolers for national-to-IMO pathways.",
  },
  {
    id: "oly-sasmo",
    name: "Singapore & Asian Schools Math Olympiad",
    short_code: "SASMO",
    scope: "international",
    description:
      "Top Asia-Pacific math contest emphasizing visual reasoning, non-routine puzzles, and Singapore heuristics.",
  },
  {
    id: "oly-kangaroo",
    name: "International Mathematical Kangaroo",
    short_code: "Kangaroo Math",
    scope: "international",
    description:
      "World's largest school math challenge (6M+ students annually) with engaging logical & spatial Cadet/Junior papers.",
  },
  {
    id: "oly-ijso",
    name: "International Junior Science Olympiad",
    short_code: "IJSO",
    scope: "international",
    description:
      "Integrated Physics, Chemistry & Biology global Olympiad designed for talented students aged 15 and under.",
  },
  {
    id: "oly-ipho-jr",
    name: "International Physics & Chemistry Olympiad (Junior)",
    short_code: "IPhO/IChO Jr",
    scope: "international",
    description:
      "Global foundation sets in mechanics, optics, electricity, stoichiometry & chemical energetics for Class 9–10.",
  },
];

export const INTERNATIONAL_OLYMPIAD_TESTS: TestRecord[] = [
  // AMC 8/10 — 5-Year Papers (2021–2025)
  {
    id: "test-int-amc-10-2025",
    chapter_id: null,
    olympiad_id: "oly-amc",
    class_id: "class-10",
    year: 2025,
    title: "AMC 10A — 2025 Practice PYQ Paper",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 25,
    duration_minutes: 35,
  },
  {
    id: "test-int-amc-9-2024",
    chapter_id: null,
    olympiad_id: "oly-amc",
    class_id: "class-9",
    year: 2024,
    title: "AMC 10B — 2024 Practice PYQ Paper",
    mock_number: 2,
    is_paid: false,
    price: 0,
    total_marks: 25,
    duration_minutes: 35,
  },
  {
    id: "test-int-amc-8-2023",
    chapter_id: null,
    olympiad_id: "oly-amc",
    class_id: "class-8",
    year: 2023,
    title: "AMC 8 — 2023 Practice PYQ Paper",
    mock_number: 3,
    is_paid: false,
    price: 0,
    total_marks: 20,
    duration_minutes: 30,
  },
  {
    id: "test-int-amc-10-2022",
    chapter_id: null,
    olympiad_id: "oly-amc",
    class_id: "class-10",
    year: 2022,
    title: "AMC 10A — 2022 Full Solved PYQ",
    mock_number: 4,
    is_paid: true,
    price: 99,
    total_marks: 25,
    duration_minutes: 40,
  },
  {
    id: "test-int-amc-8-2021",
    chapter_id: null,
    olympiad_id: "oly-amc",
    class_id: "class-8",
    year: 2021,
    title: "AMC 8 — 2021 Archive Set",
    mock_number: 5,
    is_paid: true,
    price: 79,
    total_marks: 20,
    duration_minutes: 30,
  },

  // IMO Global (Junior Foundation) — 5-Year Sets
  {
    id: "test-int-imog-10-2025",
    chapter_id: null,
    olympiad_id: "oly-imo-global",
    class_id: "class-10",
    year: 2025,
    title: "IMO Global Junior — 2025 Proof & Shortlist Set",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 30,
    duration_minutes: 45,
  },
  {
    id: "test-int-imog-9-2024",
    chapter_id: null,
    olympiad_id: "oly-imo-global",
    class_id: "class-9",
    year: 2024,
    title: "IMO Global Junior — 2024 Number Theory & Geometry",
    mock_number: 2,
    is_paid: true,
    price: 149,
    total_marks: 30,
    duration_minutes: 45,
  },
  {
    id: "test-int-imog-10-2023",
    chapter_id: null,
    olympiad_id: "oly-imo-global",
    class_id: "class-10",
    year: 2023,
    title: "IMO Global Junior — 2023 Combinatorics Pack",
    mock_number: 3,
    is_paid: true,
    price: 149,
    total_marks: 30,
    duration_minutes: 45,
  },

  // SASMO — 5-Year Papers
  {
    id: "test-int-sasmo-8-2025",
    chapter_id: null,
    olympiad_id: "oly-sasmo",
    class_id: "class-8",
    year: 2025,
    title: "SASMO Grade 8 — 2025 Practice Paper",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 25,
    duration_minutes: 35,
  },
  {
    id: "test-int-sasmo-9-2024",
    chapter_id: null,
    olympiad_id: "oly-sasmo",
    class_id: "class-9",
    year: 2024,
    title: "SASMO Grade 9 — 2024 Practice Paper",
    mock_number: 2,
    is_paid: false,
    price: 0,
    total_marks: 25,
    duration_minutes: 35,
  },
  {
    id: "test-int-sasmo-10-2022",
    chapter_id: null,
    olympiad_id: "oly-sasmo",
    class_id: "class-10",
    year: 2022,
    title: "SASMO Grade 10 — 2022 Solved Paper",
    mock_number: 3,
    is_paid: true,
    price: 99,
    total_marks: 25,
    duration_minutes: 40,
  },

  // Kangaroo Math — 5-Year Papers
  {
    id: "test-int-kang-8-2025",
    chapter_id: null,
    olympiad_id: "oly-kangaroo",
    class_id: "class-8",
    year: 2025,
    title: "Kangaroo Math Cadet (Class 8) — 2025 Paper",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 20,
    duration_minutes: 30,
  },
  {
    id: "test-int-kang-9-2023",
    chapter_id: null,
    olympiad_id: "oly-kangaroo",
    class_id: "class-9",
    year: 2023,
    title: "Kangaroo Math Junior (Class 9) — 2023 Paper",
    mock_number: 2,
    is_paid: true,
    price: 79,
    total_marks: 20,
    duration_minutes: 30,
  },

  // IJSO — 5-Year Science Papers
  {
    id: "test-int-ijso-9-2025",
    chapter_id: null,
    olympiad_id: "oly-ijso",
    class_id: "class-9",
    year: 2025,
    title: "IJSO 2025 — Integrated Science Practice Set",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 25,
    duration_minutes: 35,
  },
  {
    id: "test-int-ijso-10-2024",
    chapter_id: null,
    olympiad_id: "oly-ijso",
    class_id: "class-10",
    year: 2024,
    title: "IJSO 2024 — Physics, Chemistry & Bio Mock",
    mock_number: 2,
    is_paid: true,
    price: 129,
    total_marks: 30,
    duration_minutes: 40,
  },
  {
    id: "test-int-ijso-10-2021",
    chapter_id: null,
    olympiad_id: "oly-ijso",
    class_id: "class-10",
    year: 2021,
    title: "IJSO 2021 — Archive MCQ + Theory Set",
    mock_number: 3,
    is_paid: true,
    price: 99,
    total_marks: 25,
    duration_minutes: 35,
  },

  // IPhO / IChO Jr
  {
    id: "test-int-ipho-10-2025",
    chapter_id: null,
    olympiad_id: "oly-ipho-jr",
    class_id: "class-10",
    year: 2025,
    title: "IPhO/IChO Junior — 2025 Foundation Paper",
    mock_number: 1,
    is_paid: false,
    price: 0,
    total_marks: 25,
    duration_minutes: 35,
  },
  {
    id: "test-int-ipho-9-2023",
    chapter_id: null,
    olympiad_id: "oly-ipho-jr",
    class_id: "class-9",
    year: 2023,
    title: "IPhO/IChO Junior — 2023 Optics & Mole Concept",
    mock_number: 2,
    is_paid: true,
    price: 119,
    total_marks: 25,
    duration_minutes: 40,
  },
];

export const INTERNATIONAL_OLYMPIAD_QUESTIONS: Question[] = [
  // AMC 10A 2025
  {
    id: "q-int-amc25-1",
    test_id: "test-int-amc-10-2025",
    type: "mcq",
    question_text:
      "How many positive two-digit integers have the property that their tens digit is strictly greater than their units digit?",
    options_json: ["36", "40", "45", "50"],
    correct_answer: "45",
    marks: 5,
  },
  {
    id: "q-int-amc25-2",
    test_id: "test-int-amc-10-2025",
    type: "mcq",
    question_text:
      "If x + 1/x = 4, what is the value of x² + 1/x²?",
    options_json: ["12", "14", "16", "18"],
    correct_answer: "14",
    marks: 5,
  },
  {
    id: "q-int-amc25-3",
    test_id: "test-int-amc-10-2025",
    type: "short",
    question_text:
      "Three fair 6-sided dice are rolled. Find the probability that all three dice show different numbers.",
    options_json: null,
    correct_answer:
      "First die: 6 choices; second: 5; third: 4. Favourable = 6 × 5 × 4 = 120. Total = 6³ = 216. Probability = 120/216 = 5/9.",
    marks: 7,
  },
  {
    id: "q-int-amc25-4",
    test_id: "test-int-amc-10-2025",
    type: "long",
    question_text:
      "A circle is inscribed in a right triangle with legs 6 cm and 8 cm. Find the radius of the inscribed circle (inradius) and show your derivation clearly.",
    options_json: null,
    correct_answer:
      "Hypotenuse c = √(6² + 8²) = 10 cm. Semi-perimeter s = (6 + 8 + 10)/2 = 12 cm. Area = ½ × 6 × 8 = 24 cm². Inradius r = Area / s = 24 / 12 = 2 cm (also r = (a + b − c)/2 = (6+8−10)/2 = 2 cm).",
    marks: 8,
  },

  // IMO Global Junior 2025
  {
    id: "q-int-imog25-1",
    test_id: "test-int-imog-10-2025",
    type: "mcq",
    question_text: "What is the remainder when 3²⁰²⁵ is divided by 5?",
    options_json: ["1", "2", "3", "4"],
    correct_answer: "3",
    marks: 5,
  },
  {
    id: "q-int-imog25-2",
    test_id: "test-int-imog-10-2025",
    type: "short",
    question_text: "Find all positive integers n such that n² + 2n − 3 is a prime number.",
    options_json: null,
    correct_answer:
      "Factor: (n + 3)(n − 1). For a product of two integers to be prime, the smaller factor must be 1 (since n ≥ 1, n + 3 ≥ 4). So n − 1 = 1 ⇒ n = 2, giving 5 × 1 = 5 (prime). Only solution: n = 2.",
    marks: 10,
  },
  {
    id: "q-int-imog25-3",
    test_id: "test-int-imog-10-2025",
    type: "long",
    question_text:
      "Prove that among any 5 points chosen inside or on a square of side length 2, at least two points lie at distance at most √2 apart.",
    options_json: null,
    correct_answer:
      "Divide the 2×2 square into 4 smaller 1×1 unit squares. By the Pigeonhole Principle, placing 5 points into 4 regions forces at least one 1×1 square to contain 2 points. The maximum distance between two points in a 1×1 square is its diagonal √(1² + 1²) = √2.",
    marks: 15,
  },

  // SASMO Grade 8 2025
  {
    id: "q-int-sasmo25-1",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text:
      "In a room of 10 students, every student shakes hands with every other student exactly once. How many handshakes happen in total?",
    options_json: ["40", "45", "50", "90"],
    correct_answer: "45",
    marks: 5,
  },
  {
    id: "q-int-sasmo25-2",
    test_id: "test-int-sasmo-8-2025",
    type: "mcq",
    question_text: "Find the next number in the pattern: 2, 6, 12, 20, 30, ___",
    options_json: ["36", "40", "42", "44"],
    correct_answer: "42",
    marks: 5,
  },
  {
    id: "q-int-sasmo25-3",
    test_id: "test-int-sasmo-8-2025",
    type: "short",
    question_text:
      "A frog climbs a 12 m well. Each day it climbs 4 m up and slips 2 m down at night. On which day does it finally reach the top?",
    options_json: null,
    correct_answer:
      "Net gain per full day-night cycle = 2 m. After 4 full cycles (end of day 4), it is at 8 m. On Day 5, it climbs 4 m straight to 12 m and exits the well without slipping! Answer: Day 5.",
    marks: 15,
  },

  // Kangaroo Math Cadet 2025
  {
    id: "q-int-kang25-1",
    test_id: "test-int-kang-8-2025",
    type: "mcq",
    question_text:
      "A square piece of paper is folded in half twice to make a smaller square, then one corner is cut off straight. Which shape cannot appear when unfolded?",
    options_json: ["A square hole in the centre", "4 small corner notches", "A diamond hole in the centre", "3 holes in a row"],
    correct_answer: "3 holes in a row",
    marks: 5,
  },
  {
    id: "q-int-kang25-2",
    test_id: "test-int-kang-8-2025",
    type: "mcq",
    question_text: "The average of five consecutive integers is 17. What is the largest of the five?",
    options_json: ["15", "17", "19", "21"],
    correct_answer: "19",
    marks: 5,
  },
  {
    id: "q-int-kang25-3",
    test_id: "test-int-kang-8-2025",
    type: "short",
    question_text:
      "Maya writes the numbers 1 to 100 on a board. How many times does she write the digit '7'?",
    options_json: null,
    correct_answer:
      "In the units place: 7, 17, 27, ..., 97 (10 times). In the tens place: 70, 71, ..., 79 (10 times). Total = 10 + 10 = 20 times.",
    marks: 10,
  },

  // IJSO 2025
  {
    id: "q-int-ijso25-1",
    test_id: "test-int-ijso-9-2025",
    type: "mcq",
    question_text:
      "Two resistors of 6 Ω and 3 Ω are connected in parallel across a 6 V battery. What is the total current drawn?",
    options_json: ["0.67 A", "2 A", "3 A", "4 A"],
    correct_answer: "3 A",
    marks: 5,
  },
  {
    id: "q-int-ijso25-2",
    test_id: "test-int-ijso-9-2025",
    type: "mcq",
    question_text: "How many moles of oxygen gas (O₂) are present in 64 g of O₂? (Molar mass O = 16 g/mol)",
    options_json: ["1 mol", "2 mol", "4 mol", "0.5 mol"],
    correct_answer: "2 mol",
    marks: 5,
  },
  {
    id: "q-int-ijso25-3",
    test_id: "test-int-ijso-9-2025",
    type: "short",
    question_text:
      "Explain why a ball thrown straight up has zero velocity at its highest point, yet its acceleration is still 9.8 m/s² downward.",
    options_json: null,
    correct_answer:
      "Velocity drops momentarily to 0 as direction reverses, but Earth's gravitational force acts continuously on the ball. By Newton's 2nd law (a = F/m), acceleration remains g = 9.8 m/s² downward throughout the flight.",
    marks: 15,
  },

  // IPhO / IChO Junior 2025
  {
    id: "q-int-ipho25-1",
    test_id: "test-int-ipho-10-2025",
    type: "mcq",
    question_text:
      "A convex lens has a focal length of +20 cm. What is its optical power in dioptres (D)?",
    options_json: ["+0.05 D", "+5 D", "−5 D", "+2 D"],
    correct_answer: "+5 D",
    marks: 5,
  },
  {
    id: "q-int-ipho25-2",
    test_id: "test-int-ipho-10-2025",
    type: "short",
    question_text:
      "An object is placed 30 cm from a concave mirror of focal length 15 cm. Find the image distance and nature of the image.",
    options_json: null,
    correct_answer:
      "Object is at u = −30 cm = 2f (exact Centre of Curvature C!). Using 1/v + 1/u = 1/f: 1/v = −1/15 + 1/30 = −1/30 ⇒ v = −30 cm. Image is real, inverted, and the same size as the object.",
    marks: 20,
  },
];
