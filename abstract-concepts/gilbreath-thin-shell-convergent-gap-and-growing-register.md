# Thin drift shells: growing exponent registers and empty windows

**Atlas input.** The [pulse Cayley graph](https://github.com/eliottcassidy2000/abstract-structures/blob/c389e17ae6d61e2abe2e84ad27a902371f569a9b/abstract-concepts/gilbreath-full-range-pulse-residue-cayley-graph.md) keeps a marked residue and separates local admissibility from realization. Here the carrier is the positive exponent lattice on fixed prime support; the mark is the whole vector of residues mod m; the move is a continued-fraction block. The observable is the count in a log shell. This extends the [fixed marked register](https://github.com/eliottcassidy2000/math/blob/6b6c3d7d3a24653af438c4b82dded9d9fd69008c/research/gilbreath-shrinking-shell-marked-exponent-residue-law.md) and sharpens the scale test in the [thin-shell proof](https://github.com/eliottcassidy2000/math/blob/f7d5fc8270dac0fdcb06f36ed384748ea5c9f734/research/gilbreath-shrinking-primorial-shell-power-saving.md).

## A uniform test with a growing modulus

Let a_i=log p_i, W=product a_i, L=log X, and count positive exponent vectors with log drift in (L−h,L], for bounded positive h and a fixed drift multiplier c. Fix any full residue vector mod m. For any continued-fraction denominator q of a_1/a_2, its count differs from
```
h L^(k−1) / [m^k (k−1)! W]
```
by at most that main term times O(m/(qh)+mq/L), uniformly over the residue vectors, provided m=o(L). In particular the full growing register is asymptotically uniform in total variation when **m/h ≪ q ≪ L/m**, where both scale ratios tend to infinity. This also gives the simplex shares and scaled log-depth jointly independent of the register in the sense of uniform errors for fixed interior orthants and height intervals. The implied constants depend on the fixed prime support and multiplier, not on the register.

**Proof.** First take m=1, absorb the fixed multiplier into the height t and assume h≤a_2 (bounded larger h can be split). For two coordinates, slice by e_1. Up to O(1) boundary rows, there are t/a_1+O(1) eligible rows and whether a row hits the shell is a circular interval of length h/a_2 on the rotation a_1/a_2. A complete q-block is a translated permutation of a mesh of spacing 1/q with each point moved by at most 1/q; its interval count is qh/a_2+O(1). The crucial short-interval step: a **partial** block is contained in a complete block, so its count and its expected count are both O(qh+1), not merely O(q). Thus the full absolute error is O(t/q+qh+1). In dimension k, sum over the last k−2 coordinates. Summing the two-coordinate leading term amounts to summing (t−sum a_i e_i)_+, whose integral gives t^(k−1)/((k−1)! times the product of those k−2 coefficients), with an O(t^(k−2)) boundary error by unit-box comparison. Summing the two-coordinate errors gives O(t^(k−1)/q+(qh+1)t^(k−2)). The resulting relative bound is O(1/(qh)+q/t) since q≥1. Now put e_i=m f_i+r_i, taking 1≤r_i≤m and f_i≥0. After translation and scaling the radius is t=L/m+O(1) and the width is h/m; strict positivity for f can be restored by a fixed unit shift. The resulting relative estimate is the claimed one. Named-share floors use the first exponent above each floor with the prescribed residue; they replace t by (1−sum v_i)L/m+O(1). Likewise relative shell height z replaces h by zh. Apply the absolute error first, which also covers z=0 and gives uniform additive errors for z∈[0,1].

## In dimension two, bounded partial quotients exactly characterize the volume-scale guarantee

If the ratio has bounded partial quotients, choose q comparable to sqrt(L/h). The error for each residue class is O(m/sqrt(Lh)); hence the law holds whenever Lh/m²→∞. This is the growing-register volume scale in two dimensions (mean count per vector proportional to Lh/m²). Without a bound on partial quotients, the implication hL→∞ → uniform unmarked shell asymptotic over all shell placements is **false** along a sequence of shells, even though many other shells can be well populated.

To prove the converse, take successive convergent denominators q,Q with Q/q→∞ and numerator p of q. Put N=floor(Q/8). For e_1≤N, the fractional part of e_1 a_1/a_2 is within 1/(8q) of some grid point j/q, because |a_1/a_2−p/q|<1/(qQ). All two-prime phases of log size ≤a_1 N thus avoid the middle half of each mesh cell modulo a_2. Pick the highest full window of this form below a_1 N. It has log width a_2/(2q), outer log radius asymptotic to a_1 Q/8, and exactly zero phases. The product of radius and width diverges. For a fixed multiplier c one just translates by log c. This is a criterion in terms of the ratio's continued fractions, not an assertion about whether any specified prime-log ratio has bounded partial quotients.

### Finite certified empty example

For a_1=log 2, a_2=log 3, set q=301994, p=190537 and N=2076208=floor(55q/8). The strict inequality |q log 2−p log 3|<log 3/(55q) is certified by scaling both logs by 10^44 and bounding them in the following integer intervals:
```
log 2: [69314718055994530941723212145817656807549990,
        69314718055994530941723212145817656807550081]
log 3: [109861228866810969139524523692252570464749023,
        109861228866810969139524523692252570464749114]
```
Use the first 90 terms of 2 sum y^(2i+1)/(2i+1), with y=(x−1)/(x+1); round each scaled term down and bound the tail by the geometric series with denominator 181. With j=395594443695, the interval [(j+1/4)log 3/q,(j+3/4)log 3/q] lies below N log 2 by the same bounds and is empty even at its endpoints. Its outer log radius is about 1,439,118 and its width about 1.819×10^−6.

**Boundary.** For the [exact sign pairing](https://github.com/eliottcassidy2000/math/blob/ad328118dda59fc49a421e5b1fcc2749548f3c46/research/gilbreath-primorial-sign-drift-pairing-exact-facet.md), apply the same criterion to the surviving facet, using a pair from its *own* remaining prime support. A good rotation in the bulk that uses the removed prime need not control the facet. The one-prime facet is discrete. All of this counts wheel phases, not consecutive-prime tapes or Gilbreath leading-wall failures.
