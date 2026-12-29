import type { Chapter, Note } from "@/types/database";

const PDF_SAMPLE =
  "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

export const CLASS_9_MATHS_CHAPTERS: Chapter[] = [
  // Ganita Manjari — Part I
  {
    id: "ch-9-math-1",
    subject_id: "sub-9-math",
    chapter_number: 1,
    title: "Orienting Yourself: The Use of Coordinates",
    description:
      "Ganita Manjari Part I • Cartesian plane, quadrants, plotting ordered pairs, distance formula, midpoint formula & section formula.",
  },
  {
    id: "ch-9-math-2",
    subject_id: "sub-9-math",
    chapter_number: 2,
    title: "Introduction to Linear Polynomials",
    description:
      "Ganita Manjari Part I • Linear expressions, slope & intercept, growth/decay modelling, zeroes & straight-line graphs.",
  },
  {
    id: "ch-9-math-3",
    subject_id: "sub-9-math",
    chapter_number: 3,
    title: "The World of Numbers",
    description:
      "Ganita Manjari Part I • Rational & irrational numbers, real number line, decimal expansions, rationalising denominators & laws of exponents.",
  },
  {
    id: "ch-9-math-4",
    subject_id: "sub-9-math",
    chapter_number: 4,
    title: "Exploring Algebraic Identities",
    description:
      "Ganita Manjari Part I • Visual area models, quadratic & cubic identities, splitting the middle term & polynomial factorisation.",
  },
  {
    id: "ch-9-math-5",
    subject_id: "sub-9-math",
    chapter_number: 5,
    title: "I'm Up and Down, and Round and Round",
    description:
      "Ganita Manjari Part I • Circles: chords, perpendicular bisectors, equal chords, angles subtended by arcs & cyclic quadrilaterals.",
  },
  {
    id: "ch-9-math-6",
    subject_id: "sub-9-math",
    chapter_number: 6,
    title: "Measuring Space: Perimeter and Area",
    description:
      "Ganita Manjari Part I • Perimeter & area of triangles, quadrilaterals, circles, Heron's formula & Brahmagupta's cyclic quadrilateral formula.",
  },
  {
    id: "ch-9-math-7",
    subject_id: "sub-9-math",
    chapter_number: 7,
    title: "The Mathematics of Maybe: Introduction to Probability",
    description:
      "Ganita Manjari Part I • Experimental vs theoretical probability, sample spaces, events, complementary events & tree diagrams.",
  },
  {
    id: "ch-9-math-8",
    subject_id: "sub-9-math",
    chapter_number: 8,
    title: "Predicting What Comes Next: Sequences and Progressions",
    description:
      "Ganita Manjari Part I • Number patterns, recurrence rules, arithmetic & geometric progressions, nth term & real-life series.",
  },

  // Ganita Manjari — Part II
  {
    id: "ch-9-math-9",
    subject_id: "sub-9-math",
    chapter_number: 9,
    title: "Propositions and their Converses",
    description:
      "Ganita Manjari Part II • Mathematical statements, if–then implications, converses, counterexamples & deductive proofs.",
  },
  {
    id: "ch-9-math-10",
    subject_id: "sub-9-math",
    chapter_number: 10,
    title: "How Quantities Combine: Understanding Data",
    description:
      "Ganita Manjari Part II • Weighted averages, combining groups/mixtures, central tendency, histograms & stacked bar charts.",
  },
  {
    id: "ch-9-math-11",
    subject_id: "sub-9-math",
    chapter_number: 11,
    title: "The World of Algorithms",
    description:
      "Ganita Manjari Part II • Step-by-step computational thinking, Euclid's division algorithm, HCF computation & efficiency.",
  },
  {
    id: "ch-9-math-12",
    subject_id: "sub-9-math",
    chapter_number: 12,
    title: "Quadrilaterals",
    description:
      "Ganita Manjari Part II • Congruence criteria, parallelogram proofs, diagonal properties & the Mid-Point Theorem.",
  },
  {
    id: "ch-9-math-13",
    subject_id: "sub-9-math",
    chapter_number: 13,
    title: "Two Variables, One Line",
    description:
      "Ganita Manjari Part II • Linear equations ax + by + c = 0, infinitely many solutions, intercepts & parallel/intersecting lines.",
  },
  {
    id: "ch-9-math-14",
    subject_id: "sub-9-math",
    chapter_number: 14,
    title: "Math of Space: Surface Area and Volume",
    description:
      "Ganita Manjari Part II • Surface area & volume of cubes, cuboids, cylinders, right circular cones, spheres & hemispheres.",
  },
];

export const CLASS_9_MATHS_NOTES: Note[] = [
  {
    id: "note-9-math-1",
    chapter_id: "ch-9-math-1",
    title: "Ch 1: Orienting Yourself — Coordinates, Distance & Midpoint",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T09:00:00Z",
    content_markdown: `# Chapter 1: Orienting Yourself — The Use of Coordinates (Ganita Manjari Part I)

## 1. The Cartesian Coordinate System
Two perpendicular number lines — the horizontal **x-axis** and vertical **y-axis** — intersect at the **Origin O(0, 0)**, dividing the plane into **4 quadrants**:

| Quadrant | Sign of (x, y) | Example |
| :--- | :---: | :---: |
| **Quadrant I** | \`(+, +)\` | \`(3, 5)\` |
| **Quadrant II** | \`(−, +)\` | \`(−4, 2)\` |
| **Quadrant III** | \`(−, −)\` | \`(−2, −6)\` |
| **Quadrant IV** | \`(+, −)\` | \`(5, −3)\` |

- **Abscissa:** \`x\`-coordinate (perpendicular distance from the y-axis).
- **Ordinate:** \`y\`-coordinate (perpendicular distance from the x-axis).
- Point on **x-axis:** \`(x, 0)\` | Point on **y-axis:** \`(0, y)\`.

## 2. Core Coordinate Formulas
Let \`A(x₁, y₁)\` and \`B(x₂, y₂)\` be two points:
- **Distance Formula:** **\`AB = √[(x₂ − x₁)² + (y₂ − y₁)²]\`**
- **Distance from Origin:** **\`OP = √(x² + y²)\`**
- **Midpoint Formula:** **\`M = ((x₁ + x₂)/2 , (y₁ + y₂)/2)\`**
- **Section Formula (internal ratio \`m : n\`):**
  **\`P = ((mx₂ + nx₁)/(m + n) , (my₂ + ny₁)/(m + n))\`**

## 3. Solved Examples
**Example 1:** Find the distance between \`A(−3, 4)\` and \`B(5, −2)\`.
- \`AB = √[(5 − (−3))² + (−2 − 4)²] = √[8² + (−6)²] = √(64 + 36) = √100 = 10 units\`.

**Example 2:** Find the midpoint of \`P(2, −6)\` and \`Q(8, 4)\`.
- \`M = ((2 + 8)/2 , (−6 + 4)/2) = (5, −1)\`.

> **Exam Tip:** Always watch signs inside \`(x₂ − x₁)\` — subtracting a negative number turns into **addition**!
`,
  },
  {
    id: "note-9-math-2",
    chapter_id: "ch-9-math-2",
    title: "Ch 2: Introduction to Linear Polynomials — Slope & Graphs",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T09:10:00Z",
    content_markdown: `# Chapter 2: Introduction to Linear Polynomials (Ganita Manjari Part I)

## 1. What is a Linear Polynomial?
A polynomial of **degree 1** in one variable has the standard form:
**\`p(x) = mx + c\`** (where \`m ≠ 0\`, and \`m, c\` are real numbers).

- **\`m\` (Slope / Rate of Change):** How much \`p(x)\` increases (if \`m > 0\`) or decreases (if \`m < 0\`) for every **1-unit** increase in \`x\`.
- **\`c\` (y-intercept):** Starting value when \`x = 0\`, i.e., the point \`(0, c)\`.
- **Zero (Root) of \`p(x)\`:** Solve \`mx + c = 0 ⇒ x = −c / m\`.

## 2. Slope Between Two Points
If a line passes through \`(x₁, y₁)\` and \`(x₂, y₂)\`:
**\`m = (y₂ − y₁) / (x₂ − x₁)\`**

| Slope Sign | Graph Direction | Real-World Meaning |
| :---: | :--- | :--- |
| **\`m > 0\`** | Rises left → right | Steady growth (savings, distance) |
| **\`m < 0\`** | Falls left → right | Steady decay (draining tank, depreciation) |
| **\`m = 0\`** | Horizontal line | Constant value (no change) |

## 3. Solved Examples
**Example 1:** A taxi charges ₹50 fixed fare plus ₹12 per km. Write the linear polynomial for total fare \`F(d)\`.
- \`F(d) = 12d + 50\`.
- For \`d = 8 km\`: \`F(8) = 12(8) + 50 = ₹146\`.

**Example 2:** Find the zero of \`p(x) = 3x − 15\`.
- Set \`3x − 15 = 0 ⇒ 3x = 15 ⇒ x = 5\`.

> **Exam Tip:** Every linear polynomial has **exactly one** real zero, which is where its straight-line graph crosses the **x-axis**.
`,
  },
  {
    id: "note-9-math-3",
    chapter_id: "ch-9-math-3",
    title: "Ch 3: The World of Numbers — Real Numbers & Laws of Exponents",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T09:20:00Z",
    content_markdown: `# Chapter 3: The World of Numbers (Ganita Manjari Part I)

## 1. The Real Number System (\`ℝ\`)
Every number on the continuous **number line** is either **Rational (\`ℚ\`)** or **Irrational**.

| Category | Decimal Expansion | Examples |
| :--- | :--- | :--- |
| **Rational (\`p/q, q ≠ 0\`)** | Terminating | \`3/8 = 0.375\`, \`7/20 = 0.35\` |
| **Rational (\`p/q, q ≠ 0\`)** | Non-terminating **recurring** | \`1/3 = 0.3̄\`, \`0.27̄ = 27/99 = 3/11\` |
| **Irrational** | Non-terminating **non-recurring** | \`√2, √3, √5, π, 0.1010010001...\` |

## 2. Converting Recurring Decimals to \`p/q\`
Let \`x = 0.666...\`.
- Multiply by \`10\`: \`10x = 6.666...\`
- Subtract: \`10x − x = 6 ⇒ 9x = 6 ⇒ x = 2/3\`.

## 3. Rationalising the Denominator
Eliminate surds from the denominator using conjugates:
- \`1 / √a = √a / a\`
- \`1 / (√a + √b) = (√a − √b) / (a − b)\`
- \`1 / (√a − √b) = (√a + √b) / (a − b)\`

## 4. Laws of Exponents for Real Numbers (\`a, b > 0\`)
- \`aᵖ × aᵠ = aᵖ⁺ᵠ\`
- \`aᵖ ÷ aᵠ = aᵖ⁻ᵠ\`
- \`(aᵖ)ᵠ = aᵖᵠ\`
- \`aᵖ × bᵖ = (ab)ᵖ\`
- \`a¹/ⁿ = ⁿ√a\`, \`aᵐ/ⁿ = (ⁿ√a)ᵐ\`

## 5. Solved Example
Rationalise \`1 / (√7 − √5)\`:
- Multiply top & bottom by \`(√7 + √5)\`:
  \`(√7 + √5) / (7 − 5) = (√7 + √5) / 2\`.

> **Common Mistake:** \`π\` is **irrational**, while \`22/7\` is only a *rational approximation* of \`π\`!
`,
  },
  {
    id: "note-9-math-4",
    chapter_id: "ch-9-math-4",
    title: "Ch 4: Exploring Algebraic Identities — Factorisation Master Sheet",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T09:30:00Z",
    content_markdown: `# Chapter 4: Exploring Algebraic Identities (Ganita Manjari Part I)

## 1. All 8 Standard Algebraic Identities
| # | Identity | Expansion / Factored Form |
| :-: | :--- | :--- |
| 1 | \`(a + b)²\` | \`a² + 2ab + b²\` |
| 2 | \`(a − b)²\` | \`a² − 2ab + b²\` |
| 3 | \`a² − b²\` | \`(a + b)(a − b)\` |
| 4 | \`(x + a)(x + b)\` | \`x² + (a + b)x + ab\` |
| 5 | \`(a + b + c)²\` | \`a² + b² + c² + 2ab + 2bc + 2ca\` |
| 6 | \`(a + b)³\` | \`a³ + b³ + 3ab(a + b)\` |
| 7 | \`(a − b)³\` | \`a³ − b³ − 3ab(a − b)\` |
| 8 | \`a³ + b³ + c³ − 3abc\` | \`(a + b + c)(a² + b² + c² − ab − bc − ca)\` |

**Bonus Conditional Identity:** If **\`a + b + c = 0\`**, then **\`a³ + b³ + c³ = 3abc\`**!

## 2. Sum & Difference of Cubes
- \`a³ + b³ = (a + b)(a² − ab + b²)\`
- \`a³ − b³ = (a − b)(a² + ab + b²)\`

## 3. Splitting the Middle Term (\`ax² + bx + c\`)
1. Find two integers \`p, q\` such that **\`p + q = b\`** and **\`p × q = a × c\`**.
2. Rewrite \`bx = px + qx\` and factor by grouping.

## 4. Solved Examples
**Example 1:** Factorise \`6x² + 17x + 5\`.
- \`ac = 30\`, \`b = 17\` ⇒ choose \`p = 15, q = 2\` (\`15 × 2 = 30, 15 + 2 = 17\`).
- \`6x² + 15x + 2x + 5 = 3x(2x + 5) + 1(2x + 5) = (3x + 1)(2x + 5)\`.

**Example 2:** Evaluate \`(−12)³ + 7³ + 5³\` without cubing!
- Notice \`−12 + 7 + 5 = 0\`.
- By conditional identity: \`3(−12)(7)(5) = −1260\`.

> **Exam Tip:** Sign check for \`a³ ± b³\`: use **SOAP** — **S**ame sign, **O**pposite sign, **A**lways **P**ositive!
`,
  },
  {
    id: "note-9-math-5",
    chapter_id: "ch-9-math-5",
    title: "Ch 5: Circles — Chords, Arcs & Cyclic Quadrilaterals",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T09:40:00Z",
    content_markdown: `# Chapter 5: I'm Up and Down, and Round and Round — Circles (Ganita Manjari Part I)

## 1. Fundamental Circle Theorems
1. **Equal Chords & Angles:** Equal chords subtend **equal angles** at the centre (and conversely).
2. **Perpendicular from Centre:** A perpendicular from the centre of a circle to a chord **bisects** the chord (and conversely).
3. **Distance from Centre:** Equal chords are **equidistant** from the centre (and conversely).
4. **Angle at Centre Theorem:** The angle subtended by an arc at the centre is **double** the angle subtended by it at any point on the remaining part of the circle:
   **\`∠AOB = 2 × ∠ACB\`**
5. **Same Segment:** Angles in the same segment of a circle are **equal**.
6. **Angle in a Semicircle:** Always **\`90°\`**!

## 2. Cyclic Quadrilaterals
A quadrilateral whose **all 4 vertices lie on a circle** is called a **cyclic quadrilateral**.
- **Key Theorem:** The sum of either pair of opposite angles is **\`180°\`** (supplementary):
  **\`∠A + ∠C = 180°\`** and **\`∠B + ∠D = 180°\`**.
- **Exterior Angle Property:** The exterior angle of a cyclic quadrilateral equals the interior opposite angle.

## 3. Solved Examples
**Example 1:** A chord of length \`24 cm\` is \`5 cm\` from the centre of a circle. Find the radius.
- Perpendicular bisects the chord: half-chord = \`12 cm\`.
- By Pythagoras: \`r = √(12² + 5²) = √169 = 13 cm\`.

**Example 2:** In a cyclic quadrilateral \`ABCD\`, \`∠A = 72°\`. Find \`∠C\`.
- \`∠C = 180° − 72° = 108°\`.

> **Exam Tip:** Remember the semicircle shortcut — whenever a diameter \`AB\` forms triangle \`ABC\` with \`C\` on the circle, immediately mark **\`∠C = 90°\`**.
`,
  },
  {
    id: "note-9-math-6",
    chapter_id: "ch-9-math-6",
    title: "Ch 6: Measuring Space — Heron's & Brahmagupta's Formulas",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T09:50:00Z",
    content_markdown: `# Chapter 6: Measuring Space — Perimeter and Area (Ganita Manjari Part I)

## 1. Standard Area Formulas
- **Triangle:** \`½ × base × height\`
- **Equilateral Triangle (side \`a\`):** \`(√3 / 4) × a²\`
- **Circle (radius \`r\`):** Area = \`πr²\`, Circumference = \`2πr\`

## 2. Heron's Formula (Any Triangle with Sides \`a, b, c\`)
1. Find **semi-perimeter:** **\`s = (a + b + c) / 2\`**
2. Calculate **Area:** **\`Area = √[s(s − a)(s − b)(s − c)]\`**

## 3. Brahmagupta's Formula (Cyclic Quadrilateral)
For a **cyclic quadrilateral** with sides \`a, b, c, d\`:
- Semi-perimeter: **\`s = (a + b + c + d) / 2\`**
- **\`Area = √[(s − a)(s − b)(s − c)(s − d)]\`**
*(Notice: putting \`d = 0\` collapses a quadrilateral into a triangle and gives Heron's formula!)*

## 4. Solved Example
Find the area of a triangle with sides \`13 cm, 14 cm, 15 cm\`.
- \`s = (13 + 14 + 15) / 2 = 21 cm\`.
- \`Area = √[21 × (21 − 13) × (21 − 14) × (21 − 15)] = √(21 × 8 × 7 × 6)\`.
- Factor cleanly: \`√[(3×7) × (2³) × 7 × (2×3)] = √(2⁴ × 3² × 7²) = 4 × 3 × 7 = 84 cm²\`.

> **Calculation Hack:** Never multiply \`21 × 8 × 7 × 6\` into a huge number! Prime-factorise inside the square root and pull out pairs.
`,
  },
  {
    id: "note-9-math-7",
    chapter_id: "ch-9-math-7",
    title: "Ch 7: The Mathematics of Maybe — Probability Fundamentals",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T10:00:00Z",
    content_markdown: `# Chapter 7: The Mathematics of Maybe — Probability (Ganita Manjari Part I)

## 1. Key Definitions
- **Experiment:** An action with observable outcomes (tossing a coin, rolling a die).
- **Sample Space (\`S\`):** Set of *all* possible outcomes.
- **Event (\`E\`):** A subset of the sample space.

## 2. Theoretical vs Experimental Probability
- **Theoretical Probability (equally likely outcomes):**
  **\`P(E) = (Favourable outcomes) / (Total outcomes)\`**
- **Experimental (Empirical) Probability:**
  **\`P(E) = (Trials where E occurred) / (Total trials)\`**

## 3. Core Rules of Probability
1. **Range:** **\`0 ≤ P(E) ≤ 1\`**
2. **Impossible event:** \`P(E) = 0\` | **Sure (certain) event:** \`P(E) = 1\`
3. **Complement Rule:** **\`P(not E) = 1 − P(E)\`**
4. **Sum of all elementary probabilities** in a sample space = **\`1\`**.

## 4. Quick Sample Spaces (Memorise!)
| Experiment | Total Outcomes |
| :--- | :---: |
| 1 Coin | \`2\` (\`H, T\`) |
| 2 Coins | \`4\` (\`HH, HT, TH, TT\`) |
| 1 Fair Die | \`6\` (\`1, 2, 3, 4, 5, 6\`) |
| 2 Fair Dice | \`36\` ordered pairs |
| Standard Deck of Cards | \`52\` (4 suits × 13; 26 red, 26 black; 12 face cards) |

## 5. Solved Example
Two coins are tossed. Find the probability of getting **at least one head**.
- Sample space: \`{HH, HT, TH, TT}\` (4 outcomes).
- Using complement: \`P(at least one H) = 1 − P(TT) = 1 − 1/4 = 3/4\`.

> **Exam Tip:** Phrases like *"at least one"* are fastest solved with the **complement rule**: \`1 − P(none)\`!
`,
  },
  {
    id: "note-9-math-8",
    chapter_id: "ch-9-math-8",
    title: "Ch 8: Sequences and Progressions — Patterns, AP & GP Basics",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T10:10:00Z",
    content_markdown: `# Chapter 8: Predicting What Comes Next — Sequences & Progressions (Ganita Manjari Part I)

## 1. Arithmetic Progression (AP)
A sequence where the **difference \`d\`** between consecutive terms stays constant: \`a, a+d, a+2d, ...\`.
- **Common difference:** \`d = aₙ − aₙ₋₁\`
- **nth term:** **\`aₙ = a + (n − 1)d\`**
- **Sum of first \`n\` terms:** **\`Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)\`**

## 2. Geometric Progression (GP)
A sequence where the **ratio \`r\`** between consecutive terms stays constant: \`a, ar, ar², ...\`.
- **Common ratio:** \`r = aₙ / aₙ₋₁\`
- **nth term:** **\`aₙ = a × rⁿ⁻¹\`**

## 3. Famous Pattern Sequences
- **Triangular numbers:** \`1, 3, 6, 10, 15, ...\` → \`Tₙ = n(n + 1) / 2\`
- **Square numbers:** \`1, 4, 9, 16, 25, ...\` → \`n²\`
- **Fibonacci (Virahāṅka) numbers:** \`1, 1, 2, 3, 5, 8, 13, ...\` → \`Fₙ = Fₙ₋₁ + Fₙ₋₂\`

## 4. Solved Example
Find the 15th term of the AP: \`5, 9, 13, 17, ...\`.
- \`a = 5, d = 9 − 5 = 4, n = 15\`.
- \`a₁₅ = 5 + (15 − 1)(4) = 5 + 56 = 61\`.

> **Exam Tip:** Always check differences **first** (for AP); if differences aren't constant, check **ratios** (for GP) or **second differences**!
`,
  },
  {
    id: "note-9-math-9",
    chapter_id: "ch-9-math-9",
    title: "Ch 9: Propositions and their Converses — Logical Proof Skills",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T10:20:00Z",
    content_markdown: `# Chapter 9: Propositions and their Converses (Ganita Manjari Part II)

## 1. Statements, Hypotheses & Conclusions
An **if–then proposition** has the form: **If \`P\`, then \`Q\`** (\`P ⇒ Q\`).
- **\`P\`:** Hypothesis (Given)
- **\`Q\`:** Conclusion (To prove)
- **Converse:** **If \`Q\`, then \`P\`** (\`Q ⇒ P\`) — *swapping hypothesis and conclusion!*

## 2. True Statement ≠ True Converse!
| Statement (\`P ⇒ Q\`) | Converse (\`Q ⇒ P\`) | Converse True? |
| :--- | :--- | :---: |
| If \`x = 5\`, then \`x² = 25\`. | If \`x² = 25\`, then \`x = 5\`. | **False** (counterexample: \`x = −5\`) |
| If a figure is a square, it has 4 right angles. | If it has 4 right angles, it is a square. | **False** (counterexample: rectangle) |
| If a triangle has equal sides, it has equal angles. | If a triangle has equal angles, it has equal sides. | **True** (If and only if!) |

- **If and only if (iff, \`P ⇔ Q\`):** Used when **both** a statement and its converse are true.

## 3. Disproving via Counterexample
- To **prove** a general statement, give a deductive argument covering *all* cases.
- To **disprove** a false statement, **one single counterexample** is completely sufficient!

> **Exam Tip:** In geometry proofs, clearly separate **Given**, **To Prove**, **Construction** (if any), and **Proof** (with theorem reason beside every step).
`,
  },
  {
    id: "note-9-math-10",
    chapter_id: "ch-9-math-10",
    title: "Ch 10: How Quantities Combine — Weighted Averages & Data Charts",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T10:30:00Z",
    content_markdown: `# Chapter 10: How Quantities Combine — Understanding Data (Ganita Manjari Part II)

## 1. Simple Mean vs Weighted (Combined) Mean
When combining two groups with different sizes, **never** just average their averages!
- **Combined / Weighted Mean:**
  **\`x̄ = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂)\`**
- General form with frequencies/weights \`wᵢ\`:
  **\`x̄ = (Σ wᵢxᵢ) / (Σ wᵢ)\`**

## 2. Central Tendency Snapshot
- **Mean:** Arithmetic average (\`Sum / Count\`) — sensitive to extreme outliers.
- **Median:** Middle value when data is sorted in ascending order — resistant to outliers.
- **Mode:** Most frequently occurring value.

## 3. Choosing the Right Chart
| Data Type | Best Visual |
| :--- | :--- |
| Comparing categories | **Bar Graph** (bars separated by gaps) |
| Parts of a whole across categories | **Stacked Bar Chart** |
| Continuous class intervals (grouped data) | **Histogram** (touching bars; area ∝ frequency) |
| Shape/trend of continuous distribution | **Frequency Polygon** |

## 4. Solved Example
Class 9A has **20 students** with mean score \`70\`. Class 9B has **30 students** with mean score \`80\`. Find the combined mean.
- Combined mean = \`(20 × 70 + 30 × 80) / (20 + 30) = (1400 + 2400) / 50 = 3800 / 50 = 76\`.
*(Notice it's pulled closer to \`80\` because Class 9B is larger!)*

> **Exam Tip:** A histogram's bars **touch** with no gaps. If class widths are unequal, adjust bar height using **Frequency Density = Frequency / Class Width**.
`,
  },
  {
    id: "note-9-math-11",
    chapter_id: "ch-9-math-11",
    title: "Ch 11: The World of Algorithms — Division & Euclid's HCF",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T10:40:00Z",
    content_markdown: `# Chapter 11: The World of Algorithms (Ganita Manjari Part II)

## 1. What is an Algorithm?
An **algorithm** is a finite, unambiguous, step-by-step procedure that takes an input and always terminates with the correct output.

## 2. Division Algorithm
For any integers \`a\` (dividend) and \`b > 0\` (divisor), there exist **unique** integers \`q\` (quotient) and \`r\` (remainder) such that:
**\`a = bq + r\`**, where **\`0 ≤ r < b\`**.

## 3. Euclid's Algorithm for HCF (GCD)
Key insight: **\`HCF(a, b) = HCF(b, a mod b)\`**
1. Divide the larger number \`a\` by the smaller number \`b\` to find remainder \`r\`.
2. Replace \`(a, b)\` with \`(b, r)\`.
3. Repeat until remainder \`r = 0\`. The last **non-zero divisor** is the HCF!

## 4. Solved Example
Find **\`HCF(455, 42)\`** using Euclid's Algorithm:
- Step 1: \`455 = 42 × 10 + 35\`
- Step 2: \`42 = 35 × 1 + 7\`
- Step 3: \`35 = 7 × 5 + 0\`
- Remainder is \`0\`, last divisor = **\`7\`**. So **\`HCF(455, 42) = 7\`**!

> **Olympiad Tip:** Euclid's algorithm is dramatically faster than prime factorisation for huge numbers — even 100-digit integers take only a few hundred divisions!
`,
  },
  {
    id: "note-9-math-12",
    chapter_id: "ch-9-math-12",
    title: "Ch 12: Quadrilaterals — Parallelogram Proofs & Mid-Point Theorem",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T10:50:00Z",
    content_markdown: `# Chapter 12: Quadrilaterals (Ganita Manjari Part II)

## 1. Key Parallelogram Theorems (Board Favourite!)
1. A **diagonal** of a parallelogram divides it into **two congruent triangles**.
2. Opposite sides are equal (**and conversely**).
3. Opposite angles are equal (**and conversely**).
4. Diagonals **bisect** each other (**and conversely**).
5. A quadrilateral is a parallelogram if **one pair** of opposite sides is **both equal and parallel**.

## 2. The Mid-Point Theorem
> The line segment joining the **mid-points** of two sides of a triangle is **parallel** to the third side and equal to **half** its length.

If \`D\` is the midpoint of \`AB\` and \`E\` is the midpoint of \`AC\`:
- **\`DE ∥ BC\`**
- **\`DE = ½ × BC\`**

- **Converse:** A line drawn through the mid-point of one side of a triangle, parallel to another side, **bisects** the third side.

## 3. Solved Example
In \`△ABC\`, \`D, E, F\` are midpoints of \`AB, BC, CA\`. If perimeter of \`△ABC = 48 cm\`, find perimeter of \`△DEF\`.
- By Mid-Point Theorem, each side of \`△DEF\` is half the opposite side of \`△ABC\`.
- Perimeter of \`△DEF = ½ × 48 = 24 cm\`.

> **Exam Tip:** Joining the midpoints of the four sides of **any** quadrilateral always forms a **parallelogram** (Varignon's Theorem — proven directly with the Mid-Point Theorem!).
`,
  },
  {
    id: "note-9-math-13",
    chapter_id: "ch-9-math-13",
    title: "Ch 13: Two Variables, One Line — Linear Equations in x & y",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T11:00:00Z",
    content_markdown: `# Chapter 13: Two Variables, One Line (Ganita Manjari Part II)

## 1. Standard Form
A linear equation in two variables \`x\` and \`y\` is written as:
**\`ax + by + c = 0\`**, where \`a, b, c\` are real numbers and \`a, b\` are not both zero.

- Every linear equation in two variables has **infinitely many solutions**, each represented as an ordered pair \`(x, y)\`.
- Plotting all solutions forms a **straight line**!

## 2. Special Horizontal & Vertical Lines
- **\`y = k\`:** Line **parallel to the x-axis** at distance \`|k|\`. (\`y = 0\` is the x-axis itself!)
- **\`x = k\`:** Line **parallel to the y-axis** at distance \`|k|\`. (\`x = 0\` is the y-axis itself!)
- **\`y = mx\`:** Always passes through the **Origin \`(0, 0)\`**.

## 3. Finding Intercepts Fast
- **x-intercept:** Put \`y = 0\` and solve for \`x\`.
- **y-intercept:** Put \`x = 0\` and solve for \`y\`.
- Connect those two points with a ruler (plus a 3rd check point!) to plot cleanly.

## 4. Solved Example
Find 3 solutions for \`2x + y = 7\`:
- \`x = 0 ⇒ y = 7\` → **\`(0, 7)\`**
- \`x = 2 ⇒ y = 3\` → **\`(2, 3)\`**
- \`x = 3 ⇒ y = 1\` → **\`(3, 1)\`**

> **Exam Tip:** Always calculate a **third point** when drawing a straight line — if all three line up perfectly with a ruler, you know your arithmetic is 100% correct!
`,
  },
  {
    id: "note-9-math-14",
    chapter_id: "ch-9-math-14",
    title: "Ch 14: Surface Area and Volume — Complete 3D Formula Sheet",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-05T11:10:00Z",
    content_markdown: `# Chapter 14: Math of Space — Surface Area and Volume (Ganita Manjari Part II)

## 1. Master 3D Mensuration Table
| Solid | Curved / Lateral Surface Area | Total Surface Area | Volume |
| :--- | :--- | :--- | :--- |
| **Cube** (edge \`a\`) | \`4a²\` | \`6a²\` | **\`a³\`** |
| **Cuboid** (\`l, b, h\`) | \`2h(l + b)\` | \`2(lb + bh + hl)\` | **\`l × b × h\`** |
| **Cylinder** (\`r, h\`) | \`2πrh\` | \`2πr(r + h)\` | **\`πr²h\`** |
| **Cone** (\`r, h, l\`) | **\`πrl\`** | **\`πr(r + l)\`** | **\`⅓ πr²h\`** |
| **Sphere** (\`r\`) | \`4πr²\` | \`4πr²\` | **\`⁴⁄₃ πr³\`** |
| **Hemisphere** (\`r\`) | \`2πr²\` | **\`3πr²\`** | **\`⅔ πr³\`** |

- **Cone slant height:** **\`l = √(r² + h²)\`**
- **Capacity conversions:** \`1 m³ = 1000 litres\`, \`1 litre = 1000 cm³\`.

## 2. Solved Examples
**Example 1 (Cone):** A conical tent has radius \`7 m\` and height \`24 m\`. Find its CSA and volume.
- Slant height \`l = √(7² + 24²) = √625 = 25 m\`.
- \`CSA = πrl = (22/7) × 7 × 25 = 550 m²\`.
- \`Volume = ⅓ × (22/7) × 7 × 7 × 24 = 1232 m³\`.

**Example 2 (Hemisphere):** Find the TSA of a solid hemisphere of radius \`10 cm\` (\`π = 3.14\`).
- Solid hemisphere has curved top **plus** flat circular base: \`TSA = 3πr² = 3 × 3.14 × 100 = 942 cm²\`.

> **Common Mistake:** Use **\`πrl\`** (with *slant height* \`l\`) for a cone's surface area, and **\`⅓πr²h\`** (with *vertical height* \`h\`) for its volume — never mix up \`h\` and \`l\`!
`,
  },
];
