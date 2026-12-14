# Two eigenpoint patterns govern odd-field quadratic descent

The [odd-field coset cycle index](https://github.com/eliottcassidy2000/math/blob/8e8dc747f0a547afff07898e8a53aab2653e2462/research/pgl2_quadratic_frobenius_coset_cycle_index_all_fields_20261214.md) and the [F9 obstructed pentagon](https://github.com/eliottcassidy2000/math/blob/b66853f5a2346ec1899d6c02fd31322ba5108252/research/pgl2_f9_fixed_classes_without_fixed_charts_harmonic_pentagon_20261214.md) show that odd characteristic has two dominant descent obstruction types. Use F=F_(q²), q odd, and σ the qth power.

A lift T with T² of odd order d has T^d a semilinear involution. Such an involution is pure Frobenius up to projective conjugacy (also follows directly from the coset census: the only class with identity square is pure). Hence no obstructed class has such a lift. The remaining types have T² of even order and their cycle shapes force bank size 0, 1 or 2 mod 4. In particular size 3 mod 4 **never** obstructs, over any odd quadratic field.

Let N=(q²−1)/4 and let O be the total count of obstructed projective subset classes. As q tends to infinity through odd prime powers,

    O ~ 2^N [ 2/(q−1) + 1/(q+1) ] ~ (3/q)·2^N.

The split order-two square contributes 2^N·2/(q−1) and the nonsplit one 2^N/(q+1). In the first case the eigenpoints can be selected independently; in the second they must be taken together. This is the source of the 2:1 ratio, not a difference in the generic four-cycle budget.

## Proof of the leading term

For either of the order-two square classes, fix a lift T and choose a uniformly random union of its cycles. The forced linear involution is t=T². Any g∈G other than 1,t agrees at at most 2q+6 sites with one of the four powers of T: use at most two fixed points for each ordinary nonidentity projectivity and at most q+1 for each semilinear one. For the latter bound, three fixed points can be sent to (∞,0,1), after which only pure σ can realize the marked semilinear map. Thus at least N−O(q) of the four-cycle bits share a component with some other bit in the graph of required equalities for g to preserve the bank. This costs at least (N−O(q))/2 fair bits. A union bound over fewer than q^6 possible g shows that almost every such bank has exact linear stabilizer <t>. The only lifts preserving that bank are then T and T³; both have order four, so no invariant chart is possible.

The split lift has polynomial (1+z)^2(1+z^4)^N and class weight 1/[2(q−1)]; the nonsplit lift has polynomial (1+z²)(1+z^4)^N and class weight 1/[2(q+1)]. All possible other obstructed lifts have even d≥4 and at most 2+(q²−1)/8 cycles, contributing exponentially less in total to the coset average. Each stable projective class contributes exactly |G| pairs (representative, preserving lift), so the two leading terms add with their given weights regardless of stabilizer size. This is the same pair accounting as in [the even-field bound](quadratic-descent-obstruction.md), with a different eigenpoint record.

Relative to all Frobenius-stable classes, the obstruction fraction is asymptotic to (3/2)q²·2^(-(q+1)^2/4). Indeed pure Frobenius is the sole leading contributor to the stable count, 2^(1+(q²+q)/2)/[q(q²−1)]; every other coset cycle type has a gap of order q². This concerns projective classes over the quadratic field, not descent for arbitrary algebraic structures.
