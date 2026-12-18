# A 3–5–7 threshold at the head boundary of the original Witt tests

This extrapolates neither the [order-75 rank replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f289f1020067bc432434d728a0df0901ce31fff/sources/witt-depth-three-order75-three-sector-cap50.md) nor [Weil's explicit first-tail direction at weight 114](https://github.com/eliottcassidy2000/math/blob/f96f5ab55736d5b94110121fb5b7a06d364b5a29/research/weil-witt-order75-first-basis-and-sharp-slot-cap.md). It computes the entire slice with at most one first-tail letter and no second-tail letters, at the smallest weight supporting a head form, for *all* odd primes and large enough cuts.

Take the original local tests in the three sectors with the same e, 2≤e<p (or any e prime to p for which the first-tail coordinates have weights e,(e−1)p, as in the [source local register](https://github.com/eliottcassidy2000/abstract-structures/blob/bb9542ae2997fae06a901de354ef74cf8ac49867/abstract-concepts/original-witt-depth-three-all-exponents-prime-power-clock.md)). Let Q be the raw common cut and put
```
r=ceil(Q/e),  b=ceil((Q−(e−1)p)/e),  a=r−b .
```
Assume Q>0 and b≥0. Work at weight n=3r (the head boundary), with no individual slot ceilings. Let x,y,u=x−y be the three collapsing heads; z,w first tails of X,Y. Then:
* If L=2a−p<0, the slice has dimension one (the head form).
* Otherwise the tail components, **before solving for the head correction**, are
```
(xyu)^b [ y^a F(x,y) z + x^a G(x,y) w ],  deg F=deg G=L,
```
with the one jet constraint u^a | y^a F+x^a G. Every such pair of tails lifts, with exactly a one-dimensional freedom in the head. The tail dimension is **2(L+1)−min(a, |S|)**, where S is the set of distinct residues mod p represented by
```
{0,...,L} ∪ {a,...,a+L}.
```
For this formula assume additionally a<p, which covers all e≥2 in the stated range (a is one of floor((e−1)p/e), ceil((e−1)p/e), hence a≤p−1). Even if the interval exponents extend past p, the mod-p set is the right one because only jets of order <p are tested.

**In particular, at e=2 and Q=2r−1 with r≥(p+1)/2, the exact dimensions are 3 at p=3, 2 at p=5, and 1 at all p≥7.** At Q=2r and r≥(p−1)/2 the dimension is one for every odd p. This gives the 3–5–7 change without eliminating the true carry. It is a statement about this specified first-tail slice; higher tails may add other solutions.

## Proof

Use the first-tail monomial valuation, which is exact since the four coordinate residues are independent. The opposed sector gates for the coefficient A of z require x^b y^r|A; those for B, the coefficient of w, require x^r y^b|B. At highest first-tail degree the shear acts linearly, sending z to the new first tail plus w plus a head carry C. The shear then forces both coefficients to be divisible by u^b and the spectator coefficient A+B by u^r. Thus A=(xyu)^b y^a F, B=(xyu)^b x^a G, and weighted degree n gives L=n−p−3b−a=2a−p. If L<0 only the head remains. Otherwise, on the chart y=1, put X=x/y and impose the spectator test modulo (X−1)^a. Its columns are the truncated jets of X^j at X=1 for the two exponent intervals shown; their entries are binom(j,t), t<a. For t<p this is a polynomial of degree t in the residue of j with invertible leading coefficient, so the rank is min(a,|S|) by Vandermonde. This also covers any overlap between the two intervals.

The opposed head gates force the head correction H into x^r y^r times the binary homogeneous space of degree r. The true shear imposes H+CA=0 modulo u^r (the sign of C follows the choice of shear; it does not affect solvability). Upon dehomogenizing y=1, x^r is a unit at X=1, so the space x^r K[X]_(≤r) surjects onto all r jets at X=1. The kernel line is x^r (X−1)^r, which homogenizes to (xyu)^r. Thus no feasible tail pair is lost in this particular uncapped boundary, but the true head correction can change. This is a direct exact sequence, not replacement of the shear by its linearization.

For odd Q at e=2, a=(p+1)/2 and L=1. The four exponent residues are 0,1,a,a+1: three distinct when p=3, four for p≥5. This gives tail dimensions 2,1,0 at p=3, p=5, and p≥7. For even Q at e=2, a=(p−1)/2 and L=−1. In the p=5,Q=75 case this gives the associated two-dimensional slice in weight 114 without first finding the explicit second polynomial. The linked full rank calculation separately establishes that no second- or higher-tail solution enlarges it there.

The [Fano numerator Vandermonde](https://github.com/eliottcassidy2000/math/commit/812ef5d62cf5d02d6c7a44618af9325d074f1f44) supplies the move of distinguishing repeated residue columns from distinct ones; the [first-tail capped Hermite calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f2eec76852a7be877f5f6eb14431fc9df3e4a5e3/sources/hardy-original-witt-tight-cap-multiple-tail-hermite-rank.md) warns that the head lifting step fails as stated if slot ceilings bind; and the [two-axes quadratic floor](https://github.com/eliottcassidy2000/abstract-structures/blob/65fc9af441c028518b747d60e4a9d1f7c227ccc7/abstract-concepts/witt-pair-mark-budget-chromatic-thresholds-even-fields.md) gives a separate example of counting only finitely many named residue directions. No global descent or new Lean build is claimed.
