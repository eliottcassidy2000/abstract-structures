# Marked rectangle intersection and norm descent

**Objects.** The two edge colors of the Erdős–Straus primitive-side graph are marks (m,n) dividing the sum (s=u+v) of coprime positive sides. A label in either color specifies a prime residue class modulo (4uv). The intersection is taken on the very same pair of sides, not after projecting to a common first unit-fraction denominator.

**Move and invariant.** Matching the two residue classes gives (mn=1+4juv). Set (Q=(s/m)(s/n)), (C=4jQ-2). Both sides now lie on the norm curve `u²−Cuv+v²=Q`. Vieta reflection and swapping the two coordinates preserve this norm and the gcd. The nonnegative decreasing branch ends at `(0,gcd(u,v))`: a negative descent coordinate would already make the norm at least (C+2=4jQ). The terminal norm therefore forces (Q=1) for a primitive edge, so the two labels coincide with (s).

**Worked test.** The pair `(1,6)` has sum 7 and supports both marks in (p≡17\bmod24). The nonconsecutive descendants at fixed trace approach aspect ratio (3+2\sqrt2), whereas the trace-two branch consists of consecutive pairs. The unimodular move produces a ray, not the branching tree of primitive Pythagorean triples.

**What transfers.** The rule gives an exact local overlap classification and a coverage quotient: for primes (p≡1\bmod4), every accepted rectangle projects to `(1,s−1)` without losing either mark. The resulting prime test is that ((p+1)/2) has a prime factor (3\bmod4). This is an example of a graph intersection whose local marks have a unique lift, followed by a quotient that preserves coverage but forgets the original edge.

**What fails.** Coverage of the full two-color graph is not coverage of its intersection, and identifying first denominators instead of primitive pairs gives a different graph. The prime 73 rejects every intersection edge but takes a Type II edge outside the intersection. Registration, not merely local solvability in each color, is the extra hypothesis.

[Full proof, density statement and finite replay](https://github.com/eliottcassidy2000/math/blob/cfbffc51a22343044522e22f2936524b620df957/research/erdos-straus-shared-primitive-rectangles-pell-rays.md).
