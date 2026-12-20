# Overlapping Gilbreath reads: a discounted flow gap that never closes

[The disjoint-stride tetrahedron](https://github.com/eliottcassidy2000/abstract-structures/blob/e486202639dc821cff6816f68308b6346df5d1c7/abstract-concepts/gilbreath-stride-three-weighted-tetrahedron.md) reaches the uniform four-state histogram at weight ratio 3/4. [The overlap reduction](https://github.com/eliottcassidy2000/abstract-structures/blob/114342f2d1cb2f79ca8365424427b6a441f3f1b5/abstract-concepts/shannon-gilbreath-stride-weighted-sharpness.md) makes each surviving potential a function of ℓ=k−m consecutive filtered signs read at stride m. This note answers what survives once ℓ>m. It is an arbitrary-sign-tape theorem that restricts actual primes, not a prime equidistribution or integer-wall result.

## The boundary term in discounted flow

Use the graph whose edges are the ℓ-bit words, with tail the first ℓ−m signs and head the final ℓ−m signs. An admissible sequence is a graph path, and the filter calculation in the source realizes any such path on an arbitrary prime-residue sign tape. For a path starting at vertex v, let x_e=(1−q)Σ_(t≥0:e_t=e) q^t. Then
```
out(x) − q in(x) = (1−q) δ_v .
```
This follows by telescoping at each vertex. It is not the ordinary circulation equation in the [unweighted flow polytope](https://github.com/eliottcassidy2000/abstract-structures/blob/d8e9d85039c1a6f4354bc2a7727f0fab03dd82e0/abstract-concepts/gilbreath-terminal-bank-flow-polytope.md). The nonnegative solutions are exactly the convex hull of deterministic path histograms. Indeed take the edge transition probabilities proportional to x on each outgoing row and start at v. The discounted expected occupation satisfies the same linear equation and equals x by uniqueness of the solution of the induced node equation (the transition operator is stochastic and q<1). That expectation lies in the convex hull: deterministic path histograms form a compact set because the total mass beyond T is q^T. Mixing paths can conceal constraints on a *single* path.

## First overlap: a gap even arbitrarily close to weight ratio one

In any ℓ>m, project each word onto its bits at offsets 0 and m. On the stride-m clock these are consecutive bits, so the uniform target projects to uniform mass on ++,+−,−+,−−. Suppose the first bit is +. Apply the flow law with
```
f(++),f(+−),f(−+),f(−−) = 1−q, 1, −q, 0.
```
Its expectation under the true histogram is 1−q, versus (1−q)/2 under uniform. Since its oscillation is 1+q, the histogram of the full word has TV distance at least (1−q)/(2(1+q)) from uniform, for **every q<1**. If the first bit is −, swap both signs. Also the first word carries at least 1−q, so the independent first-atom lower bound still applies. For ℓ=2,m=1 the gap at q=1/2 is exactly 1/4: start with word sequence ++,+−,−−,−−,…, whose masses are (1/2,1/4,0,1/4). No claim that the two lower bounds are jointly sharp for every ratio and every full word budget.

The flow lower bound against uniform on two-letter words is sharp in the *convex hull* for q≥1/3: shift mass (1−q)/(2(1+q)) from −+ to +− in the uniform vector. This satisfies the node equation and remains nonnegative. Below q=1/3, spend the entire 1/4 at −+ first and shift an additional (1−3q)/4 from −− to +−. This is optimal in the convex hull since the available lowest-valued mass at −q is only 1/4, and the next-lowest f-value is zero. The resulting distance is (2−3q)/4. These convex mixtures are not deterministic sharpness claims.

## A sharp deterministic target at every q

For the target half +−, half −+, the exact distance on the first overlapping two-bit register is (1−q)/(2(1+q)). For initial +, edge −+ cannot occur at time zero and cannot occur consecutively. Its geometric mass is at most (1−q)(q+q³+…)=q/(1+q). The alternating tape realizes that bound and has zero loop mass. Initial − is symmetric. Thus the alternating-center obstruction remains quantitatively sharp even in the regime where independent tetrahedral digits would fill everything.

## Prime control and three older tests

At k=3, m=1, n=64 gaps, the filter is X_i=product of the mod-4 signs at i,i+2,…,i+62. Among odd primes below 30 million, an alternating prefix of 20 consecutive filtered edges begins at 11,429,749. For q=1/2 this puts the true (infinite) weighted histogram within 2^−20 of an ideal alternating histogram, so its distance to the alternating center lies in [1/6, 1/6+2^−20] irrespective of the unseen suffix. This is a finite near-attainment result for a parity observable only.

- [Staircase anti-palindrome](https://github.com/eliottcassidy2000/math/blob/51cba80533a4a510301075293eaadb7d3d40e89e/01-canon/theorems/THM-316-staircase-antipalindrome.md): reverse an actual tournament path, checking the marked endpoints rather than just the total number.
- [Floor reciprocity](https://github.com/eliottcassidy2000/math/blob/f0378aceff68440991818e836dbd8428d820411d/05-knowledge/results/arithmetic_braids2_20260917_floor_reciprocity.md): keep points exactly on the reflected boundary; the composite examples separate boundary mass from the continuous shape.
- [Split reserved paths](https://github.com/eliottcassidy2000/math/blob/5884f8ea72aa7a3d3f528684228301328ca84fd9/session197/path-polynomials/SPLIT_ENDPOINTS.md): test the same endpoint counts in one versus two components before composing middle modules.
