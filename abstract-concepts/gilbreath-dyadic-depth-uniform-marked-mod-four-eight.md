# Uniform marked folds at dyadic depth: the sharp mod-4/mod-8 connectivity jump

This is the dyadic counterpart to the [odd-modulus uniform marked-fold theorem](https://github.com/eliottcassidy2000/math/blob/17e91e0a327242677b5dfb5a98422cd693c4e04d/research/gilbreath-marked-sign-pooling-uniform-prefix-connectivity.md). Let the fold depth be a power of two n≥2, with n+1 integer seed cells and n+2 prefix addresses. A fixed menu of interval sums is supplied, as are all strict comparison signs. Uniformly over the strict sign patterns:

- **Mod 4:** the menu works exactly when all even prefix addresses belong to one connected component and all odd addresses to one connected component. The two components need not communicate. Thus intervals of width two already work.
- **Mod 8 (or any higher power of two):** full prefix connectivity is necessary and sufficient.

With e corrupt reports and s erasures, mod 4 needs every cut that splits either prefix parity class to have more than 2e+s report edges. Mod 8 and above need this for every nontrivial cut. These are exact information statements, not prime-tape height bounds.

## Why modulo four leaves one nonconstant gauge

Fix all comparison factors above the first fold to +1, so those upper folds use ordinary forward difference. The coefficient from every first-fold edge to the apex is odd: its magnitude is a binomial coefficient of degree n−1, whose binary digits are all 1. Flipping just one first-fold comparison therefore changes the apex functional by twice an odd multiple of the adjacent seed difference. In prefix coordinates this difference has charges 1,−2,1 on consecutive addresses, up to sign. After multiplying by 2 modulo 4, only the two outside addresses survive. Thus if two addresses i,i+2 are in distinct components, shifting one component by 1 and choosing one of the two compared sign sectors causes an undetectable apex change. These pairs connect each parity class.

Conversely after recovering all within-parity prefix differences modulo 4, two possible prefix registers differ by separate constants on even and odd addresses. Their seed difference is thus an alternating word (a,−a,a,−a,…) modulo 4. Its first signed fold is constantly 2a modulo 4, regardless of signs, so the second fold is zero. Every marked apex ignores this gauge.

## Why modulo eight sees the gauge

If a menu works modulo 8, the same first-gate flip argument still forces each parity class to be connected. The only possible remaining disconnection separates even and odd addresses. Shift one parity component by 1. The seed difference then alternates +1 and −1. Its first signed fold can be chosen as (2,−2,−2,…): signs are free. The second signed difference row then has one extreme coefficient ±4 and otherwise zeros; by the unique extreme path this gives ±4 at the apex. This is nonzero modulo 8 and higher powers. So separating the parity classes is no longer possible.

## Valid folded inputs and faults

For any desired strict sign pattern, construct one strictly positive realization by integrating the signed differences backwards and adding a large constant to each parent. Scaling this realization by a large multiple of the modulus, then adding any bounded representatives for a chosen seed residue, preserves all comparisons. Thus the prefix-shift witnesses produce actual strict positive folding tapes with identical supplied signs, not merely formal register values. On a small cut, standard overlap of error balls hides such a shift after up to e errors and s erasures. Conversely after dropping at most 2e+s disputed reports, every required parity class (or the whole graph, modulo 8) remains connected, so any two consistent candidates agree on the corresponding apex. This proves the sharp fault thresholds.

## Two flips remove the dyadic restriction modulo eight

In fact **full connectivity is necessary modulo eight at every depth n≥2**, with the same fault threshold. To see this, pick first-fold edge i in the range 0,…,n−1. Use (D=E−I) for the forward-difference operator, with E the right shift. In the all-plus marks, the coefficient from position i on row 1 to position 0 on row i+1 has magnitude one, using only right shifts, and the coefficient from position 0 on row i+1 to the apex also has magnitude one, using only the other term. Flip the mark of the first-fold edge i and the mark of position 0 on row i+1, and take the mixed difference of the four apex functionals. It is ±4 times the original adjacent seed difference. When i=0, take the second mark at position 0 on row 2 instead; both legs still have unique extreme routes.

In prefix coordinates this mixed difference has charges 4,−8,4, up to sign. Modulo eight this ties every pair of prefix addresses two apart, so it again forces connectivity within the two parity classes separately. The alternating gauge witness from above is independent of dyadic depth and then forces a connection between those two classes. For faults, apply the same argument after deleting a small cut. This is a genuine two-mark interaction cutoff, rather than a restriction to constant or alternating sign sectors.

## Modulo four also holds at every depth: use leftmost gates

There is no dyadic restriction to the mod-four answer either. Number the output rows 1 through n after the seed row. For each r, flip only the leftmost mark on row r, with all other marks positive. The downstream coefficient of that gate is a unit (its unique route to the apex runs along the left edge). Its incoming signed difference is the leftmost r-th forward difference of the seed. In prefix coordinates the resulting change in apex functional is therefore twice the coefficient vector of ±(X−1)^(r+1).

Modulo two, the n vectors (1+X)^j for 2≤j≤n+1 form a basis for the polynomials of degree at most n+1 divisible by (1+X)². This is exactly the space of even parity sum separately on the even- and odd-numbered prefix sites: evaluation at 1 imposes zero total sum, and the derivative at 1 imposes zero sum of the odd coefficients. In particular this span contains every X^i+X^(i+2). Therefore a cut that splits either parity class has nonzero pairing with some one-gate difference modulo four and produces the indicated indistinguishability, at **every n≥2**. The old alternating-gauge sufficiency already worked at every depth.

The same left-edge proof forces the parity connectivity modulo eight with no mixed differences at all; the alternating-gauge witness is then the only extra obstruction. For completeness the mod-two uniform condition is simpler: signs disappear, so the sole required target is (1+X)^(n+1). Each report component must have an even number of its nonzero coefficient addresses. The fault threshold uses the smallest cut of odd intersection with this address set. Thus the full three-level hierarchy is one Lucas cut charge modulo two, two connected prefix parity classes modulo four, and full connectivity modulo eight.
