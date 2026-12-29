import type { Chapter, Note } from "@/types/database";

const PDF_SAMPLE =
  "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

export const CLASS_8_MATHS_CHAPTERS: Chapter[] = [
  // Ganita Prakash — Part 1
  {
    id: "ch-8-math-1",
    subject_id: "sub-8-math",
    chapter_number: 1,
    title: "A Square and A Cube",
    description:
      "Ganita Prakash Part 1 • Perfect squares, square roots, Hardy-Ramanujan & cube numbers, cube roots, prime factorisation & visual patterns.",
  },
  {
    id: "ch-8-math-2",
    subject_id: "sub-8-math",
    chapter_number: 2,
    title: "Power Play",
    description:
      "Ganita Prakash Part 1 • Exponents, positive/negative/zero powers, laws of exponents, scientific notation, and exponential growth.",
  },
  {
    id: "ch-8-math-3",
    subject_id: "sub-8-math",
    chapter_number: 3,
    title: "A Story of Numbers",
    description:
      "Ganita Prakash Part 1 • History and evolution of counting systems, tally marks, Babylonian/Roman/Mayan numerals, and the Hindu-Arabic place-value system.",
  },
  {
    id: "ch-8-math-4",
    subject_id: "sub-8-math",
    chapter_number: 4,
    title: "Quadrilaterals",
    description:
      "Ganita Prakash Part 1 • Polygons, angle sum property, parallelograms, rectangles, rhombuses, squares, kites, trapeziums, and diagonal properties.",
  },
  {
    id: "ch-8-math-5",
    subject_id: "sub-8-math",
    chapter_number: 5,
    title: "Number Play",
    description:
      "Ganita Prakash Part 1 • Number puzzles, parity (odd/even logic), cryptarithms, divisibility rules (2, 3, 4, 5, 6, 8, 9, 10, 11), and algebraic proof.",
  },
  {
    id: "ch-8-math-6",
    subject_id: "sub-8-math",
    chapter_number: 6,
    title: "We Distribute, Yet Things Multiply",
    description:
      "Ganita Prakash Part 1 • Distributive property with area models, multiplying algebraic expressions, binomials, and standard identities.",
  },
  {
    id: "ch-8-math-7",
    subject_id: "sub-8-math",
    chapter_number: 7,
    title: "Proportional Reasoning-1",
    description:
      "Ganita Prakash Part 1 • Ratios, equivalent ratios, scaling, unit rate, proportions, direct variation, and inverse variation.",
  },

  // Ganita Prakash — Part 2
  {
    id: "ch-8-math-8",
    subject_id: "sub-8-math",
    chapter_number: 8,
    title: "Fractions in Disguise",
    description:
      "Ganita Prakash Part 2 • Rational numbers, equivalent forms, properties (closure, commutativity, associativity), number line & operations.",
  },
  {
    id: "ch-8-math-9",
    subject_id: "sub-8-math",
    chapter_number: 9,
    title: "The Baudhāyana–Pythagoras Theorem",
    description:
      "Ganita Prakash Part 2 • Ancient Indian Śulba Sūtras, right-angled triangles, proof ideas, Pythagorean triples, and real-world distance problems.",
  },
  {
    id: "ch-8-math-10",
    subject_id: "sub-8-math",
    chapter_number: 10,
    title: "Proportional Reasoning-2",
    description:
      "Ganita Prakash Part 2 • Percentages, discount, profit & loss, GST, simple interest, compound interest, and time-work problems.",
  },
  {
    id: "ch-8-math-11",
    subject_id: "sub-8-math",
    chapter_number: 11,
    title: "Exploring Some Geometric Themes",
    description:
      "Ganita Prakash Part 2 • Line & rotational symmetry, tessellations, visualising 3D solids, nets, front/top/side views & Euler's formula.",
  },
  {
    id: "ch-8-math-12",
    subject_id: "sub-8-math",
    chapter_number: 12,
    title: "Tales by Dots and Lines",
    description:
      "Ganita Prakash Part 2 • Line graphs, coordinate pairs, vertices & edges (networks), connectivity puzzles, and interpreting trends.",
  },
  {
    id: "ch-8-math-13",
    subject_id: "sub-8-math",
    chapter_number: 13,
    title: "Algebra Play",
    description:
      "Ganita Prakash Part 2 • Forming & solving linear equations in one variable, algebraic identities, factorisation & word problem strategies.",
  },
  {
    id: "ch-8-math-14",
    subject_id: "sub-8-math",
    chapter_number: 14,
    title: "Area",
    description:
      "Ganita Prakash Part 2 • Area of parallelograms, triangles, trapeziums, rhombuses, general quadrilaterals & composite polygons.",
  },
];

export const CLASS_8_MATHS_NOTES: Note[] = [
  {
    id: "note-8-math-1",
    chapter_id: "ch-8-math-1",
    title: "Ch 1: A Square and A Cube — Complete Ganita Prakash Notes",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T09:00:00Z",
    content_markdown: `# Chapter 1: A Square and A Cube (Ganita Prakash Part 1)

## 1. Square Numbers (Perfect Squares)
When a natural number **n** is multiplied by itself, the product **n² = n × n** is called a **square number** (or perfect square).

### Quick Reference Table (1² to 15²)
| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **n²** | 1 | 4 | 9 | 16 | 25 | 36 | 49 | 64 | 81 | 100 | 121 | 144 | 169 | 196 | 225 |

### Key Properties of Perfect Squares
- **Unit digits:** A perfect square can **only** end in \`0, 1, 4, 5, 6, or 9\`. It **never** ends in \`2, 3, 7, or 8\`.
- **Trailing zeros:** A perfect square always ends in an **even** number of zeros (e.g., \`400 = 20²\`, \`10000 = 100²\`).
- **Sum of consecutive odd numbers:** The sum of the first **n** odd natural numbers is always **n²**.
  - \`1 + 3 = 4 = 2²\`
  - \`1 + 3 + 5 + 7 = 16 = 4²\`
- **Numbers between squares:** Between \`n²\` and \`(n + 1)²\`, there are exactly **2n** non-square natural numbers.
- **Even/Odd rule:** Square of an even number is even; square of an odd number is odd.

## 2. Square Roots (\`√\`)
The square root of a number \`x\` is the number \`y\` such that \`y² = x\`.

### Methods to Find Square Root
1. **Repeated Subtraction:** Subtract consecutive odd numbers \`1, 3, 5, 7, ...\` until you reach \`0\`. The count of steps is the square root.
2. **Prime Factorisation Method:**
   - Factorise the number into primes.
   - Group identical prime factors into **pairs**.
   - Take **one** factor from each pair and multiply them.

## 3. Cube Numbers & Cube Roots (\`∛\`)
When a natural number **n** is multiplied by itself **three times**, **n³ = n × n × n** is a **cube number** (perfect cube).

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **n³** | 1 | 8 | 27 | 64 | 125 | 216 | 343 | 512 | 729 | 1000 |

- **All digits possible:** Unlike squares, cubes can end in **any** digit from \`0\` to \`9\`.
- **Trailing zeros:** A perfect cube ends in a **multiple of 3** zeros (\`1000 = 10³\`).
- **Hardy–Ramanujan Number:** \`1729\` is the smallest number expressible as the sum of two cubes in two different ways:
  \`1729 = 1³ + 12³ = 9³ + 10³\`.
- **Cube Root by Prime Factorisation:** Group identical prime factors into **triplets** and pick one from each triplet.

## 4. Solved Examples
**Example 1:** Find \`√784\` using prime factorisation.
- \`784 = 2 × 2 × 2 × 2 × 7 × 7 = (2 × 2) × (2 × 2) × (7 × 7)\`
- Taking one from each pair: \`√784 = 2 × 2 × 7 = 28\`.

**Example 2:** What is the smallest number by which \`256\` must be multiplied to make it a perfect cube?
- \`256 = 2⁸ = (2 × 2 × 2) × (2 × 2 × 2) × (2 × 2)\`
- One pair of \`2\`s is short of a triplet. Multiply by **2** → \`512 = 8³\`.

> **Exam & Olympiad Tip:** To estimate a square root or check whether \`2347\` is a perfect square instantly, check the **unit digit** first — \`7\` can never be the unit digit of a perfect square!
`,
  },
  {
    id: "note-8-math-2",
    chapter_id: "ch-8-math-2",
    title: "Ch 2: Power Play — Exponents, Laws & Scientific Notation",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T09:10:00Z",
    content_markdown: `# Chapter 2: Power Play (Ganita Prakash Part 1)

## 1. Understanding Exponents
Repeated multiplication of the same number is written compactly using exponents:
**aⁿ = a × a × a × ... (n times)**, where **a** is the **base** and **n** is the **exponent** (or power).

- **Paper-folding intuition:** Folding a sheet of paper in half \`n\` times multiplies the number of layers by \`2ⁿ\`. After 10 folds, there are \`2¹⁰ = 1024\` layers!

## 2. Negative & Zero Exponents
For any non-zero number \`a\`:
- **Zero Exponent Law:** \`a⁰ = 1\`
- **Negative Exponent Law:** \`a⁻ⁿ = 1 / aⁿ\` (multiplicative inverse of \`aⁿ\`)
- Example: \`2⁻³ = 1 / 2³ = 1/8\`, and \`(3/4)⁻² = (4/3)² = 16/9\`.

## 3. All Laws of Exponents (Master Table)
For non-zero bases \`a, b\` and integers \`m, n\`:

| Law Name | Formula | Example |
| :--- | :--- | :--- |
| **Product Rule (same base)** | \`aᵐ × aⁿ = aᵐ⁺ⁿ\` | \`2³ × 2⁵ = 2⁸\` |
| **Quotient Rule (same base)** | \`aᵐ ÷ aⁿ = aᵐ⁻ⁿ\` | \`5⁷ ÷ 5³ = 5⁴\` |
| **Power of a Power** | \`(aᵐ)ⁿ = aᵐˣⁿ\` | \`(3²)⁴ = 3⁸\` |
| **Same Exponent (Product)** | \`aᵐ × bᵐ = (a × b)ᵐ\` | \`2⁴ × 5⁴ = 10⁴\` |
| **Same Exponent (Quotient)** | \`aᵐ ÷ bᵐ = (a / b)ᵐ\` | \`6³ ÷ 3³ = 2³\` |
| **Zero Power** | \`a⁰ = 1\` | \`(-17)⁰ = 1\` |
| **Negative Power** | \`a⁻ⁿ = 1 / aⁿ\` | \`10⁻² = 0.01\` |

## 4. Standard Form (Scientific Notation)
Very large and very small numbers (like distance to the Sun or size of a virus) are written as:
**k × 10ⁿ**, where **1 ≤ k < 10** and **n** is an integer.
- **Large number:** \`150,000,000 km = 1.5 × 10⁸ km\`
- **Very small number:** \`0.0000045 m = 4.5 × 10⁻⁶ m\`

## 5. Solved Examples
**Example 1:** Simplify \`(2⁻² × 3⁻²)⁻¹\`.
- Using same-exponent rule: \`(2 × 3)⁻² = 6⁻²\`.
- Raising to \`-1\`: \`(6⁻²)⁻¹ = 6⁽⁻²⁾ˣ⁽⁻¹⁾ = 6² = 36\`.

**Example 2:** Find \`m\` if \`(-3)ᵐ⁺¹ × (-3)⁵ = (-3)⁷\`.
- Combine LHS: \`(-3)ᵐ⁺¹⁺⁵ = (-3)ᵐ⁺⁶\`.
- Equate exponents: \`m + 6 = 7 ⇒ m = 1\`.

> **Common Mistake:** \`2³ × 2⁴\` is \`2⁷\`, **NOT** \`4⁷\` and **NOT** \`2¹²\`. Never multiply the bases when using the product rule!
`,
  },
  {
    id: "note-8-math-3",
    chapter_id: "ch-8-math-3",
    title: "Ch 3: A Story of Numbers — Evolution of Numeration Systems",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T09:20:00Z",
    content_markdown: `# Chapter 3: A Story of Numbers (Ganita Prakash Part 1)

## 1. Why Did Humans Invent Number Systems?
Early societies needed to track livestock, seasons, harvests, and trade. Counting progressed from:
1. **One-to-one matching:** Pebbles, knots on ropes, or notches on bones (like the Ishango bone).
2. **Grouping / Tally marks:** Bundling objects in groups of 5 or 10 to read totals quickly.
3. **Named symbols:** Assigning distinct glyphs to larger groups (10, 60, 100, 1000).
4. **Positional place-value systems:** Using a small set of digits plus **zero (0)** to represent **any** number effortlessly!

## 2. Comparison of Ancient Number Systems
| System | Base | Place Value? | Had Zero (0)? | Key Feature |
| :--- | :---: | :---: | :---: | :--- |
| **Egyptian** | Base 10 | No (Additive) | No | Hieroglyphic symbols for 1, 10, 100, 1000 |
| **Roman** | Base 10 | No (Additive/Subtractive) | No | \`I=1, V=5, X=10, L=50, C=100, D=500, M=1000\` |
| **Babylonian** | **Base 60** | Yes | Placeholder later | Legacy survives in **60 s = 1 min, 60 min = 1 hr, 360° circle** |
| **Mayan** | **Base 20** | Yes (Vertical) | Yes (shell glyph) | Dots (1) & bars (5) stacked vertically |
| **Hindu-Arabic (Indian)** | **Base 10** | **Yes** | **Yes (Brahmagupta)** | Uses only 10 digits \`0–9\`; universal modern system |

## 3. Roman Numeral Quick Rules
- Repeating a symbol adds its value (max 3 times): \`III = 3\`, \`XXX = 30\`.
- Smaller symbol **after** larger adds: \`VI = 5 + 1 = 6\`, \`LX = 60\`.
- Smaller symbol **before** larger subtracts: \`IV = 4\`, \`IX = 9\`, \`XL = 40\`, \`XC = 90\`, \`CD = 400\`, \`CM = 900\`.
- Example: \`2026 = MMXXVI\`, \`1947 = MCMXLVII\`.

## 4. The Power of Place Value & Zero (India's Gift)
In our base-10 positional system, a digit's value depends on its **position**:
- \`4,507 = 4 × 10³ + 5 × 10² + 0 × 10¹ + 7 × 10⁰\`.
- **Role of Zero (0):** Acts as a **placeholder** (distinguishing \`45\` from \`405\` and \`450\`) AND as a **number** with arithmetic rules formalized by **Brahmagupta** (628 CE) in *Brāhmasphuṭasiddhānta*.

## 5. Solved Example: Converting Base-10 ↔ Base-60 / Base-2
**Convert \`135\` minutes to hours and minutes (Base-60 idea):**
- \`135 = 2 × 60 + 15\` → **2 hours 15 minutes**.

**Write \`19\` in Binary (Base-2, used by computers):**
- \`19 = 16 + 2 + 1 = 1×2⁴ + 0×2³ + 0×2² + 1×2¹ + 1×2⁰ = (10011)₂\`.

> **Exam Tip:** Always distinguish between **Face Value** (the digit itself, e.g., \`5\`) and **Place Value** (its value from position, e.g., \`500\` in \`4507\`).
`,
  },
  {
    id: "note-8-math-4",
    chapter_id: "ch-8-math-4",
    title: "Ch 4: Quadrilaterals — Polygons, Angle Sum & Special Shapes",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T09:30:00Z",
    content_markdown: `# Chapter 4: Quadrilaterals (Ganita Prakash Part 1)

## 1. Polygons & Angle Sum Properties
A **polygon** is a simple closed curve made up only of line segments.
- **Sum of interior angles of an n-sided polygon:** \`(n − 2) × 180°\`
  - Triangle (\`n = 3\`): \`180°\`
  - **Quadrilateral (\`n = 4\`): \`360°\`**
  - Pentagon (\`n = 5\`): \`540°\`
  - Hexagon (\`n = 6\`): \`720°\`
- **Sum of exterior angles** of *any* convex polygon = **\`360°\`** (always!).
- For a **regular polygon** of \`n\` sides:
  - Each exterior angle = \`360° / n\`
  - Each interior angle = \`180° − (360° / n)\`

## 2. Classification & Properties of Quadrilaterals
| Quadrilateral | Opposite Sides | Opposite Angles | Diagonals |
| :--- | :--- | :--- | :--- |
| **Trapezium** | **1 pair** parallel | No general rule | No special bisection |
| **Kite** | Adjacent pairs equal | 1 pair equal | Meet at **90°**; longer bisects shorter |
| **Parallelogram** | Parallel & **Equal** | **Equal** (adjacent sum = \`180°\`) | **Bisect** each other |
| **Rectangle** | Parallel & Equal | All **90°** | **Equal** & bisect each other |
| **Rhombus** | Parallel & **All 4 equal** | Equal | Bisect each other at **90°** |
| **Square** | Parallel & **All 4 equal** | All **90°** | **Equal**, bisect each other at **90°** |

## 3. Hierarchy of Special Quadrilaterals
- Every **Square** is both a **Rectangle** and a **Rhombus**.
- Every **Rectangle**, **Rhombus**, and **Square** is a **Parallelogram**.
- A **Parallelogram** is *not* necessarily a rectangle (its angles may not be \`90°\`).

## 4. Solved Examples
**Example 1:** Three angles of a quadrilateral are \`75°\`, \`95°\`, and \`110°\`. Find the fourth angle.
- Sum of angles = \`360°\`.
- Fourth angle = \`360° − (75° + 95° + 110°) = 360° − 280° = 80°\`.

**Example 2:** One angle of a parallelogram is \`65°\`. Find the remaining three angles.
- Opposite angle = \`65°\`.
- Each adjacent angle = \`180° − 65° = 115°\` (supplementary).
- Angles are **\`65°, 115°, 65°, 115°\`**.

**Example 3:** How many sides does a regular polygon have if each exterior angle is \`45°\`?
- \`n = 360° / 45° = 8\` sides (**Regular Octagon**).

> **Exam Tip:** Remember the word **PPED** for Parallelogram: **P**arallel opposite sides, **P**eriphery/adjacent angles sum to 180°, **E**qual opposite angles, **D**iagonals bisect!
`,
  },
  {
    id: "note-8-math-5",
    chapter_id: "ch-8-math-5",
    title: "Ch 5: Number Play — Parity, Puzzles & Divisibility Rules",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T09:40:00Z",
    content_markdown: `# Chapter 5: Number Play (Ganita Prakash Part 1)

## 1. Generalised Form of Numbers
Writing a number in terms of its place values unlocks proofs for all numbers:
- **2-digit number \`ab\`:** \`10a + b\` (where \`a = 1..9, b = 0..9\`)
- **3-digit number \`abc\`:** \`100a + 10b + c\`
- **Reversing digits trick:**
  - \`ab + ba = (10a + b) + (10b + a) = 11(a + b)\` → **always divisible by 11**!
  - \`ab − ba = (10a + b) − (10b + a) = 9(a − b)\` → **always divisible by 9**!

## 2. Parity (Odd & Even Reasoning)
Express any **even** integer as \`2k\` and any **odd** integer as \`2k + 1\`.
| Operation | Result |
| :--- | :--- |
| Even + Even | **Even** |
| Odd + Odd | **Even** |
| Even + Odd | **Odd** |
| Even × Anything | **Even** |
| Odd × Odd | **Odd** |

- *Classic puzzle:* Can the sum of 5 odd numbers be \`50\`? **No!** Sum of an odd count of odd numbers is always **odd**, whereas \`50\` is even.

## 3. Master Divisibility Rules Table
| Divisible By | Rule | Quick Check |
| :---: | :--- | :--- |
| **2** | Last digit is \`0, 2, 4, 6, or 8\` | \`348\` → Yes |
| **3** | Sum of digits divisible by \`3\` | \`741 → 7+4+1 = 12\` → Yes |
| **4** | Last **2 digits** form a multiple of \`4\` | \`5316 → 16 ÷ 4 = 4\` → Yes |
| **5** | Last digit is \`0\` or \`5\` | \`925\` → Yes |
| **6** | Divisible by **both \`2\` and \`3\`** | \`258\` → Yes |
| **8** | Last **3 digits** form a multiple of \`8\` | \`7128 → 128 ÷ 8 = 16\` → Yes |
| **9** | Sum of digits divisible by \`9\` | \`486 → 4+8+6 = 18\` → Yes |
| **10** | Last digit is \`0\` | \`490\` → Yes |
| **11** | (Sum of odd-place digits) − (Sum of even-place digits) is \`0\` or multiple of \`11\` | \`1331 → (1+3) − (3+1) = 0\` → Yes |

## 4. Cryptarithms (Letters for Digits)
Each letter stands for a **unique digit (\`0–9\`)**, and the first digit of a multi-digit number cannot be \`0\`.
**Example:** Find \`A\` and \`B\` in \`3A + 25 = B2\`.
- Units column: \`A + 5\` ends in \`2\` ⇒ \`A + 5 = 12 ⇒ A = 7\` (carry \`1\`).
- Tens column: \`1 + 3 + 2 = B ⇒ B = 6\`.
- Check: \`37 + 25 = 62\` ✓

> **Olympiad Tip:** If a number is divisible by \`9\`, it is **always** divisible by \`3\`; however, being divisible by \`3\` does **not** guarantee divisibility by \`9\` (e.g., \`15\`).
`,
  },
  {
    id: "note-8-math-6",
    chapter_id: "ch-8-math-6",
    title: "Ch 6: We Distribute, Yet Things Multiply — Distributive Property & Algebra",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T09:50:00Z",
    content_markdown: `# Chapter 6: We Distribute, Yet Things Multiply (Ganita Prakash Part 1)

## 1. The Distributive Property (Area Model)
Imagine a rectangle of height \`a\` divided into two smaller rectangles of widths \`b\` and \`c\`. Its total area can be counted in two ways:
**a(b + c) = ab + ac**

Similarly, over subtraction:
**a(b − c) = ab − ac**

### Mental Math Superpower
- \`27 × 99 = 27 × (100 − 1) = 2700 − 27 = 2673\`
- \`103 × 104 = (100 + 3)(100 + 4) = 10000 + 700 + 12 = 10712\`

## 2. Multiplying Algebraic Expressions
1. **Monomial × Monomial:** Multiply numerical coefficients and add exponents of like variables.
   - \`(3x²y) × (−5xy³) = −15x³y⁴\`
2. **Monomial × Polynomial:** Distribute the monomial to **every** term inside the brackets.
   - \`4a(2a² − 3a + 5) = 8a³ − 12a² + 20a\`
3. **Binomial × Binomial (Double Distribution / FOIL):**
   - \`(a + b)(c + d) = a(c + d) + b(c + d) = ac + ad + bc + bd\`

## 3. The Four Golden Algebraic Identities
| # | Identity | Expansion |
| :-: | :--- | :--- |
| 1 | \`(a + b)²\` | \`a² + 2ab + b²\` |
| 2 | \`(a − b)²\` | \`a² − 2ab + b²\` |
| 3 | \`(a + b)(a − b)\` | \`a² − b²\` |
| 4 | \`(x + a)(x + b)\` | \`x² + (a + b)x + ab\` |

## 4. Solved Examples
**Example 1:** Expand \`(2x + 3y)(x − 4y)\`.
- \`= 2x(x − 4y) + 3y(x − 4y)\`
- \`= 2x² − 8xy + 3xy − 12y²\`
- \`= 2x² − 5xy − 12y²\`

**Example 2:** Evaluate \`98²\` using an identity.
- \`98² = (100 − 2)² = 100² − 2(100)(2) + 2² = 10000 − 400 + 4 = 9604\`.

**Example 3:** Evaluate \`51 × 49\` quickly.
- \`(50 + 1)(50 − 1) = 50² − 1² = 2500 − 1 = 2499\`.

> **Common Mistake:** \`(a + b)²\` is **NOT** \`a² + b²\`! Don't forget the middle cross-term **\`+ 2ab\`** from the two corner rectangles in the area model.
`,
  },
  {
    id: "note-8-math-7",
    chapter_id: "ch-8-math-7",
    title: "Ch 7: Proportional Reasoning-1 — Ratios, Scaling & Variation",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T10:00:00Z",
    content_markdown: `# Chapter 7: Proportional Reasoning-1 (Ganita Prakash Part 1)

## 1. Ratios & Equivalent Ratios
A **ratio** compares two quantities of the **same kind and same units** using division: \`a : b = a / b\` (\`b ≠ 0\`).
- Always convert to identical units first! (e.g., \`50 cm : 2 m = 50 cm : 200 cm = 1 : 4\`).
- Multiplying or dividing both terms of a ratio by the same non-zero number yields an **equivalent ratio**.

## 2. Proportion
When two ratios are equal, \`a : b = c : d\`, the four quantities are in **proportion** (\`a : b :: c : d\`).
- **Outer terms (\`a, d\`)** are *extremes*; **inner terms (\`b, c\`)** are *means*.
- **Cross-Product Rule:** **\`a × d = b × c\`** (Product of extremes = Product of means).

## 3. Direct vs Inverse Variation
| Feature | Direct Proportion | Inverse Proportion |
| :--- | :--- | :--- |
| **Relationship** | \`x ↑\` then \`y ↑\` (same direction) | \`x ↑\` then \`y ↓\` (opposite direction) |
| **Constant Formula** | **\`x / y = k\`** (\`x₁/y₁ = x₂/y₂\`) | **\`x × y = k\`** (\`x₁y₁ = x₂y₂\`) |
| **Real-Life Examples** | Notebooks & cost, distance & time (constant speed), map scale | Workers & days to finish a job, speed & travel time |

## 4. Unitary Method & Scaling
Find the value of **1 unit** first, then multiply by the required quantity.
- *Map Scale:* If \`1 cm\` on a map represents \`25 km\`, then \`6.5 cm\` represents \`6.5 × 25 = 162.5 km\`.

## 5. Solved Examples
**Example 1 (Direct):** If 12 pens cost ₹180, find the cost of 20 pens.
- Cost of 1 pen = \`180 / 12 = ₹15\`.
- Cost of 20 pens = \`20 × 15 = ₹300\`.

**Example 2 (Inverse):** 6 pipes fill a tank in 80 minutes. How long will 10 identical pipes take?
- More pipes ⇒ less time (inverse proportion): \`x₁y₁ = x₂y₂\`.
- \`6 × 80 = 10 × t ⇒ t = 480 / 10 = 48 minutes\`.

**Example 3 (Sharing in a ratio):** Divide ₹600 between Ria and Dev in the ratio \`2 : 3\`.
- Total parts = \`2 + 3 = 5\`.
- Ria = \`(2/5) × 600 = ₹240\`; Dev = \`(3/5) × 600 = ₹360\`.

> **Exam Tip:** Before solving any variation problem, ask: *"If one doubles, does the other **double** (direct) or **halve** (inverse)?"*
`,
  },
  {
    id: "note-8-math-8",
    chapter_id: "ch-8-math-8",
    title: "Ch 8: Fractions in Disguise — Rational Numbers & Properties",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T10:10:00Z",
    content_markdown: `# Chapter 8: Fractions in Disguise (Ganita Prakash Part 2)

## 1. Rational Numbers (The Big Picture)
Any number expressible as **\`p / q\`**, where \`p, q\` are **integers** and **\`q ≠ 0\`**, is a **rational number**.
- Every natural number, whole number, integer, fraction, and terminating/recurring decimal is a rational number in disguise!
  - \`-5 = -5/1\`, \`0 = 0/1\`, \`0.75 = 3/4\`, \`1.2 = 6/5\`.

## 2. Core Properties of Rational Numbers
| Property | Addition | Subtraction | Multiplication | Division |
| :--- | :---: | :---: | :---: | :---: |
| **Closure** | Yes | Yes | Yes | No (\`÷ 0\` undefined) |
| **Commutative (\`a ○ b = b ○ a\`)** | Yes | No | Yes | No |
| **Associative** | Yes | No | Yes | No |
| **Distributive** | — | — | \`a(b + c) = ab + ac\` | — |

## 3. Identities & Inverses
- **Additive Identity:** **\`0\`** (\`a + 0 = a\`)
- **Additive Inverse (Negative):** **\`−a\`** (since \`a + (−a) = 0\`). Example: inverse of \`−4/7\` is \`4/7\`.
- **Multiplicative Identity:** **\`1\`** (\`a × 1 = a\`)
- **Multiplicative Inverse (Reciprocal):** **\`1/a\`** (for \`a ≠ 0\`). Example: reciprocal of \`−5/9\` is \`−9/5\`. (*\`0\` has no reciprocal!*)

## 4. Operations & Rational Numbers Between Two Numbers
- **Density Property:** Between any two distinct rational numbers, there are **infinitely many** rational numbers!
  - Quick method: Convert both to equivalent fractions with a larger common denominator.
  - Mean method: \`(a + b) / 2\` always lies strictly between \`a\` and \`b\`.

## 5. Solved Examples
**Example 1:** Evaluate \`(2/5) × (−3/7) − (1/14) − (3/7) × (3/5)\`.
- Group \`(−3/7)\` using commutativity & distributivity:
  \`(−3/7) × (2/5 + 3/5) − 1/14 = (−3/7) × 1 − 1/14 = −6/14 − 1/14 = −7/14 = −1/2\`.

**Example 2:** Find 3 rational numbers between \`−1/2\` and \`2/3\`.
- Common denominator \`12\`: \`−6/12\` and \`8/12\`.
- Pick any three in between: **\`−1/12, 1/12, 5/12\`**.

> **Common Mistake:** The reciprocal of a **negative** rational number stays **negative**! Reciprocal of \`−3/8\` is \`−8/3\`, **not** \`+8/3\`.
`,
  },
  {
    id: "note-8-math-9",
    chapter_id: "ch-8-math-9",
    title: "Ch 9: The Baudhāyana–Pythagoras Theorem — Complete Guide",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T10:20:00Z",
    content_markdown: `# Chapter 9: The Baudhāyana–Pythagoras Theorem (Ganita Prakash Part 2)

## 1. Historical Heritage: The Śulba Sūtras
Centuries before Pythagoras, Indian mathematician **Baudhāyana** (~800 BCE) stated in the *Baudhāyana Śulba Sūtra*:
> *"The diagonal of a rectangle produces by itself both the areas which the two sides produce separately."*

## 2. The Theorem Statement
In any **right-angled triangle** with legs **a, b** and **hypotenuse c** (the longest side, opposite the \`90°\` angle):
**\`a² + b² = c²\`**

- **Converse Theorem:** If \`a² + b² = c²\` holds for the sides of a triangle, then the triangle **is** right-angled (with the right angle opposite \`c\`).

## 3. Essential Pythagorean Triples (Memorise!)
| Primitive Triple | Scaled Multiples |
| :--- | :--- |
| **\`(3, 4, 5)\`** | \`(6, 8, 10)\`, \`(9, 12, 15)\`, \`(12, 16, 20)\`, \`(15, 20, 25)\` |
| **\`(5, 12, 13)\`** | \`(10, 24, 26)\` |
| **\`(8, 15, 17)\`** | \`(16, 30, 34)\` |
| **\`(7, 24, 25)\`** | \`(14, 48, 50)\` |

**Generator Formula:** For any integer \`m > 1\`, **\`(2m, m² − 1, m² + 1)\`** is always a Pythagorean triple!
- Put \`m = 3\`: \`(6, 8, 10)\` ✓

## 4. Key Geometry Formula Applications
- **Diagonal of a rectangle** (length \`l\`, breadth \`b\`): \`d = √(l² + b²)\`
- **Diagonal of a square** (side \`s\`): \`d = s√2\`
- **Altitude of an equilateral triangle** (side \`a\`): \`h = (√3 / 2) × a\`

## 5. Solved Examples
**Example 1:** A \`13 m\` ladder rests against a wall with its foot \`5 m\` away. How high up the wall does it reach?
- \`h² + 5² = 13² ⇒ h² = 169 − 25 = 144 ⇒ h = √144 = 12 m\`.

**Example 2:** A student walks \`8 km\` East and then \`15 km\` North. Find the shortest straight-line distance from the start.
- \`d = √(8² + 15²) = √(64 + 225) = √289 = 17 km\`.

> **Exam Tip:** Always check which side is the **hypotenuse** (longest side) *before* substituting into \`a² + b² = c²\`.
`,
  },
  {
    id: "note-8-math-10",
    chapter_id: "ch-8-math-10",
    title: "Ch 10: Proportional Reasoning-2 — Percentages, Profit/Loss, CI & Time-Work",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T10:30:00Z",
    content_markdown: `# Chapter 10: Proportional Reasoning-2 (Ganita Prakash Part 2)

## 1. Percentages & Percentage Change
- **Percent means "per hundred":** \`x% = x / 100\`.
- **% Increase / Decrease** = \`(Change / Original Value) × 100%\`.

## 2. Profit, Loss, Discount & GST
| Concept | Formula |
| :--- | :--- |
| **Profit / Loss** | \`Profit = SP − CP\` (if \`SP > CP\`) \| \`Loss = CP − SP\` (if \`CP > SP\`) |
| **Profit% / Loss%** | \`(Profit or Loss) / CP × 100%\` *(always on Cost Price!)* |
| **Discount** | \`Discount = Marked Price (MP) − SP\` |
| **Discount%** | \`(Discount / MP) × 100%\` *(always on Marked Price!)* |
| **GST / Sales Tax** | \`Final Bill = Price + (Tax% / 100) × Price\` |

## 3. Simple Interest vs Compound Interest
- **Simple Interest (SI):** Calculated only on the original principal \`P\`:
  **\`SI = (P × R × T) / 100\`**, Amount = \`P + SI\`.
- **Compound Interest (CI):** Interest earns interest each period!
  - **Compounded Annually:** **\`A = P × (1 + R / 100)ⁿ\`**
  - **Compounded Half-Yearly:** Rate becomes **\`R / 2\`**, time periods become **\`2n\`**.
  - **Compound Interest:** **\`CI = A − P\`**.

## 4. Time & Work Formula
If Person A finishes a job in \`a\` days, their **1-day work = \`1 / a\`**.
- Working together with Person B (\`b\` days): \`1-day work = (1/a) + (1/b)\`.
- Total days together = **\`(a × b) / (a + b)\`**.

## 5. Solved Examples
**Example 1 (Discount + GST):** A jacket marked at ₹2000 has a \`10%\` discount. Find the selling price.
- Discount = \`10%\` of \`2000 = ₹200\`.
- Selling Price = \`2000 − 200 = ₹1800\`.

**Example 2 (Compound Interest):** Find CI on ₹10,000 at \`10%\` p.a. for 2 years compounded annually.
- \`A = 10000 × (1 + 10/100)² = 10000 × (1.1)² = ₹12,100\`.
- \`CI = 12,100 − 10,000 = ₹2,100\`. *(Compare: SI would only be ₹2,000!)*

**Example 3 (Time & Work):** A takes 6 days and B takes 12 days. Together how long?
- \`(6 × 12) / (6 + 12) = 72 / 18 = 4 days\`.

> **Common Mistake:** Discount % is calculated on **Marked Price (MP)**, whereas Profit/Loss % is calculated on **Cost Price (CP)** — never swap them!
`,
  },
  {
    id: "note-8-math-11",
    chapter_id: "ch-8-math-11",
    title: "Ch 11: Exploring Some Geometric Themes — Symmetry, 3D Solids & Euler's Formula",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T10:40:00Z",
    content_markdown: `# Chapter 11: Exploring Some Geometric Themes (Ganita Prakash Part 2)

## 1. Line Symmetry & Rotational Symmetry
- **Line of Symmetry:** A fold line that divides a shape into two identical mirror halves.
- **Rotational Symmetry:** A figure matches itself when rotated by less than \`360°\` around a center.
  - **Order of rotation** = \`360° / (smallest angle of rotation)\`.

| Regular Shape | Lines of Symmetry | Order of Rotational Symmetry | Angle of Rotation |
| :--- | :---: | :---: | :---: |
| Equilateral Triangle | 3 | 3 | \`120°\` |
| Square | 4 | 4 | \`90°\` |
| Rectangle (non-square) | 2 | 2 | \`180°\` |
| Regular Hexagon | 6 | 6 | \`60°\` |
| Circle | Infinite | Infinite | Any angle |

## 2. Tessellations (Tiling the Plane)
Covering a flat surface completely using repeating shapes with **no gaps and no overlaps**.
- A single regular polygon tessellates only if its interior angle divides \`360°\` evenly:
  - **Equilateral triangles** (\`60° × 6 = 360°\`) ✓
  - **Squares** (\`90° × 4 = 360°\`) ✓
  - **Regular hexagons** (\`120° × 3 = 360°\`) ✓ *(honeycombs!)*
  - Regular pentagons (\`108°\`) do **not** tile alone!

## 3. Visualising 3D Solids & Euler's Formula
Every convex **polyhedron** (3D solid with flat polygonal faces) obeys **Euler's Formula**:
**\`F + V − E = 2\`** (Faces + Vertices − Edges = 2)

| Solid | Faces (F) | Vertices (V) | Edges (E) | Check \`F + V − E\` |
| :--- | :---: | :---: | :---: | :---: |
| Cube / Cuboid | 6 | 8 | 12 | \`6 + 8 − 12 = 2\` ✓ |
| Triangular Prism | 5 | 6 | 9 | \`5 + 6 − 9 = 2\` ✓ |
| Square Pyramid | 5 | 5 | 8 | \`5 + 5 − 8 = 2\` ✓ |
| Triangular Pyramid | 4 | 4 | 6 | \`4 + 4 − 6 = 2\` ✓ |

## 4. Nets & Orthogonal Views
- A **Net** is a flat 2D pattern that folds along creases to form a 3D solid (a cube has **11** distinct nets!).
- **3 Views of a 3D object:** **Top view (plan)**, **Front view (elevation)**, and **Side view**.

> **Exam Tip:** If a polyhedron has \`F = 7\` faces and \`V = 10\` vertices, apply Euler's Formula immediately: \`E = F + V − 2 = 7 + 10 − 2 = 15\` edges!
`,
  },
  {
    id: "note-8-math-12",
    chapter_id: "ch-8-math-12",
    title: "Ch 12: Tales by Dots and Lines — Graphs, Coordinates & Networks",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T10:50:00Z",
    content_markdown: `# Chapter 12: Tales by Dots and Lines (Ganita Prakash Part 2)

## 1. Coordinates & Plotting Points
Every point on a 2D plane is located by an **ordered pair \`(x, y)\`**:
- **x-coordinate (abscissa):** horizontal distance from the y-axis.
- **y-coordinate (ordinate):** vertical distance from the x-axis.
- **Origin:** **\`(0, 0)\`**, where both axes intersect.
- Any point on the **x-axis** has \`y = 0\`, e.g., \`(5, 0)\`.
- Any point on the **y-axis** has \`x = 0\`, e.g., \`(0, 4)\`.

## 2. Reading Line Graphs
A **line graph** displays data that changes continuously over time or another variable.
- **Upward sloping segment:** quantity is **increasing**.
- **Horizontal (flat) segment:** quantity is **constant** (no change — e.g., a rest stop on a distance-time graph).
- **Downward sloping segment:** quantity is **decreasing**.
- **Steeper slope:** faster rate of change!

## 3. Intro to Networks (Dots = Vertices, Lines = Edges)
A **network (graph)** models connections — like roads between cities, metro maps, or friendships:
- **Vertex (Node):** A dot representing an object/location.
- **Edge:** A line connecting two vertices.
- **Degree of a vertex:** Number of edges touching that vertex.
- **Handshaking Lemma:** Sum of all vertex degrees = **\`2 × (Number of Edges)\`** (always **even**!).

## 4. Can You Trace a Network Without Lifting Your Pencil? (Euler's Path Rule)
Count how many vertices have an **odd degree**:
- **0 odd vertices:** You can trace it completely and return to the start (**Euler circuit**).
- **2 odd vertices:** You can trace it, starting at one odd vertex and ending at the other (**Euler path**).
- **More than 2 odd vertices:** **Impossible** in a single stroke without retracing! *(Famous Königsberg Bridges puzzle!)*

## 5. Solved Example
A linear graph passes through \`(1, 3)\`, \`(2, 6)\`, and \`(3, 9)\`. Find \`y\` when \`x = 5\`.
- Pattern: \`y = 3x\` (direct proportion).
- At \`x = 5\`: \`y = 3 × 5 = 15\`.

> **Exam Tip:** \`(2, 5)\` and \`(5, 2)\` are **different** points! Always read/write the **x-coordinate first**, then the **y-coordinate**.
`,
  },
  {
    id: "note-8-math-13",
    chapter_id: "ch-8-math-13",
    title: "Ch 13: Algebra Play — Linear Equations, Factorisation & Identities",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T11:00:00Z",
    content_markdown: `# Chapter 13: Algebra Play (Ganita Prakash Part 2)

## 1. Solving Linear Equations in One Variable
An equation maintains balance — whatever you do to LHS, do to RHS!
### 4-Step Method
1. **Expand brackets** using the distributive property.
2. **Clear fractions** by multiplying every term by the LCM of denominators.
3. **Transpose** all variable terms to one side and constants to the other (flip the sign!).
4. **Isolate the variable** and **verify** by substituting back into the original equation.

## 2. Word Problem Translation Cheat Sheet
| Phrase | Algebraic Expression |
| :--- | :--- |
| "5 more than twice a number" | \`2x + 5\` |
| "7 less than a number" | \`x − 7\` |
| "Three consecutive integers" | \`x, x + 1, x + 2\` |
| "Three consecutive even/odd integers" | \`x, x + 2, x + 4\` |
| "Number obtained by reversing digits of \`10x + y\`" | \`10y + x\` |

## 3. Factorisation Techniques
Factorising is the **reverse of expansion** — writing an expression as a product of factors.
1. **Common Factor (HCF):** \`6x² + 9x = 3x(2x + 3)\`
2. **Grouping Terms:** \`ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y)\`
3. **Using Identities:**
   - \`a² + 2ab + b² = (a + b)²\`
   - \`a² − 2ab + b² = (a − b)²\`
   - \`a² − b² = (a + b)(a − b)\`
4. **Splitting the Middle Term:** For \`x² + px + q\`, find two numbers with **sum = p** and **product = q**.
   - Example: \`x² + 7x + 12 = (x + 3)(x + 4)\` (since \`3 + 4 = 7\` and \`3 × 4 = 12\`).

## 4. Solved Examples
**Example 1:** Solve \`3(x − 2) = 2x + 5\`.
- Expand: \`3x − 6 = 2x + 5\`
- Transpose: \`3x − 2x = 5 + 6 ⇒ x = 11\`.
- Check: LHS = \`3(9) = 27\`; RHS = \`2(11) + 5 = 27\` ✓

**Example 2:** Factorise \`49p² − 36\`.
- Write as difference of squares: \`(7p)² − 6² = (7p + 6)(7p − 6)\`.

**Example 3 (Age Puzzle):** Mother is 4 times as old as her daughter. After 6 years, she will be 2.5 times as old. Find present ages.
- Daughter = \`x\`, Mother = \`4x\`.
- Equation: \`4x + 6 = 2.5(x + 6) ⇒ 4x + 6 = 2.5x + 15 ⇒ 1.5x = 9 ⇒ x = 6\`.
- Present ages: **Daughter = 6 yrs, Mother = 24 yrs**.

> **Exam Tip:** Always plug your solved value of \`x\` back into the original equation — a 5-second check catches sign errors instantly!
`,
  },
  {
    id: "note-8-math-14",
    chapter_id: "ch-8-math-14",
    title: "Ch 14: Area — Polygons, Trapezium, Rhombus & Composite Figures",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-01T11:10:00Z",
    content_markdown: `# Chapter 14: Area (Ganita Prakash Part 2)

## 1. Master Area Formula Sheet
| 2D Shape | Area Formula | Perimeter |
| :--- | :--- | :--- |
| **Square** (side \`s\`) | \`s²\` | \`4s\` |
| **Rectangle** (\`l, b\`) | \`l × b\` | \`2(l + b)\` |
| **Parallelogram** (base \`b\`, height \`h\`) | **\`b × h\`** | \`2(a + b)\` |
| **Triangle** (base \`b\`, height \`h\`) | **\`½ × b × h\`** | \`a + b + c\` |
| **Circle** (radius \`r\`) | \`πr²\` | \`2πr\` |
| **Trapezium** (parallel sides \`a, b\`, height \`h\`) | **\`½ × (a + b) × h\`** | Sum of 4 sides |
| **Rhombus / Kite** (diagonals \`d₁, d₂\`) | **\`½ × d₁ × d₂\`** | \`4s\` (rhombus) |
| **General Quadrilateral** (diagonal \`d\`, heights \`h₁, h₂\`) | **\`½ × d × (h₁ + h₂)\`** | Sum of 4 sides |

## 2. How to Find Area of Any Irregular Polygon
Break the polygon into simpler non-overlapping pieces (**triangles, rectangles, and trapezia**), compute each area separately, and **add them up** (or subtract a cut-out area from a larger bounding rectangle!).

## 3. Unit Conversions (Super Important!)
- \`1 m = 100 cm\` ⇒ **\`1 m² = 10,000 cm²\`**
- \`1 cm = 10 mm\` ⇒ **\`1 cm² = 100 mm²\`**
- \`1 hectare = 10,000 m²\` (a \`100 m × 100 m\` square)
- \`1 km² = 1,000,000 m²\`

## 4. Solved Examples
**Example 1 (Trapezium):** Parallel sides are \`10 cm\` and \`14 cm\`, and perpendicular height is \`8 cm\`. Find its area.
- \`Area = ½ × (10 + 14) × 8 = ½ × 24 × 8 = 96 cm²\`.

**Example 2 (Rhombus):** Diagonals of a rhombus are \`12 cm\` and \`18 cm\`. Find its area.
- \`Area = ½ × 12 × 18 = 108 cm²\`.

**Example 3 (General Quadrilateral):** Diagonal \`d = 24 m\`, perpendicular offsets from opposite vertices are \`h₁ = 8 m\` and \`h₂ = 13 m\`.
- \`Area = ½ × 24 × (8 + 13) = 12 × 21 = 252 m²\`.

**Example 4 (Pathway around garden):** A \`20 m × 15 m\` garden has a uniform \`2 m\` wide path outside it. Find the path's area.
- Outer dimensions = \`(20 + 4) × (15 + 4) = 24 m × 19 m = 456 m²\`.
- Garden area = \`20 × 15 = 300 m²\`.
- Path area = \`456 − 300 = 156 m²\`.

> **Common Mistake:** For a **parallelogram** or **triangle**, always multiply by the **perpendicular height (\`h\`)**, *not* the slanted side! And don't forget to double the width (\`+ 2w\`) when adding a uniform border around a rectangle.
`,
  },
];
