# Recovering affine tangent incidence from marked angular carries

**Dictionary.** Pair carries in the row-weighted scalar angular image recover an [abstract projective reduction tree](https://github.com/eliottcassidy2000/abstract-structures/blob/bb81142444f757a092133eaa1565db8847ee2b95/translations/absolute-shtuka/angular-pair-carries-decode-projective-tree.md). A stronger erasure test recovers the **affine lines inside every child fiber**, and the projective lines at the roots. The branching numbers do not supply these incidences.

Let B=(Z/p^b)^R, R≥2, p odd. Use angular weight j with 1≤j≤p−2, and put k=p−1−j. A mark of depth d has row-weighted singleton step p^S, S=(R−1)b+d−1. For d≥2 take a full sibling fiber over any fixed parent at depth d−1. Allow a change p^(S−d) u_x on its depth-d marks and require exact zero on every other mark. The possible leading amplitudes u mod p in that fiber are **exactly**
    
    { u : Σ_x u_x P(x)=0 for every polynomial P of degree ≤k on F_p^(R−1) }.

Thus the least number of erased marks is k+2, and the sets of exactly k+2 marks supporting a nonzero carry are precisely **collinear** sets in the affine fiber. These are exact-support integral tests, not only mod-p feasibility. On the root layer use the same rule d=1, with the homogeneous degree-k moments on projective points instead; the minimum sets are precisely the collinear sets there too.

## Why the whole tangent chart is seen

Normalize one parent coordinate to 1 and write each lifted direction as v+p^(d−1)x with x in the complementary coordinate space E; E identifies the fiber with F_p^(R−1). In the reciprocal inverse, a row whose effective read depth is t acts after singleton normalization as p^(t−1) times its terminal digit kernel. This is the [marked reciprocal formula](https://github.com/eliottcassidy2000/abstract-structures/blob/bb81142444f757a092133eaa1565db8847ee2b95/translations/absolute-shtuka/angular-pair-carries-decode-projective-tree.md), also used for the [rank-two sibling moments](https://github.com/eliottcassidy2000/math/blob/1721af551b735a94035b2cd1addad8c256f0b689/research/scalar-angular-sibling-family-prefix-carry-and-moments.md).

For t<d the kernel is constant on this sibling fiber. For t=d write the primitive reciprocal functional as L. Unless L(v) is zero mod p^(d−1), the terminal digit reads as zero everywhere. If L(v) is zero there, the kernel on the fiber is the k-th power of

    L(v)/p^(d−1) + (L mod p)(x), mod p.

Every nonzero linear form on E occurs here: prescribe it on E, extend it so that its reduction annihilates v, and use the coordinate of v equal to 1 to impose L(v)=p^(d−1)a for any a. Normalizing the resulting row only rescales its kernel by a unit. The affine k-th powers with nonzero linear parts span all polynomials of total degree at most k. Indeed differences of (a+ℓ)^k in a supply the constant (k! is nonzero); now all affine powers, including constant ones, are available. Interpolation in the coefficients of an affine form proves spanning because the homogeneous degree-k coefficient polynomial has every individual degree <p and the multinomial coefficients are units.

After allowing d digits, integrality of the t=d rows is exactly the indicated leading moment condition. Conversely every moment-kernel word has total mass zero mod p. Lift it to integers and correct one of its occupied coordinates by a multiple of p so that its sum is exactly zero. This creates no new support. All rows with t<d now cancel exactly, while rows with t=d cost just the one tested digit. The same argument at the root uses the elementary homogeneous powers and needs no earlier cancellation.

## Decode the lines

Any set of at most k+1 marks can be separated point by point: for a target x, take one affine (or homogeneous at the root) linear factor for each other point, vanishing there but not at x; pad to the test degree in the homogeneous case. If a k+2-set is not collinear, for each target x there are two other points whose line misses x. A single permitted linear factor covers that pair, so the same separating construction stays within degree k. Conversely the degree-k restrictions to an affine or projective line have rank k+1, and any k+1 points there are independent. Thus each k+2-subset on a line is a minimal-support carry. For two points, recover their line by adjoining every third point that occurs in such a set containing the pair. Completion is possible because k+2≤p in an affine fiber.

For example at p=3, j=1, R=3, each nonroot sibling fiber has nine points. Its depth-d test recognizes the twelve triples forming the lines of the affine plane of order three, not all 84 triples. The root layer has thirteen points; its test recognizes collinear triples, from which the four-point projective lines are recovered.

This determines intrinsic affine incidence within every fiber and intrinsic projective incidence at the roots. It does not identify a common affine coordinate system between two different fibers or any released Lean projective observable.
