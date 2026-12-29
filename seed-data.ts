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
    // Class 8
    {
        id: "ch-8-math-1",
        subject_id: "sub-8-math",
        chapter_number: 1,
        title: "Rational Numbers",
        description:
            "Properties of rational numbers (closure, commutativity, associativity), additive & multiplicative identities, and distributivity.",
    },
    {
        id: "ch-8-math-2",
        subject_id: "sub-8-math",
        chapter_number: 2,
        title: "Linear Equations in One Variable",
        description:
            "Solving equations having the variable on both sides and reducing equations to simpler linear forms.",
    },
    {
        id: "ch-8-math-3",
        subject_id: "sub-8-math",
        chapter_number: 3,
        title: "Understanding Quadrilaterals",
        description:
            "Angle sum property of polygons, exterior angles, parallelograms, rhombus, rectangle, and square properties.",
    },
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

    // Class 9
    {
        id: "ch-9-math-1",
        subject_id: "sub-9-math",
        chapter_number: 1,
        title: "Number Systems",
        description:
            "Irrational numbers, real numbers and their decimal expansions, operations on real numbers, and laws of exponents.",
    },
    {
        id: "ch-9-math-2",
        subject_id: "sub-9-math",
        chapter_number: 2,
        title: "Polynomials",
        description:
            "Polynomials in one variable, zeroes of a polynomial, factorisation, and algebraic identities.",
    },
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

    // Class 10
    {
        id: "ch-10-math-1",
        subject_id: "sub-10-math",
        chapter_number: 1,
        title: "Real Numbers",
        description:
            "Fundamental Theorem of Arithmetic, prime factorisation, HCF & LCM relations, and proofs of irrationality (√2, √3, √5).",
    },
    {
        id: "ch-10-math-2",
        subject_id: "sub-10-math",
        chapter_number: 2,
        title: "Polynomials",
        description:
            "Geometrical meaning of zeroes of a polynomial and relationship between zeroes and coefficients of a quadratic polynomial.",
    },
    {
        id: "ch-10-math-3",
        subject_id: "sub-10-math",
        chapter_number: 3,
        title: "Pair of Linear Equations in Two Variables",
        description:
            "Graphical consistency conditions, substitution method, elimination method, and word problems.",
    },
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
    {
        id: "note-8-math-1",
        chapter_id: "ch-8-math-1",
        title: "Rational Numbers — Core Properties & NCERT Summary",
        pdf_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        created_at: "2025-11-10T09:30:00Z",
        content_markdown: `# Rational Numbers (Class 8 — New NCERT)

A number that can be expressed in the form **p/q**, where **p** and **q** are integers and **q ≠ 0**, is called a **rational number**.

## 1. Fundamental Properties

| Property | Addition | Subtraction | Multiplication | Division |
| :--- | :---: | :---: | :---: | :---: |
| **Closure** | Yes | Yes | Yes | No (÷ 0 undefined) |
| **Commutative** | Yes | No | Yes | No |
| **Associative** | Yes | No | Yes | No |

## 2. Identities & Distributivity
- **Additive Identity:** \`0\` — for any rational number \`a\`, \`a + 0 = 0 + a = a\`.
- **Multiplicative Identity:** \`1\` — for any rational number \`a\`, \`a × 1 = 1 × a = a\`.
- **Distributivity of Multiplication over Addition:**
  \`a × (b + c) = (a × b) + (a × c)\`

> **Exam Tip:** Always simplify rational expressions using the distributive property before finding the LCM — it saves time and avoids sign errors!

## 3. Solved Example
Evaluate: \`(2/5) × (-3/7) - (1/14) - (3/7) × (3/5)\`
1. Rearrange by commutativity: \`(2/5) × (-3/7) + (-3/7) × (3/5) - 1/14\`
2. Take \`(-3/7)\` common: \`(-3/7) × (2/5 + 3/5) - 1/14\`
3. Simplify: \`(-3/7) × 1 - 1/14 = -6/14 - 1/14 = -7/14 = -1/2\`
`,
    },
    {
        id: "note-9-math-1",
        chapter_id: "ch-9-math-1",
        title: "Number Systems — Complete New NCERT Notes & Laws of Exponents",
        pdf_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        created_at: "2025-11-12T09:00:00Z",
        content_markdown: `# Number Systems (Class 9 — New NCERT)

## 1. Classification of Real Numbers
- **Natural Numbers (ℕ):** \`1, 2, 3, ...\`
- **Whole Numbers (𝕎):** \`0, 1, 2, 3, ...\`
- **Integers (ℤ):** \`..., -2, -1, 0, 1, 2, ...\`
- **Rational Numbers (ℚ):** Numbers of the form \`p/q\`, where \`p, q ∈ ℤ\` and \`q ≠ 0\`.
- **Irrational Numbers:** Cannot be written as \`p/q\` (e.g., \`√2, √3, √5, π\`).
- **Real Numbers (ℝ):** Union of all rational and irrational numbers.

## 2. Decimal Expansions
| Type of Number | Decimal Expansion | Example |
| :--- | :--- | :--- |
| Rational | Terminating | \`7/8 = 0.875\` |
| Rational | Non-terminating recurring | \`1/3 = 0.333... = 0.3̄\` |
| Irrational | Non-terminating non-recurring | \`√2 = 1.4142135...\` |

## 3. Rationalising the Denominator
To eliminate a square root from the denominator, multiply numerator and denominator by its **conjugate**:
- For \`1 / (√a + √b)\`, multiply by \`(√a − √b) / (√a − √b)\`.
- Use the identity: \`(√a + √b)(√a − √b) = a − b\`.

## 4. Laws of Exponents for Real Numbers (\`a > 0\`)
1. \`aᵖ × aᵠ = aᵖ⁺ᵠ\`
2. \`(aᵖ)ᵠ = aᵖᵠ\`
3. \`aᵖ ÷ aᵠ = aᵖ⁻ᵠ\`
4. \`aᵖ × bᵖ = (ab)ᵖ\`
5. \`a⁰ = 1\`, \`a⁻ⁿ = 1 / aⁿ\`

> **Exam Tip:** To prove a decimal like \`0.333...\` is rational, set \`x = 0.333...\`, multiply by \`10\`, and subtract: \`9x = 3 ⇒ x = 1/3\`.
`,
    },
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
        id: "note-10-math-1",
        chapter_id: "ch-10-math-1",
        title: "Real Numbers — Complete New NCERT Formula & Proof Guide",
        pdf_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        created_at: "2025-11-15T11:00:00Z",
        content_markdown: `# Real Numbers (Class 10 — New NCERT)

This chapter is a high-scoring pillar for both **CBSE Class 10 Boards** and **Olympiads (SOF IMO / IOQM)**.

## 1. Fundamental Theorem of Arithmetic
> Every composite number can be expressed (factorised) as a product of primes, and this factorisation is **unique**, apart from the order in which the prime factors occur.

### HCF & LCM using Prime Factorisation
- **HCF(a, b):** Product of the **smallest** power of each **common** prime factor.
- **LCM(a, b):** Product of the **greatest** power of **each** prime factor involved.

### Golden Identity (for exactly 2 positive integers)
\`HCF(a, b) × LCM(a, b) = a × b\`

*Note: This identity does NOT generally hold for three integers a, b, c!*

## 2. Revisiting Irrational Numbers
**Theorem:** Let \`p\` be a prime number. If \`p\` divides \`a²\`, then \`p\` divides \`a\`, where \`a\` is a positive integer.

### Standard 3-Mark Board Proof Template (Prove √5 is irrational)
1. Assume the contrary that \`√5\` is rational. Then \`√5 = a / b\` where \`a, b\` are **coprime integers** and \`b ≠ 0\`.
2. Squaring both sides: \`5b² = a²\`.
3. Therefore, \`5\` divides \`a²\` ⇒ by the theorem, \`5\` divides \`a\`.
4. Write \`a = 5c\` for some integer \`c\`. Substituting gives \`5b² = 25c²\` ⇒ \`b² = 5c²\`.
5. Hence \`5\` divides \`b²\` ⇒ \`5\` divides \`b\`.
6. Thus \`a\` and \`b\` have **5** as a common factor, contradicting our assumption that they are coprime.
7. Therefore, **√5 is irrational**.

## 3. Common Olympiad Twist
- **Can \`6ⁿ\` end with the digit 0?** For a number to end with 0, its prime factorisation must contain both \`2\` and \`5\`. Since \`6ⁿ = 2ⁿ × 3ⁿ\`, it lacks the prime factor \`5\`. By uniqueness of prime factorisation, \`6ⁿ\` never ends with 0.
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
        title: "Rational Numbers — All Properties with NCERT Examples",
        source_type: "link",
        video_url: "https://www.youtube.com/watch?v=9y_a_pG-bM8",
        duration: "14:20",
        created_at: "2025-11-11T09:00:00Z",
    },
    {
        id: "vid-9-math-1",
        chapter_id: "ch-9-math-1",
        title: "Number Systems — Irrational Numbers, Decimal Expansions & Exponents",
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
        description:
            "Official HBCSE pathway to INMO & IMO covering number theory, geometry, combinatorics & algebra.",
    },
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

    // Class 9 Maths Ch 1 (Number Systems) — 5 Mock Tests
    {
        id: "test-9m1-mock1",
        chapter_id: "ch-9-math-1",
        olympiad_id: null,
        class_id: "class-9",
        year: null,
        title: "Mock Test 1: Rational & Irrational Numbers",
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
        title: "Mock Test 2: Decimal Expansions & p/q Form",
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
        title: "Mock Test 3: Rationalising the Denominator",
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
        title: "Mock Test 4: Laws of Exponents & Surds",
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
        title: "Mock Test 5: Number Systems Grand Mock (HOTS)",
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

    // Class 8 Maths Ch 1 — 5 Mock Tests
    {
        id: "test-8m1-mock1",
        chapter_id: "ch-8-math-1",
        olympiad_id: null,
        class_id: "class-8",
        year: null,
        title: "Mock Test 1: Closure & Commutativity",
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
        title: "Mock Test 2: Identities & Inverses",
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
        title: "Mock Test 3: Distributivity Practice",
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
        title: "Mock Test 4: Olympiad Foundation Drill",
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
        title: "Mock Test 5: Chapter Final Assessment",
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

    // Class 9 Maths Ch 1 Mock 1 (Number Systems)
    {
        id: "q-9m1-1",
        test_id: "test-9m1-mock1",
        type: "mcq",
        question_text: "Which of the following is an irrational number?",
        options_json: ["√4 / √9", "√12 / √3", "√7", "√81"],
        correct_answer: "√7",
        marks: 2,
    },
    {
        id: "q-9m1-2",
        test_id: "test-9m1-mock1",
        type: "mcq",
        question_text: "The value of (64)^(1/2) is:",
        options_json: ["4", "8", "16", "32"],
        correct_answer: "8",
        marks: 2,
    },
    {
        id: "q-9m1-3",
        test_id: "test-9m1-mock1",
        type: "mcq",
        question_text: "The decimal expansion of an irrational number is always:",
        options_json: [
            "Terminating",
            "Non-terminating and recurring",
            "Non-terminating and non-recurring",
            "Finite after 3 digits",
        ],
        correct_answer: "Non-terminating and non-recurring",
        marks: 2,
    },
    {
        id: "q-9m1-4",
        test_id: "test-9m1-mock1",
        type: "short",
        question_text: "Express 0.6666... (0.6̄) in the form p/q, where p and q are integers and q ≠ 0.",
        options_json: null,
        correct_answer:
            "Let x = 0.666... Multiply both sides by 10: 10x = 6.666... Subtracting gives 9x = 6 ⇒ x = 6/9 = 2/3.",
        marks: 5,
    },
    {
        id: "q-9m1-5",
        test_id: "test-9m1-mock1",
        type: "long",
        question_text:
            "Rationalise the denominator of 1 / (√7 − √6) and explain how the conjugate identity removes the square root.",
        options_json: null,
        correct_answer:
            "Multiply numerator and denominator by the conjugate (√7 + √6): [1 × (√7 + √6)] / [(√7 − √6)(√7 + √6)]. Using (a − b)(a + b) = a² − b², denominator becomes 7 − 6 = 1. Final answer: √7 + √6.",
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

    // Class 8 Maths Ch 1 Mock 1
    {
        id: "q-8m1-1",
        test_id: "test-8m1-mock1",
        type: "mcq",
        question_text: "Which of the following is the additive identity for rational numbers?",
        options_json: ["1", "-1", "0", "None of these"],
        correct_answer: "0",
        marks: 2,
    },
    {
        id: "q-8m1-2",
        test_id: "test-8m1-mock1",
        type: "mcq",
        question_text: "The multiplicative inverse of −13/19 is:",
        options_json: ["13/19", "−19/13", "19/13", "−13/19"],
        correct_answer: "−19/13",
        marks: 2,
    },
    {
        id: "q-8m1-3",
        test_id: "test-8m1-mock1",
        type: "short",
        question_text: "Name the property used in: (−4/5) × 1 = 1 × (−4/5) = −4/5.",
        options_json: null,
        correct_answer: "1 is the multiplicative identity (Identity property of multiplication).",
        marks: 3,
    },
    {
        id: "q-8m1-4",
        test_id: "test-8m1-mock1",
        type: "long",
        question_text: "Using appropriate properties, find: (2/5) × (−3/7) − (1/6) × (3/2) + (1/14) × (2/5).",
        options_json: null,
        correct_answer:
            "Group terms with 2/5: (2/5)[−3/7 + 1/14] − 1/4 = (2/5)(−5/14) − 1/4 = −1/7 − 1/4 = −11/28.",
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
