// ============================================================================
// Verified Minimum-Step Solutions for All Chapter Mock Tests & Additional PYQs
// Format: **Key concept:** ... \n - **Step:** ... (parsed cleanly into UI cards)
// ============================================================================
export const CHAPTER_MOCK_SOLUTIONS: Record<string, string> = {
  // ---- Class 10 Maths Ch 1: Real Numbers — Mock 1 ----
  "q-10m1-1": "**Key concept:** Express a composite number as a product of prime powers (Fundamental Theorem of Arithmetic).\n1. **Factorise:** `140 = 14 × 10 = (2 × 7) × (2 × 5) = 2² × 5 × 7`.",
  "q-10m1-2": "**Key concept:** `HCF(a, b) × LCM(a, b) = a × b`.\n1. **Divide:** `LCM = (306 × 657) / 9 = 34 × 657 = 22,338`.",
  "q-10m1-3": "**Key concept:** A number ends in `0` only if its prime factorisation contains **both `2` and `5`**.\n1. **Check factors:** `4ⁿ = 2²ⁿ`, `6ⁿ = 2ⁿ × 3ⁿ`, `9ⁿ = 3²ⁿ` lack `5`. Only `10ⁿ = 2ⁿ × 5ⁿ` contains both `2` and `5`.",
  "q-10m1-4": "**Key concept:** A number with a factor other than `1` and itself is **composite**.\n1. **Factor common 13:** `7 × 11 × 13 + 13 = 13 × (77 + 1) = 13 × 78 = 2 × 3 × 13²`.\n2. **Conclude:** It has prime factors `2, 3, 13` (more than two divisors), hence it is composite.",
  "q-10m1-5": "**Key concept:** Proof by contradiction using the theorem: *if prime `p` divides `a²`, then `p` divides `a`*.\n1. **Assume rational:** Let `√5 = a/b` where `a, b` are **coprime integers** and `b ≠ 0`.\n2. **Square both sides:** `5b² = a²` ⇒ `5` divides `a²` ⇒ `5` divides `a`.\n3. **Substitute `a = 5c`:** `5b² = 25c²` ⇒ `b² = 5c²` ⇒ `5` divides `b²` ⇒ `5` divides `b`.\n4. **Contradiction:** Both `a` and `b` share factor `5`, contradicting coprime assumption. Hence **`√5` is irrational**.",

  // ---- Class 10 Maths Ch 1: Real Numbers — Mock 2 ----
  "q-10m2-1": "**Key concept:** Two runners meet again at the starting point after `LCM(t₁, t₂)`.\n1. **Prime factorise:** `18 = 2 × 3²`, `12 = 2² × 3`.\n2. **Compute LCM:** `LCM = 2² × 3² = 4 × 9 = 36 min`.",
  "q-10m2-2": "**Key concept:** Smallest prime = **`2`**; smallest composite = **`4`**.\n1. **Find HCF:** `HCF(4, 2) = 2`.",
  "q-10m2-3": "**Key concept:** Subtract remainders first, then take **HCF**.\n1. **Adjust numbers:** `2053 − 5 = 2048 = 2¹¹` and `967 − 7 = 960 = 2⁶ × 3 × 5`.\n2. **Take HCF:** `2⁶ = 64`.",
  "q-10m2-4": "**Key concept:** Next simultaneous ring = `LCM(4, 7, 14)`.\n1. **Compute LCM:** `LCM(4, 7, 14) = 2² × 7 = 28 min` → next ring at **6:28 AM**.\n2. **Count in 3 hrs (180 min):** `⌊180 / 28⌋ = 6` more times after 6:00 AM (**7 times** counting 6:00 AM).",

  // ---- Class 10 Maths Ch 1: Real Numbers — Mock 3 ----
  "q-10m3-1": "**Key concept:** By unique prime factorisation, any prime `p` dividing `k²` must appear in the prime factorisation of `k`.\n1. **Conclude:** `p` divides **`k`**.",
  "q-10m3-2": "**Key concept:** Isolate the known irrational term (`√5`) on one side to reach a contradiction.\n1. **Assume rational:** `3 + 2√5 = a/b` (`a, b ∈ ℤ, b ≠ 0`).\n2. **Rearrange:** `√5 = (a − 3b) / (2b)`. RHS is rational, implying `√5` is rational — **contradiction**. Hence **`3 + 2√5` is irrational**.",
  "q-10m3-3": "**Key concept:** Square the sum to isolate a single irrational radical (`√6`).\n1. **Assume rational:** Let `√2 + √3 = r` (rational).\n2. **Square both sides:** `5 + 2√6 = r²` ⇒ `√6 = (r² − 5) / 2`.\n3. **Contradiction:** RHS is rational, contradicting that `√6` is irrational. Hence **`√2 + √3` is irrational**.",

  // ---- Class 9 Maths Ch 1: Orienting Yourself (Coordinates) — Mock 1 ----
  "q-9m1-1": "**Key concept:** Quadrant signs: `I(+,+)`, **`II(−,+)`**, `III(−,−)`, `IV(+,−)`.\n1. **Match signs:** `(−4, 5)` has `x < 0` and `y > 0` ⇒ **Quadrant II**.",
  "q-9m1-2": "**Key concept:** Distance from origin = `√(x² + y²)`.\n1. **Substitute:** `√(6² + 8²) = √(36 + 64) = √100 = 10 units`.",
  "q-9m1-3": "**Key concept:** Midpoint = `((x₁ + x₂)/2, (y₁ + y₂)/2)`.\n1. **Average coordinates:** `((2 + 8)/2, (−6 + 4)/2) = (10/2, −2/2) = (5, −1)`.",
  "q-9m1-4": "**Key concept:** Distance formula `AB = √[(x₂ − x₁)² + (y₂ − y₁)²]`.\n1. **Substitute:** `√[(5 − (−3))² + (−2 − 4)²] = √[8² + (−6)²] = √100 = 10 units`.",
  "q-9m1-5": "**Key concept:** Internal section formula `P = ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n))`.\n1. **Plug `m = 2, n = 3`:** `x = (2×4 + 3×(−1)) / 5 = 5/5 = 1`; `y = (2×(−3) + 3×7) / 5 = 15/5 = 3`.\n2. **Conclude:** `P = (1, 3)`.",

  // ---- Class 9 Science Ch 1: Matter in Our Surroundings — Mock 1 ----
  "q-9s1-1": "**Key concept:** Kelvin to Celsius conversion: **`°C = K − 273`**.\n1. **Subtract:** `300 − 273 = 27 °C`.",
  "q-9s1-2": "**Key concept:** Direct phase transition **Solid → Gas** without becoming liquid.\n1. **Identify process:** **Sublimation** (examples: camphor, dry ice, naphthalene).",
  "q-9s1-3": "**Key concept:** Evaporation rate increases with **higher temperature** and **lower humidity**.\n1. **Explain:** Hot, dry air evaporates water faster, absorbing more latent heat of vaporisation and producing stronger cooling.",
  "q-9s1-4": "**Key concept:** Compare particle spacing, kinetic energy & attraction forces.\n1. **Solids:** Definite shape & volume, rigid, negligible compressibility, strongest attraction.\n2. **Liquids:** Indefinite shape, definite volume, fluid, low compressibility, moderate attraction.\n3. **Gases:** Indefinite shape & volume, highest fluidity & compressibility, weakest attraction.",

  // ---- Class 8 Maths Ch 1: A Square and A Cube — Mock 1 ----
  "q-8m1-1": "**Key concept:** A perfect square can **only** end in **`0, 1, 4, 5, 6, or 9`** — it can **never** end in **`2, 3, 7, or 8`**.\n1. **Check unit digits:** `1296` ends in `6` (`36²`), `2025` ends in `5` (`45²`), `4096` ends in `6` (`64²`), while **`3457` ends in `7`**.",
  "q-8m1-2": "**Key concept:** Sum of the first **`n`** consecutive odd natural numbers = **`n²`**.\n1. **Substitute `n = 9`:** `1 + 3 + 5 + ... + 17 = 9² = 81`.",
  "q-8m1-3": "**Key concept:** Hardy–Ramanujan number (**`1729`**) is the smallest integer expressible as the sum of two positive cubes in **two** ways.\n1. **Way 1:** `1³ + 12³ = 1 + 1728 = 1729`.\n2. **Way 2:** `9³ + 10³ = 729 + 1000 = 1729`.",
  "q-8m1-4": "**Key concept:** Square root takes **one factor per pair**; perfect cube requires complete **triplets**.\n1. **Square root of `784`:** `784 = 2⁴ × 7²` ⇒ `√784 = 2² × 7 = 28`.\n2. **Cube check for `256`:** `256 = 2⁸ = (2³) × (2³) × 2²`. One more **`2`** completes the triplet (`512 = 8³`).",

  // ---- SOF IMO Class 10 — 2024 PYQ ----
  "q-imo10-2024-1": "**Key concept:** Discriminant **`D = b² − 4ac`**.\n1. **Substitute `a = 2, b = −4, c = 3`:** `D = (−4)² − 4(2)(3) = 16 − 24 = −8`.",
  "q-imo10-2024-2": "**Key concept:** Distance formula `√[(x₂ − x₁)² + (y₂ − y₁)²]`.\n1. **Substitute:** `√[(−2a)² + (−2b)²] = √[4(a² + b²)] = 2√(a² + b²)`.",
  "q-imo10-2024-3": "**Key concept:** `P(E) = Favourable outcomes / 36`.\n1. **List pairs summing to 8:** `(2,6), (3,5), (4,4), (5,3), (6,2)` → **5** outcomes.\n2. **Probability:** **`5/36`**.",

  // ---- International Olympiad 2025 Fallback IDs (in case referenced) ----
  "q-int-amc25-1": "**Key concept:** Pick any 2 distinct digits from `{0..9}` (higher goes in tens place automatically).\n1. **Count:** `C(10, 2) = (10 × 9) / 2 = 45`.",
  "q-int-amc25-2": "**Key concept:** `x² + 1/x² = (x + 1/x)² − 2`.\n1. **Compute:** `4² − 2 = 16 − 2 = 14`.",
  "q-int-amc25-3": "**Key concept:** Multiply distinct choices over total `6³`.\n1. **Compute:** `(6 × 5 × 4) / 216 = 120 / 216 = 5/9`.",
  "q-int-amc25-4": "**Key concept:** Right-triangle inradius shortcut **`r = (a + b − c) / 2`**.\n1. **Hypotenuse:** `c = √(6² + 8²) = 10 cm`.\n2. **Inradius:** `r = (6 + 8 − 10) / 2 = 2 cm`.",
};
