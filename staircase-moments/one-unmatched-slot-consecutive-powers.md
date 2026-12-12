# The unmatched center: why the consecutive staircase works only in degrees one and two

The touching-block obstruction is a prior result of [Felten and Müller-Stach](https://doi.org/10.4171/EM/284), as identified in the collaboration. The proof here records the marked-center formulation, uniform inequalities and the staircase comparison.

Fix m≥1. Put the center x on the larger side and use m positions on each side. The signed measure is one atom at x plus the m differences of atoms at x−j and x+j. In degree k its imbalance is
```
F_(k,m)(x) = x^k − 2 Σ_(odd r≤k) binom(k,r) x^(k−r) Σ_(j=1)^m j^r.
```
This is a signed transport across a marked mirror, not a cancellation of equal-sized sides. The even moment terms cancel between reflected positions, while the central slot stays. A uniform step d>0 just multiplies the balance by d^k and replaces x by the pivot divided by d.

Write A=m(m+1). The linear pivot is x=A, giving starts m². The quadratic pivot is x=2A, giving starts 2m²+m. These are exactly the two displayed staircases. There is an obstruction for every higher fixed degree: **for each k≥3 and all sufficiently large m, no consecutive positive integer blocks of this shape can balance.** In degrees 3 through 14 the obstruction holds for every m, even on any rational arithmetic progression.

Indeed divide the equation by x^(k−1) for x>0. The positive root is the unique solution of
```
x = kA + 2 Σ_(odd r≥3) binom(k,r) S_r / x^(r−1),
S_r=Σ_(j=1)^m j^r.
```
The right side is nonincreasing and the left side strictly increases. For k≥3, x>kA. Evaluating the right-side corrections at kA gives x=kA+O_k(1): S_3=A²/4 and each fixed r≥5 contributes O_k(m^(3−r)). Substituting back gives the exact limiting offset
```
x − kA = (k−1)(k−2)/(12k) + O_k(m^−2).
```
It is not an integer for k≥3, since integrality would force k | (k−1)(k−2), hence k|2. The root consequently stays away from the integer lattice for all large m. For cubes, x²(x−3A)=A²/2 and 0<x−3A<1/18, so there is never an integer pivot. In fact changing to any rational step cannot repair a missing integer pivot: F_(k,m) is monic over Z, so every rational root in normalized coordinates is already integral.

**Uniform exclusion through degree 14.** Put x_0=kA. In the bound for the correction obtained by evaluating at x_0, the r=3 term equals (k−1)(k−2)/(12k). For any consecutive odd r,r+2, use S_(r+2)≤m²S_r and the binomial coefficient ratio to bound the ratio of these correction terms by 1/[(m+1)²(r+1)(r+2)]≤1/80. The full correction is thus smaller than or equal to (80/79)(k−1)(k−2)/(12k), which is less than one at k=14 and hence for every 3≤k≤14. The root lies strictly between kA and kA+1, excluding all rational arithmetic progressions of this shape at those degrees.

## Different positions restore the balance

There are actual primitive unequal-length witnesses at the next degrees. In the cubic case, 6³+11³+13³=10³+14³=3,744. For fourth powers:
```
2⁴+3⁴+5⁴+12⁴ = 4⁴+9⁴+11⁴ = 21,458.
```
All seven bases on the quartic line are distinct and their gcd is one. An exhaustive finite certificate of minimal largest base among all-distinct positive (4,3) quartic identities: tabulate the fourth-power sums of the increasing triples picked from 1,…,12, retaining their masks; for every increasing quadruple in that range look up its sum and reject any intersecting masks. There is no match at cap 11, and there are three at cap 12: the displayed example, (2,4,10,11)|(3,8,12), and (4,7,10,11)|(1,9,12). This is not an infinite family of primitive equal-power solutions as the exponent grows. It proves exactly why the consecutive construction must change geometry and gives a verified test case for the changed rule.

## The staircase and its parity data

In the square-grid picture, adjoining the next two legs adds one strip of length n and one of length n+1, so the new L has 2n+1 cells. Splitting along the diagonal assigns it to the two staircases; the main diagonal's new corner is counted once, not twice. On the triangular spine-chord board of an N-vertex tournament, reversal is an involution on the m=(N−1)(N−2)/2 free chords. Exactly floor((N−1)/2) chords are fixed. The orbit count is floor((N−1)²/4) by averaging identity and reversal, giving k(k−1) at N=2k and k² at N=2k+1. The one-step increments come in equal pairs: from 2k to 2k+1 the increment is k, and from 2k+1 to 2k+2 it is again k. The subsequent pair is k+1,k+1. The fixed-chord count instead increments by 1,0 in this pair. Thus the bulk asymptotics agree, but the marked boundary distinguishes the parities. For paired and perpendicular overlap charts see [the two-seam dictionary](../tensor-gluing/perpendicular-seams-square-orbits.md).

## What actually transfers to planar questions

- An odd cycle C_(2m+1) is two length-m rails from a marked vertex, closed by one opposite edge. An even cycle C_(2m) ends those rails at the same antipode instead, so it has two ways to reach that point at radius m. In degree two this is exactly the Moore distinction: the breadth-first bound at diameter m is 2m+1, attained only by the odd cycle. One can compare it to the marked central slot, not to the value of an unrelated numerical invariant.
- K5 and K3,3 are not planar duals. They nevertheless separate two genuine readouts: K5 contains triangles and needs five colors; K3,3 is two-colorable and still nonplanar. Neither has a Euclidean unit-distance realization: K5 would require five mutually equidistant points, and three neighbors common to two distinct K3,3 vertices would be three intersections of two unit circles. Thus crossing, coloring, and metric realizability must be held as different constraints.
- The Pythagorean plane model really does impose a different parity filter from the triangular tiling. Every rational unit step (a/c,b/c), reduced jointly, has odd c and exactly one odd numerator. Its coordinate sum is 1 mod 2 in Z_(2). Therefore any closed polygon built of rational unit steps has even length, and the unit-distance graph on Q² is bipartite (use the parity coloring separately on cosets of Z_(2)²). By contrast the triangular lattice contains unit triangles: it uses a nonrational coordinate in this Cartesian chart. This is a concrete bridge to the Hadwiger–Nelson question; it does not bound the chromatic number of the full real plane.
- For the usual shortcut Collatz branches, negation conjugates 3x+1 to 3x−1 on odd inputs and commutes with halving. Keeping the mark at 0 preserves that signed comparison; replacing both branches by their unsigned address shape does not preserve `+1` versus `−1`. This is a correspondence of signed actions, not a descent proof or an identification of the Collatz graph with a Moore graph.

The common useful operation is to keep the fixed slot together with the paired boundary and then take exactly the moments or path counts that respect that gluing. The additive size alone cannot predict either the higher-power root or a plane coloring.
