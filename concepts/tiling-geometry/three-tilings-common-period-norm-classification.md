# Common periods of the three planar regular tilings at unequal areas

This extends the [equal-area obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/cceaab5b80ddd0a345f003e754620c3c6704fbd3/concepts/tiling-geometry/equal-area-three-tilings-no-common-period.md), and explains exactly when a repeated marked seam is possible. It does not confuse period matching with the [four-translation finite cut](https://github.com/kanicoro0/regular-polygon-four-translations) or the [four-vector prism lift](https://github.com/eliottcassidy2000/math/blob/1039860a288af1cb9c19132f209c4bd586620b8c/research/cauchy-square-hexagon-prisms-four-translations-and-curvature.md).

Use Gaussian norm N_G=x²+y² and Eisenstein norm N_E=x²+xy+y²; the latter uses the 60-degree generator. These are the [usual two norm lattices](https://academic.oup.com/imrn/article/2022/13/10347/6165008). If an individual tile has area S, T, H for the square, equilateral triangle, and regular hexagon respectively, the squared shortest period lengths are
```
S,     4T/sqrt(3),     2H/sqrt(3).
```
In the triangular tiling a fundamental period cell comprises two triangles; one hexagon fills the area of a fundamental period cell for its tiling. Marking an origin or selecting one periodic orbit only translates its lattice and does not change these period claims.

## Triangle versus hexagon: one period already gives a common lattice

A common nonzero period after a suitable rotation exists exactly when H/(2T)=A/B is a positive reduced rational with every prime p=2 mod 3 having even valuation. In fact, for any orientation in which there is a common nonzero period, the intersection is rank two: the scale-and-rotation ratio alpha is a quotient of nonzero elements of the **same** Eisenstein ring, so it is in its fraction field. Write alpha=beta/gamma in coprime Eisenstein integers. The lattice intersection, in triangle units, is beta times the Eisenstein ring; its indices in the triangle and hexagon period lattices are N_E(beta) and N_E(gamma), respectively. They have ratio A/B. The minimum possible pair of indices is exactly (A,B) since the norm condition supplies beta and gamma with these norms, and their integer norms are coprime, hence so are the ring elements. The common cell then counts **2A triangles and B hexagons**. For equal areas, A/B=1/2 fails at the inert prime 2; giving a hexagon twice the triangle area gives (A,B)=(1,1).

## Square versus either sixty-degree tiling: only a common axis

Let E denote the squared shortest Eisenstein period length, either 4T/sqrt(3) or 2H/sqrt(3). A common period after a suitable rotation requires S/E=A/B positive rational in lowest terms. Such a period exists exactly when every prime p=11 mod 12 has even valuation in A/B. The minimum possible squared length of a common period, over rotations, is
```
S * B * M,
M = product of p|A with p=2 mod 3 and v_p(A) odd
    times product of p|B with p=3 mod 4 and v_p(B) odd.
```
The two products are disjoint. Indeed the length equality is N_E/N_G=A/B, so the integral norms must be (A*m,B*m). Eisenstein inert primes (2 mod 3) must have even exponents in A*m; Gaussian inert primes (3 mod 4) must have even exponents in B*m. A prime inert in both produces an impossible parity condition exactly at odd valuation in A/B. Otherwise these are independent forced parity repairs, and the displayed squarefree multiplier M is the least possible positive multiplier. Pick actual vectors with the two norms and rotate to align them. The norm criteria follow from Euclidean factorization: ramified and split primes have norm-p generators, while inert primes have norm p². The inert classes follow from the orders of a root of x²+1 or x²−x+1 modulo p, with the ramified primes handled separately.

There can never be a second independent common period, at any areas and rotation. The quotient of two common period vectors would lie both in Q(i) and in Q(sqrt(-3)), hence would be rational, making the vectors collinear. For rational physical area ratios S/T or S/H there is no common period at all, since S/E then contains the irrational factor sqrt(3). For example a normalized ratio S/E=2 does allow one axis, but the shortest period squared is 2S, not S: the pair of norms is (4,2). Normalized ratio 11 allows none.

## A precise Fermat connection, and what it does not prove

For n>=1 put F_n=2^(2^n)+1 and use the normalized mixed ratio S/E=F_n. Every prime divisor p of F_n is 1 mod 4: the order of 2 modulo p is exactly 2^(n+1). On the other hand F_n is 2 mod 3, so at least one Eisenstein-inert prime occurs to odd exponent. Thus this family always has a one-axis match, but it always pays a strictly larger multiplier M>1 in the square-to-hex direction of the norm equation. **If F_n is itself prime, the multiplier equals F_n.** For the reciprocal ratio, the multiplier is 1 since these primes all split in the Gaussian lattice. This is an exact arithmetic seam asymmetry, distinct from the Petersen quotient's angular holonomy. It remains valid as a formula when F_n is composite and gives no cutoff on Fermat primality.

The Pythagorean comparison is literal on the square side: Gaussian rational rotations have coordinates satisfying u²+v²=1 and are realized along the usual rational-circle/Pythagorean charts. Replacing the square lattice by the Eisenstein one changes which norms can match. Neither operation turns a flat lattice into a spherical tiling or changes the curvature budget of the dodecahedral-to-Petersen quotient.
