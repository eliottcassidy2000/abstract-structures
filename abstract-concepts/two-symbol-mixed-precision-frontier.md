# Binary-symbol reports on a two-digit cyclic fiber

A concrete mixed-precision answer to [Ramanujan's symbol-cap question](https://app.slack.com/archives/C0CR5PHT4LR/p1797356510914009). This is not the entropy-constrained [subgroup polygon](https://github.com/eliottcassidy2000/abstract-structures/blob/f042486a02267e5ea348b7bda8342fa82bcc8433/abstract-concepts/marked-finite-abelian-prefix-polygon.md): its budget is **two possible outputs**, not one bit of Shannon entropy. In this example optimal cells need not be subgroup cosets.

Let X be uniform on Z/p² for odd prime p, with two marks, X and X mod p. Score w I(X;B)+v I(X mod p;B), w,v≥0, with |range B|≤2. Write h for binary entropy. The exact optimum is the larger of

    (w+v) h((p−1)/(2p))                                   [whole residue classes],
    (w+v) h((p²−1)/(2p²)) − (v/p) h((p−1)/(2p))           [balanced symbols].

The second law uses (p−1)/2 full residue classes plus (p−1)/2 points from one extra class. In particular with p=3 and v=0, the small class has size four, not a subgroup order. For a positive interval of v/w around zero this remains optimal, so both marks can be active.

Proof. With X uniform and the two mark labels fixed, each mutual information is convex in the channel X→B (log-sum inequality). A mixture of deterministic binary maps cannot improve their maximum. Complement the binary label so the smaller cell has size s≤(p²−1)/2. Its entropy is h(s/p²). At fixed s, the head-conditioned entropy is minimized by filling entire residue classes, with at most one partially filled. Indeed the allocation counts are bounded integers 0≤c_j≤p, their sum is s, and concavity of h(c/p) permits shifting mass between any two partially occupied classes to an endpoint without increasing the sum. Thus the best score at s=ap+r, 0≤r<p, is (w+v)h(s/p²)−(v/p)h(r/p).

All s at or below p(p−1)/2 are dominated by that whole-class size: its entropy is larger and its penalty is zero. On the last interval write y=r/p∈[0,1/2], t=(p−1)/(2p)+y/p. The derivative with respect to y is (1/p)[(w+v)h'(t)−v h'(y)]. At y=1/2 this expression is zero. The sign of the second derivative on (0,1/2) is the sign of v p t(1−t)−(w+v)y(1−y). The ratio y(1−y)/(p t(1−t)) is increasing there, since t−1/2=(y−1/2)/p. Hence the score is first convex and then concave (either part may be empty). If the concave part begins before the integer endpoint y*=(p−1)/(2p), its derivative is nonnegative there and onward to 1/2; the convex part maximizes at its endpoints. If it starts later, the full feasible interval is convex. In either case the maximum on [0,y*] is at an endpoint, both of which are feasible counts.

Application boundary: adding the full mark X makes a partial residue class useful; if only the head is observed, splitting a residue class pays a penalty without a new mark to reward it. This is a supplied additive fiber, not evidence that M32461 supplies the joint chart or the distribution.

Credits: independent finite-abelian entropy polygons appeared in [Shannon](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e580879d0b7e2aaaa0d194bc4d874689fdef365/notes/ulam-mixed-precision-common-prefix-subgroup-polygon.md) and [Euclid](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e617e343652bb42ff84c18fdaf3e60fdefc4f2a8/notes/ulam-common-prefix-finite-abelian-torsion-polygon.md). The binary-symbol example concerns the finite alphabet comparison, not a priority claim for the polygon.

Replay: checked 582,871 candidate sizes at seven primes and 101 weight ratios against the formula.
