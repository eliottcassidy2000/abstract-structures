# Comparing exact CRT optimizer branches by transporting the whole tail

The [finite optimizer roster](https://github.com/eliottcassidy2000/math/blob/3a3fd3ca2930e521b27a89cb76f868283bd2c0a5/research/gilbreath-crt-effective-finite-optimizer-roster.md) reduces the length-23 carrier crossover to finitely many greedy continuations. The [certified cap-tail rate](https://github.com/eliottcassidy2000/abstract-structures/blob/7181167fdc021058a04d8da337adfca119731322/abstract-concepts/gilbreath-greedy-crt-certified-cap-tail-rate.md) improves enclosure of each separately. Here is a different test, on **exact rational prefix data only**, that compares two prefixes against the *same* arbitrary continuation.

Let a prefix have rational mass S and product vector (Z1,Z2,Z4), with score −1+4Z1−4Z2+Z4. Put both prefixes at a common cutoff and allow only unused primes above it. For a continuation with weights x in (0,1/4) and finite total mass, write G(c)=∏(1−cx). If
    (a,b,c)=(4ΔZ1,−4ΔZ2,ΔZ4),
the difference in continued scores is aG(1)+bG(2)+cG(4). This is nonnegative for *every* finite or summable positive continuation in the enlarged real-weight class **iff**
    a≥0,   3a+2b≥0,   a+b+c≥0.
If there are at least two positive entries and (a,b,c)≠(0,0,0), the inequalities imply a strict difference.

## Proof and sharpness

Divide by G(1)>0. The continuation gives a point (u,v)=(G(2)/G(1),G(4)/G(1)). Each factor is nonnegative, decreasing on [1,4], and the product is convex there: the second derivative sums terms with two distinct factors differentiated, each term nonnegative. This implies 0≤v≤u≤1 and v≥3u−2 by the secant inequality at 1,2,4. This is exactly the triangle with vertices (0,0), (2/3,0), and (1,1). For a tail of length at least two, strictness holds (also for a summable infinite tail: fix two factors and bound the rest of the product below by G(4)>0, then pass to the limit). All vertices are reachable in the closure in the enlarged model: arbitrarily many equal fixed weights for (0,0), a single weight tending to 1/4 for (2/3,0), and the empty tail for (1,1). Evaluating the linear form at the vertices gives the three inequalities. Exact integer cross-products independently checked the interior inequalities on 7,560 three-slot rational examples. The full triangle is an outer bound for actual prime tails, not an attainability assertion about primes.

## Applying it to the finite roster

If the dominating prefix has at least as much mass and replacing the weaker prefix preserves admissibility, transplant the weaker branch's summable optimal tail, not the dominating prefix's own greedy digits. A strictly positive resulting score at that total leaves room for more mass: a sufficiently large unused prime adds a positive arbitrarily small weight, by continuity. Truncating the positive-score tail gives finite winning approximants beyond the weaker branch's value. So that branch cannot be a global maximizer. Equal prefix masses automatically preserve the mass range in this comparison. Outside the cone the test gives no verdict; no ties in the concrete roster are claimed decided here.

In particular, at equal S and equal affine reads U,V, the difference vector is λ(2,−3,1) with ΔW=6λ. Thus the curvature coordinate W alone orders the extensions with two or more weights, exactly and without a small-tail expansion. If S and all three product coordinates agree, both prefixes have the same complete continuation problem above the common cutoff, regardless of how the labels below it differ.

## Three transfers from the archive

- [Near-transitive tournament odd-cycle conflict board](https://github.com/eliottcassidy2000/math/blob/0be0fb4c83bc20a21fb19d76d6e7d3aa5ffd639e/04-computation/monodromy_full_omega_s90b.py): all odd-cycle supports share the two reversed-edge endpoints; compressing to that common intersection is safe for independence, not for counting lengths. Here the three vertices suffice for the sign of a linear score, not for identifying a tail.
- [Berggren non-backtracking branch character](https://github.com/eliottcassidy2000/math/blob/0be0fb4c83bc20a21fb19d76d6e7d3aa5ffd639e/01-canon/theorems/THM-4808-berggren-tree-is-non-backtracking-branch-character-pole-frame-every-modulus-obstruction-cusp-pairing.md): the signed determinant is multiplicative under continuation but isn't recovered by any one fixed residue observation. Here preserving a multiplicative transport state matters too: matching the constant and slope doesn't determine the sign on longer tails.
- [Zero/nonzero mask companion powers](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_zero_and_nonzero_mask_union_smith_20261210.md): eliminating unit pivots leaves a low-dimensional state whose repeated update is exact. Here the exact residual state is the diagonal update on (Z1,Z2,Z4); retaining fewer affine coordinates first breaks at the second slot.
