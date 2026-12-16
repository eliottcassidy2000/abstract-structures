# Adaptive canonical pencils: cover first, then pay exactly for projective recovery

In the [finite Picard-direction model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b02d18db84c62c810883f01138e9f15b7d1c4bf1/sources/project04-canonical-pencil-blind-locus-and-test-budget.md), work over F_q on a geometrically smooth projective curve of genus g. The space of canonical sections V has dimension g. An allowed test is a geometrically basepoint-free two-plane P in V, and it returns 1 exactly when a direction [α] in P(V*) annihilates P. All directions on the geometric canonical image are one blind class. The [fixed quadratic-order bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f7d1a794394cc814d2334241b6681801450656f4/sources/project04-canonical-pencil-quadratic-fixed-bank.md) analyzes global pair separation. Feedback reduces the relevant leading problem to *coverage*.

**Result.** Let C_q be the least number of valid pencil kernels whose union covers the rational points outside the canonical image. For q>2g−2, the optimal deterministic adaptive worst-case budget A_q satisfies
```
C_q ≤ A_q ≤ C_q + 1+(g−3)(q−1)      (g≥4).
```
For g=3 the additive term is zero. And if one positive pencil is given but there is no other information, exact recovery costs **1+(g−3)(q−1)** additional tests for g≥4, or none in genus three. This is a noiseless marked query statement, not a statement about global comparison.

## Why gated pencils allow every residual hyperplane query

A positive pencil P leaves possible directions exactly P(P^⊥), since no canonical evaluation annihilates a basepoint-free pencil. Its underlying vector-space dimension is d=g−2. Pick a basis s,p of P and a nonzero class v in V/P. For each of the at most 2g−2 geometric zeros of s, p is nonzero. Therefore at most one scalar c∈F_q at that zero makes v+c p vanish there. With q>2g−2 we can find a c avoiding every such zero. Then Q=span(s,v+c p) is an allowed pencil. Since every remaining α vanishes on P, querying Q is exactly the test α(v)=0. All residual hyperplanes are thus available, despite the original basepoint-free restriction. Previously read pencils need not be reread: a genuinely new residual hyperplane cannot have been forced by a pencil already known to vanish under every candidate; otherwise its recorded answer can simply be reused.

## Exact adaptive projective cost in dimension d≥2

For the upper bound, query coordinates until finding one that is nonzero, skipping the query if it is the only remaining coordinate. Normalize it to one. Each remaining coordinate is determined by at most q−1 equality tests, each a homogeneous hyperplane through this normalization. The count is at most 1+(d−1)(q−1): if the first nonzero coordinate is the j-th, the previously verified zero coordinates cost only one test each.

For the matching lower bound, an adversary answers “no” wherever it leaves at least one direction possible; a forced “yes” does not shrink the current candidate set. At a terminal leaf, let the unique surviving direction be represented by the last coordinate axis after change of basis. The product of the linear forms in the actual “no” queries vanishes on every other projective direction and is nonzero on the surviving one. At least one query is needed, so it also vanishes at the origin. Reduce this polynomial to its unique representative with each variable degree at most q−1 (using X^q=X, which never increases total degree). As a function on F_q^d, it is zero off that axis and on its origin. The unique reduced form is
```
[ ∏_(i=1..d−1) (1−X_i^(q−1)) ] · f(X_d),
```
where f(0)=0 and f is not zero. The degree is at least (d−1)(q−1)+1. Thus that many “no” queries are necessary. This proof permits full adaptivity and repeated queries; the upper bound needs no rereads.

## From coverage to separation

The all-zero transcript of any correct adaptive bank is taken by the blind class, so its tests must cover every off-canonical direction. Query a minimum cover in any order until the first “yes.” If none comes, report the blind class. Otherwise use the gated projective recovery above, which ignores any extra information already obtained and hence is a worst-case upper bound. This identifies the only possible leading-order advantage of adaptivity: it can use a cover rather than a pair-separating bank, with at most O_g(q) additional queries.

**One more affine digit.** Once the known residue is off the canonical image, the negative transcript must cover every next digit but one by affine codimension-two flats. Jamison's coset covering theorem gives exactly q²−1+(g−3)(q−1), attained by the marked two-coordinate strategy for q>2g−2. [Exact single-digit proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f6f034619ef384e35b1bf51a7c46c58b1986b7ec/sources/project04-jamison-one-digit-exact-adaptive-pencil-budget.md). This is not an additive lower bound for a full tower.
