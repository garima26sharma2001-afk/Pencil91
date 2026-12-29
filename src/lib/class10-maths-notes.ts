import type { Chapter, Note } from "@/types/database";

const PDF_SAMPLE =
  "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

export const CLASS_10_MATHS_CHAPTERS: Chapter[] = [
  {
    id: "ch-10-math-1",
    subject_id: "sub-10-math",
    chapter_number: 1,
    title: "Real Numbers",
    description:
      "Fundamental Theorem of Arithmetic, prime factorisation, HCF & LCM golden identity, and formal proofs of irrationality (√2, √3, √5).",
  },
  {
    id: "ch-10-math-2",
    subject_id: "sub-10-math",
    chapter_number: 2,
    title: "Polynomials",
    description:
      "Geometrical meaning of zeroes, linear/quadratic/cubic graphs, and relationship between zeroes and coefficients.",
  },
  {
    id: "ch-10-math-3",
    subject_id: "sub-10-math",
    chapter_number: 3,
    title: "Pair of Linear Equations in Two Variables",
    description:
      "Graphical consistency conditions, substitution method, elimination method, and board-style word problems.",
  },
  {
    id: "ch-10-math-4",
    subject_id: "sub-10-math",
    chapter_number: 4,
    title: "Quadratic Equations",
    description:
      "Factorisation, quadratic formula, discriminant & nature of roots, and real-world speed/area/age word problems.",
  },
  {
    id: "ch-10-math-5",
    subject_id: "sub-10-math",
    chapter_number: 5,
    title: "Arithmetic Progressions",
    description:
      "Common difference, nth term formula, nth term from the end, sum of first n terms, and standard selection tricks.",
  },
  {
    id: "ch-10-math-6",
    subject_id: "sub-10-math",
    chapter_number: 6,
    title: "Coordinate Geometry",
    description:
      "Distance formula, collinearity & triangle/quadrilateral checks, section formula, and midpoint applications.",
  },
  {
    id: "ch-10-math-7",
    subject_id: "sub-10-math",
    chapter_number: 7,
    title: "Triangles",
    description:
      "Basic Proportionality Theorem (Thales), converse of BPT, and AA / SSS / SAS similarity criteria with proofs.",
  },
  {
    id: "ch-10-math-8",
    subject_id: "sub-10-math",
    chapter_number: 8,
    title: "Circles",
    description:
      "Tangent-radius perpendicularity theorem, equal tangents from an external point, and cyclic tangent proofs.",
  },
  {
    id: "ch-10-math-9",
    subject_id: "sub-10-math",
    chapter_number: 9,
    title: "Introduction to Trigonometry",
    description:
      "Six trigonometric ratios, standard values (0°–90°), reciprocal & quotient relations, and 3 Pythagorean identities.",
  },
  {
    id: "ch-10-math-10",
    subject_id: "sub-10-math",
    chapter_number: 10,
    title: "Some Applications of Trigonometry",
    description:
      "Line of sight, angle of elevation vs depression, and heights & distances problems using √3 and √2.",
  },
  {
    id: "ch-10-math-11",
    subject_id: "sub-10-math",
    chapter_number: 11,
    title: "Areas Related to Circles",
    description:
      "Arc length, area of minor & major sectors, area of segments, clock-hand angles & shaded-region problems.",
  },
  {
    id: "ch-10-math-12",
    subject_id: "sub-10-math",
    chapter_number: 12,
    title: "Surface Areas and Volumes",
    description:
      "Combinations of solids (toys, capsules, tents, cavities), TSA vs CSA care & exact volume calculations.",
  },
  {
    id: "ch-10-math-13",
    subject_id: "sub-10-math",
    chapter_number: 13,
    title: "Statistics",
    description:
      "Grouped mean (Direct, Assumed Mean & Step-Deviation), grouped median, grouped mode & empirical relation.",
  },
  {
    id: "ch-10-math-14",
    subject_id: "sub-10-math",
    chapter_number: 14,
    title: "Probability",
    description:
      "Classical probability, playing cards, dice sums, coin combinations, leap-year puzzles & complementary events.",
  },
];

export const CLASS_10_MATHS_NOTES: Note[] = [
  {
    id: "note-10-math-1",
    chapter_id: "ch-10-math-1",
    title: "Ch 1: Real Numbers — Complete Board Formula & Proof Guide",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T09:00:00Z",
    content_markdown: `# Chapter 1: Real Numbers (Class 10 — New NCERT)

## 1. Fundamental Theorem of Arithmetic
> Every composite number can be expressed (factorised) as a product of primes, and this factorisation is **unique**, apart from the order in which the prime factors occur.

- **HCF(a, b):** Product of the **smallest** power of each **common** prime factor.
- **LCM(a, b):** Product of the **greatest** power of **each** prime factor involved.
- **Golden Identity (2 positive integers only):** **\`HCF(a, b) × LCM(a, b) = a × b\`**
  *(Does NOT hold for 3 integers \`a, b, c\`!)*

## 2. Standard 3-Mark Proof Template: Prove \`√5\` is Irrational
1. Assume to the contrary that \`√5\` is rational: \`√5 = a / b\` where \`a, b\` are **coprime integers** and \`b ≠ 0\`.
2. Squaring both sides: \`5b² = a²\` ⇒ \`5\` divides \`a²\` ⇒ by theorem, **\`5\` divides \`a\`**.
3. Write \`a = 5c\` for some integer \`c\`. Substitute: \`5b² = 25c² ⇒ b² = 5c²\`.
4. Thus \`5\` divides \`b²\` ⇒ **\`5\` divides \`b\`**.
5. So \`a\` and \`b\` share \`5\` as a common factor, **contradicting** that they are coprime.
6. Therefore, **\`√5\` is irrational**.

## 3. Olympiad & Board Twist
- **Can \`6ⁿ\` end with digit \`0\`?** To end in \`0\`, prime factors must include both \`2\` and \`5\`. Since \`6ⁿ = 2ⁿ × 3ⁿ\` has no factor \`5\`, it can **never** end with \`0\`.

> **Board Tip:** Always explicitly mention *"a and b are coprime integers, b ≠ 0"* in the very first line of irrationality proofs to get full marks!
`,
  },
  {
    id: "note-10-math-2",
    chapter_id: "ch-10-math-2",
    title: "Ch 2: Polynomials — Zeroes, Graphs & Coefficient Relations",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T09:10:00Z",
    content_markdown: `# Chapter 2: Polynomials (Class 10 — New NCERT)

## 1. Geometrical Meaning of Zeroes
The **number of zeroes** of \`y = p(x)\` equals the number of times its graph **intersects the x-axis**.
- **Linear** (\`deg 1\`): straight line → at most **1** zero.
- **Quadratic** (\`deg 2\`): **parabola** (opens up if \`a > 0\`, down if \`a < 0\`) → at most **2** zeroes.

## 2. Zeroes & Coefficients of Quadratic \`p(x) = ax² + bx + c\`
If \`α\` and \`β\` are zeroes:
- **Sum of zeroes:** **\`α + β = −b / a\`**
- **Product of zeroes:** **\`αβ = c / a\`**
- **Forming a quadratic from zeroes:** **\`p(x) = k[x² − (α + β)x + αβ]\`**

## 3. Super Useful Symmetric Identities
- \`α² + β² = (α + β)² − 2αβ\`
- \`1/α + 1/β = (α + β) / (αβ)\`
- \`(α − β)² = (α + β)² − 4αβ\`

## 4. Solved Example
Find the quadratic polynomial whose zeroes have sum \`−3\` and product \`2\`.
- \`p(x) = k[x² − (−3)x + 2] = x² + 3x + 2\` (taking \`k = 1\`).

> **Exam Tip:** If a graph merely *touches* the x-axis at 1 point (repeated root), it counts as **1 distinct real zero** in CBSE MCQs.
`,
  },
  {
    id: "note-10-math-3",
    chapter_id: "ch-10-math-3",
    title: "Ch 3: Pair of Linear Equations — Consistency & Solving Methods",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T09:20:00Z",
    content_markdown: `# Chapter 3: Pair of Linear Equations in Two Variables (Class 10)

For the pair **\`a₁x + b₁y + c₁ = 0\`** and **\`a₂x + b₂y + c₂ = 0\`**:

## 1. Consistency & Graphical Nature Table (Must Memorise!)
| Ratio Comparison | Graph | Number of Solutions | System Type |
| :--- | :--- | :--- | :--- |
| **\`a₁/a₂ ≠ b₁/b₂\`** | Intersecting lines | **Exactly 1 (Unique)** | Consistent |
| **\`a₁/a₂ = b₁/b₂ = c₁/c₂\`** | Coincident (same) line | **Infinitely many** | Dependent & Consistent |
| **\`a₁/a₂ = b₁/b₂ ≠ c₁/c₂\`** | Parallel lines | **No solution** | **Inconsistent** |

## 2. Two Algebraic Solving Methods
1. **Substitution Method:** Express one variable (say \`y\`) from Eq. 1, substitute into Eq. 2, solve, then back-substitute.
2. **Elimination Method:** Multiply equations so coefficients of \`x\` or \`y\` match, then **add** (opposite signs) or **subtract** (same signs) to eliminate it.

## 3. Solved Example
Find \`k\` so that \`kx + 3y = 6\` and \`4x + 6y = 12\` have **infinitely many solutions**.
- Condition: \`k/4 = 3/6 = 6/12 = 1/2 ⇒ k = 2\`.

> **Board Tip:** Always bring constants to the **same side** before extracting \`c₁\` and \`c₂\` to avoid sign mistakes!
`,
  },
  {
    id: "note-10-math-4",
    chapter_id: "ch-10-math-4",
    title: "Ch 4: Quadratic Equations — Formula, Discriminant & Nature of Roots",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T09:30:00Z",
    content_markdown: `# Chapter 4: Quadratic Equations (Class 10 — New NCERT)

Standard form: **\`ax² + bx + c = 0\`** (\`a ≠ 0\`).

## 1. Quadratic Formula (Shrīdharāchārya Rule)
**\`x = [−b ± √(b² − 4ac)] / (2a)\`**

## 2. Discriminant (\`D = b² − 4ac\`) & Nature of Roots
| Discriminant Value | Nature of Roots |
| :--- | :--- |
| **\`D > 0\`** | **Two distinct real roots** |
| **\`D = 0\`** | **Two equal real roots** (\`x = −b / 2a\`) |
| **\`D < 0\`** | **No real roots** |

## 3. Solved Examples
**Example 1:** Find \`k\` if \`2x² + kx + 3 = 0\` has two **equal** real roots.
- Set \`D = 0\`: \`k² − 4(2)(3) = 0 ⇒ k² = 24 ⇒ k = ±√24 = ±2√6\`.

**Example 2:** Solve \`x² − 5x + 6 = 0\` by factorisation.
- Split middle term: \`(x − 2)(x − 3) = 0 ⇒ x = 2\` or \`x = 3\`.

> **Common Mistake:** Don't forget the **\`±\`** sign when solving \`k² = 24\`! Missing the negative root loses half a mark in Boards.
`,
  },
  {
    id: "note-10-math-5",
    chapter_id: "ch-10-math-5",
    title: "Ch 5: Arithmetic Progressions — nth Term & Sum Formulas",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T09:40:00Z",
    content_markdown: `# Chapter 5: Arithmetic Progressions (Class 10 — New NCERT)

## 1. Essential AP Formulas
Let \`a\` = first term, \`d\` = common difference, \`n\` = number of terms, \`l\` = last term:
- **nth term from start:** **\`aₙ = a + (n − 1)d\`**
- **nth term from the end:** **\`l − (n − 1)d\`**
- **Sum of first \`n\` terms:**
  - **\`Sₙ = (n/2)[2a + (n − 1)d]\`**
  - **\`Sₙ = (n/2)(a + l)\`**
- **Term from Sum formula:** **\`aₙ = Sₙ − Sₙ₋₁\`** (and \`a₁ = S₁\`).
- **Sum of first \`n\` positive integers:** \`n(n + 1) / 2\`.

## 2. Smart Selection Tricks
- **3 terms in AP:** \`a − d, a, a + d\` *(sum = \`3a\` immediately!)*
- **4 terms in AP:** \`a − 3d, a − d, a + d, a + 3d\`

## 3. Solved Example
Find the sum of all two-digit multiples of \`7\`.
- AP: \`14, 21, 28, ..., 98\` (\`a = 14, d = 7, l = 98\`).
- \`98 = 14 + (n − 1)7 ⇒ n − 1 = 12 ⇒ n = 13\`.
- \`S₁₃ = (13/2)(14 + 98) = 13 × 56 = 728\`.

> **Board Tip:** If you get a negative or fractional value for \`n\`, the number is **NOT** a term of that AP (since \`n\` must be a positive integer!).
`,
  },
  {
    id: "note-10-math-6",
    chapter_id: "ch-10-math-6",
    title: "Ch 6: Coordinate Geometry — Distance, Section & Midpoint",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T09:50:00Z",
    content_markdown: `# Chapter 6: Coordinate Geometry (Class 10 — New NCERT)

## 1. Master Formula List
Given \`A(x₁, y₁)\` and \`B(x₂, y₂)\`:
- **Distance:** **\`AB = √[(x₂ − x₁)² + (y₂ − y₁)²]\`**
- **Section Formula (internal ratio \`m₁ : m₂\`):**
  **\`P(x, y) = ((m₁x₂ + m₂x₁)/(m₁ + m₂) , (m₁y₂ + m₂y₁)/(m₁ + m₂))\`**
- **Midpoint Formula (\`1 : 1\`):** **\`M = ((x₁ + x₂)/2 , (y₁ + y₂)/2)\`**
- **Ratio trick:** When finding an unknown ratio, always assume **\`k : 1\`** — only one variable to solve!

## 2. Geometry Proof Checks Using Distance Formula
- **Collinear points \`A, B, C\`:** Sum of two shorter distances = longest distance (e.g., \`AB + BC = AC\`).
- **Parallelogram:** Diagonals share the **same midpoint**!
- **Square:** All 4 sides equal **AND** both diagonals equal.
- **Rhombus:** All 4 sides equal, diagonals **unequal**.

## 3. Solved Example
In what ratio does the **x-axis** divide the segment joining \`A(1, −5)\` and \`B(−4, 5)\`?
- Any point on x-axis has \`y = 0\`. Assume ratio \`k : 1\`.
- \`0 = [k(5) + 1(−5)] / (k + 1) ⇒ 5k − 5 = 0 ⇒ k = 1\`.
- Ratio = **\`1 : 1\`** (exact midpoint!).

> **Exam Tip:** Use **"diagonals bisect (same midpoint)"** for missing-vertex parallelogram questions — it takes 3 lines instead of 15!
`,
  },
  {
    id: "note-10-math-7",
    chapter_id: "ch-10-math-7",
    title: "Ch 7: Triangles — BPT (Thales) & Similarity Criteria",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T10:00:00Z",
    content_markdown: `# Chapter 7: Triangles (Class 10 — New NCERT)

## 1. Basic Proportionality Theorem (Thales' Theorem — Guaranteed Proof!)
> If a line is drawn **parallel to one side** of a triangle intersecting the other two sides in distinct points, then those two sides are divided in the **same ratio**.

In \`△ABC\`, if **\`DE ∥ BC\`**:
- **\`AD / DB = AE / EC\`**
- Corollaries: \`AD / AB = AE / AC = DE / BC\`.

- **Converse of BPT:** If \`AD / DB = AE / EC\`, then **\`DE ∥ BC\`**.

## 2. Three Criteria for Triangle Similarity (\`△ABC ~ △DEF\`)
| Criterion | Condition |
| :--- | :--- |
| **AA (AAA)** | Two pairs of corresponding angles are equal |
| **SSS** | All three pairs of corresponding sides are in the same ratio |
| **SAS** | One pair of included angles equal & adjacent sides proportional |

## 3. Solved Example
In \`△ABC\`, \`DE ∥ BC\`, \`AD = 1.5 cm\`, \`DB = 3 cm\`, \`AE = 1 cm\`. Find \`EC\`.
- By BPT: \`1.5 / 3 = 1 / EC ⇒ 1/2 = 1 / EC ⇒ EC = 2 cm\`.

> **Board Tip:** Vertex **order matters** in similarity! Write \`△ABC ~ △DEF\` so matching angles stay aligned (\`∠A = ∠D, ∠B = ∠E, ∠C = ∠F\`).
`,
  },
  {
    id: "note-10-math-8",
    chapter_id: "ch-10-math-8",
    title: "Ch 8: Circles — Tangents & Key Board Theorems",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T10:10:00Z",
    content_markdown: `# Chapter 8: Circles (Class 10 — New NCERT)

## 1. How Many Tangents Can Be Drawn?
- From a point **inside** the circle: **0 tangents**.
- From a point **on** the circle: **1 tangent**.
- From a point **outside** the circle: **2 tangents**.

## 2. The Two Master Theorems (Guaranteed Board Proofs!)
1. **Theorem 10.1:** The tangent at any point of a circle is **perpendicular (\`90°\`)** to the radius through the point of contact (\`OP ⊥ XY\`).
2. **Theorem 10.2:** The lengths of tangents drawn from an **external point** to a circle are **equal** (\`PA = PB\`).

### Quick Consequences
- \`∠APB + ∠AOB = 180°\` (angle between tangents & central angle are supplementary).
- Tangent length formula: **\`PA = √(OP² − r²)\`**.

## 3. Solved Example
From a point \`Q\`, the tangent length is \`24 cm\` and distance from the centre is \`25 cm\`. Find the radius.
- Since \`∠OTQ = 90°\`, \`r = √(25² − 24²) = √(625 − 576) = √49 = 7 cm\`.

> **Exam Tip:** For any polygon **circumscribing** a circle (like \`ABCD\`), immediately pair equal tangent segments from each vertex — you get **\`AB + CD = AD + BC\`** in seconds!
`,
  },
  {
    id: "note-10-math-9",
    chapter_id: "ch-10-math-9",
    title: "Ch 9: Introduction to Trigonometry — Ratios, Table & Identities",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T10:20:00Z",
    content_markdown: `# Chapter 9: Introduction to Trigonometry (Class 10 — New NCERT)

## 1. Six Trigonometric Ratios (Right Triangle)
Mnemonic: **SOH–CAH–TOA** (*Pandit Badri Prasad / Har Har Bole*):
- \`sin θ = P / H\` | \`cosec θ = H / P = 1 / sin θ\`
- \`cos θ = B / H\` | \`sec θ = H / B = 1 / cos θ\`
- \`tan θ = P / B = sin θ / cos θ\` | \`cot θ = B / P = cos θ / sin θ\`

## 2. Standard Angles Table (Memorise!)
| Ratio | \`0°\` | \`30°\` | \`45°\` | \`60°\` | \`90°\` |
| :--- | :-: | :-: | :-: | :-: | :-: |
| **\`sin θ\`** | \`0\` | \`½\` | \`1/√2\` | \`√3/2\` | \`1\` |
| **\`cos θ\`** | \`1\` | \`√3/2\` | \`1/√2\` | \`½\` | \`0\` |
| **\`tan θ\`** | \`0\` | \`1/√3\` | \`1\` | \`√3\` | Not defined |

## 3. Three Pythagorean Identities
1. **\`sin²θ + cos²θ = 1\`**
2. **\`1 + tan²θ = sec²θ\`** ⇒ \`sec²θ − tan²θ = 1\`
3. **\`1 + cot²θ = cosec²θ\`** ⇒ \`cosec²θ − cot²θ = 1\`

## 4. Solved Example
Evaluate: \`2 tan²45° + cos²30° − sin²60°\`.
- \`= 2(1)² + (√3/2)² − (√3/2)² = 2 + 3/4 − 3/4 = 2\`.

> **Board Proof Strategy:** For *"Prove LHS = RHS"* questions, convert everything into **\`sin θ\` and \`cos θ\`** and take LCM — works on 90% of Board problems!
`,
  },
  {
    id: "note-10-math-10",
    chapter_id: "ch-10-math-10",
    title: "Ch 10: Some Applications of Trigonometry — Heights & Distances",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T10:30:00Z",
    content_markdown: `# Chapter 10: Some Applications of Trigonometry (Class 10)

## 1. Key Terms
- **Line of Sight:** Straight line from the observer's eye to the object.
- **Angle of Elevation:** Looking **UP** above the horizontal line.
- **Angle of Depression:** Looking **DOWN** below the horizontal line *(equals angle of elevation by alternate interior angles!)*.

## 2. Standard Ratio Shortcuts
| Angle | Use \`tan θ = Opposite / Adjacent\` |
| :---: | :--- |
| **\`30°\`** | \`Height / Base = 1 / √3\` |
| **\`45°\`** | \`Height = Base\` |
| **\`60°\`** | \`Height / Base = √3\` |

- Common values: **\`√3 ≈ 1.732\`**, **\`√2 ≈ 1.414\`**.

## 3. Solved Example
From a point \`15 m\` away from the foot of a tower, the angle of elevation of the top is \`60°\`. Find its height.
- \`tan 60° = h / 15 ⇒ √3 = h / 15 ⇒ h = 15√3 m ≈ 25.98 m\`.

> **Board Tip:** Always draw a **labelled right-triangle diagram** with the angle marked cleanly — diagrams carry 1 full step mark!
`,
  },
  {
    id: "note-10-math-11",
    chapter_id: "ch-10-math-11",
    title: "Ch 11: Areas Related to Circles — Sectors & Segments",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T10:40:00Z",
    content_markdown: `# Chapter 11: Areas Related to Circles (Class 10 — New NCERT)

For a circle of radius **\`r\`** and central sector angle **\`θ°\`**:

## 1. Master Formula Table
| Quantity | Formula |
| :--- | :--- |
| **Length of an arc** | **\`(θ / 360°) × 2πr\`** |
| **Area of a minor sector** | **\`(θ / 360°) × πr²\`** |
| **Area of a major sector** | \`πr² − Area(minor sector)\` |
| **Area of a minor segment** | **\`Area(minor sector) − Area(△OAB)\`** |
| **Area of \`△OAB\` (central angle \`θ\`)** | \`½ r² sin θ\` *(equals \`½r²\` at \`90°\`, \`(√3/4)r²\` at \`60°\`)* |

## 2. Clock Hand Shortcut
- **Minute hand** turns **\`6°\` per minute** (\`360° / 60\`).
- **Hour hand** turns **\`0.5°\` per minute** (\`360° / 720\`).

## 3. Solved Example
Find the area of a sector of radius \`6 cm\` with central angle \`60°\`.
- \`Area = (60 / 360) × (22/7) × 6 × 6 = (1/6) × (22/7) × 36 = 132/7 ≈ 18.86 cm²\`.

> **Exam Tip:** Use \`π = 3.14\` **only** when the question states it; otherwise always use \`π = 22/7\`.
`,
  },
  {
    id: "note-10-math-12",
    chapter_id: "ch-10-math-12",
    title: "Ch 12: Surface Areas and Volumes — Combinations of Solids",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T10:50:00Z",
    content_markdown: `# Chapter 12: Surface Areas and Volumes (Class 10 — New NCERT)

## 1. Golden Rule for Combined Solids
- **Volume** of a combined solid = **Sum** of individual volumes (or **difference** if a cavity is hollowed out).
- **Surface Area** = **ONLY the visible outer surfaces**! Never blindly add two TSAs — joined circular faces disappear inside!

## 2. Classic Board Combinations
| Combined Solid | Total Exposed Surface Area |
| :--- | :--- |
| **Capsule** (cylinder + 2 hemispheres) | \`2πrh + 4πr²\` |
| **Cone mounted on Hemisphere** (toy) | \`πrl + 2πr²\` |
| **Cube with hemispherical depression on top** | \`6a² − πr² + 2πr² = 6a² + πr²\` |
| **Cylinder with conical cavity scooped out** | \`2πrh + πr² + πrl\` |

## 3. Solved Example
A toy is a cone (\`r = 3.5 cm, l = 12.5 cm\`) on a hemisphere (\`r = 3.5 cm\`). Find its TSA.
- \`TSA = πrl + 2πr² = πr(l + 2r) = (22/7) × 3.5 × (12.5 + 7) = 11 × 19.5 = 214.5 cm²\`.

> **Time-Saver Tip:** Always **factor out \`πr\`** *before* substituting numbers — it turns ugly decimal multiplication into crisp mental math!
`,
  },
  {
    id: "note-10-math-13",
    chapter_id: "ch-10-math-13",
    title: "Ch 13: Statistics — Grouped Mean, Median & Mode Formulas",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T11:00:00Z",
    content_markdown: `# Chapter 13: Statistics (Class 10 — New NCERT)

## 1. Three Methods for Grouped Mean (\`x̄\`)
1. **Direct Method:** \`x̄ = (Σ fᵢxᵢ) / (Σ fᵢ)\`
2. **Assumed Mean Method:** \`x̄ = a + (Σ fᵢdᵢ) / (Σ fᵢ)\`, where \`dᵢ = xᵢ − a\`
3. **Step-Deviation Method:** \`x̄ = a + [(Σ fᵢuᵢ) / (Σ fᵢ)] × h\`, where \`uᵢ = (xᵢ − a) / h\`

## 2. Grouped Mode (Modal Class = Highest Frequency)
**\`Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h\`**
- \`l\` = lower limit of modal class | \`h\` = class size
- \`f₁\` = modal class frequency | \`f₀\` = preceding | \`f₂\` = succeeding

## 3. Grouped Median (Median Class = First CF ≥ \`N/2\`)
**\`Median = l + [(N/2 − cf) / f] × h\`**
- \`cf\` = cumulative frequency of class **preceding** median class | \`f\` = frequency of median class

## 4. Empirical Relationship (Very Important MCQ!)
**\`3 Median = Mode + 2 Mean\`**

> **Common Mistake:** Classes **must be continuous** (e.g., \`0–10, 10–20\`) before finding \`l\`! If given as \`1–10, 11–20\`, adjust boundaries by \`±0.5\` first (\`0.5–10.5, 10.5–20.5\`).
`,
  },
  {
    id: "note-10-math-14",
    chapter_id: "ch-10-math-14",
    title: "Ch 14: Probability — Cards, Dice, Coins & Exam Traps",
    pdf_url: PDF_SAMPLE,
    created_at: "2025-12-08T11:10:00Z",
    content_markdown: `# Chapter 14: Probability (Class 10 — New NCERT)

## 1. Classical Probability Formula
**\`P(E) = (Number of outcomes favourable to E) / (Total number of possible outcomes)\`**
- **Range:** \`0 ≤ P(E) ≤ 1\` *(can never be negative or > 1!)*
- **Complement:** \`P(E) + P(Ē) = 1\`

## 2. Playing Cards Cheat Sheet (52 Cards)
| Category | Count |
| :--- | :---: |
| **Red** (Hearts ♥ + Diamonds ♦) | **26** (13 each) |
| **Black** (Spades ♠ + Clubs ♣) | **26** (13 each) |
| **Face Cards** (King, Queen, Jack) | **12** (6 red, 6 black) |
| **Aces** | **4** (2 red, 2 black) |

## 3. Two Dice Sum Frequencies (Total = 36)
| Sum | 2 | 3 | 4 | 5 | 6 | **7** | 8 | 9 | 10 | 11 | 12 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Ways** | 1 | 2 | 3 | 4 | 5 | **6** | 5 | 4 | 3 | 2 | 1 |

## 4. Famous Exam Traps
- **53 Sundays in a Leap Year:** 366 days = 52 weeks + **2 extra days** → \`P = 2/7\`.
- **53 Sundays in a Non-Leap Year:** 365 days = 52 weeks + **1 extra day** → \`P = 1/7\`.
- **Same birthday:** \`P(different) = 364/365\` ⇒ \`P(same) = 1/365\`.

## 5. Solved Example
One card is drawn from a well-shuffled deck. Find probability of getting a **red face card**.
- Red face cards = 3 Hearts (K, Q, J) + 3 Diamonds (K, Q, J) = **6**.
- \`P = 6 / 52 = 3 / 26\`.

> **Board Tip:** Always **simplify fractions to lowest terms** (\`6/52 → 3/26\`). Notice an Ace is **NOT** a face card!
`,
  },
];
