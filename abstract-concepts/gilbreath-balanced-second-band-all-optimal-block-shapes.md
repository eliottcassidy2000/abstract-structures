# All optimal block shapes in the second balanced pair-XOR band

The [second-band optimum](https://github.com/eliottcassidy2000/math/blob/5d3189337cc937c8ac4eceed7dcb4e08543d2f99/research/gilbreath-pair-xor-balanced-second-exact-omission-band.md) gives the number of queried pairs, and the [endpoint count](https://github.com/eliottcassidy2000/math/blob/923843d95db2c4c02f7049ee4a4deb27ce9dfd21/research/heraclitus-gilbreath-pair-xor-endpoint-enumeration-discrete-gaussian.md) describes the earlier r=s−1 profile. Here is the full support of the optimizer shapes at r=s+j in the sharp band (even shore size s≥10, j≥0, r no greater than floor((4s−4)/3)). In fact the sufficiency below holds anywhere the same mixed-pair upper bound is attained.

Set n=s−j−2 and k=j+1. For the two leftover shore sizes write x≥y, x+y=n. The possible y are exactly the integers satisfying

    k ≤ y ≤ floor(n/2),       k(n−2y) ≤ y(y−1).

For every permitted y there is a bank, and **every** simple leftover graph with the prescribed degrees works. Equivalently the smallest possible y is

    max(k, ceil((sqrt((2k−1)^2+4kn)−(2k−1))/2)).

For example, with s=20 and j=3, the two leftover shores may differ by at most five: x=10, y=5 works exactly at the inequality, and x=11,y=4 does not.

## Complete classification

Equality in the mixed-two-site maximum-degree bound forces a saturated omitted complete cross block with maxima a+b=r+2 (see [the degree-sum derivation](https://github.com/eliottcassidy2000/abstract-structures/blob/69de869e8b482229bb00fcf7e08c4aaf9ffcf9c7/abstract-concepts/gilbreath-balanced-pair-bank-cross-block-beyond-boundary.md)). Its leftover shore sizes x=s−b, y=s−a carry omitted degrees x+j and y+j. In the complement of the **leftover** graph these degrees become y−k repeated x times, and x−k repeated y times. They are nonnegative iff y≥k; their sum is 2xy−kn, even because k and n have opposite parity. The only nontrivial Erdős–Gallai breakpoint is the prefix of the y higher degrees, by [Tripathi–Vijay's breakpoint criterion](https://web.iitd.ac.in/~atripath/publications/note_Erdos-Gallai.pdf#page=1). The inequality is

    y(x−k) ≤ y(y−1)+x(y−k),

which simplifies to the stated bound. When x=y the formula still holds; the degree sequence is then regular, and the candidate breakpoint condition is automatic.

The two-site constraints are automatic for such an omitted graph. To check larger relevant cuts, note y≥3: for j≥2 this follows from y≥k, while j=0,1 and s≥10 exclude y≤2 directly by the inequality. Thus the largest omitted degree s−y≤s−3. For a relevant cut of smaller size q∈[4,s], at least q(2s−q−(s−3))=q(s+3−q) queried edges cross. Its endpoint bounds 4s−4 and 3s both exceed the demand 3s−4−j; concavity handles all q. Hence no hidden larger-cut restriction removes any graph of the prescribed leftover degrees.

For a fixed **ordered** pair of maxima, the exact number of labeled optimal banks is consequently binom(s,b)binom(s,a) times the number of simple labeled graphs on the leftovers of degree sequence (y−k)^x,(x−k)^y (the complementary picture). This makes the graphicality gate separate from the count; unequal orderings count separately.

## Extremal imbalance changes shape

For fixed j and s→∞ the most unbalanced possible block has its smaller leftover size ~sqrt((j+1)s). For j/s→θ in (0,1/3), the maximal signed block-size difference divided by s tends to

    (1−sqrt(θ))²   for θ≤1/4,
    1−3θ          for θ≥1/4.

Indeed the minimum y/s tends to max(θ,sqrt(θ)−θ). Below 1/4, the mixed degree breakpoint is binding; above it, mere nonnegativity of the complementary leftover degrees is binding. This is the **support** of optimum shapes, not the typical distribution among uniformly chosen optima.

The [Moore row and marked partition](https://github.com/eliottcassidy2000/math/blob/1c57c70210b839d62119fe159971ed117902d7a7/research/moore-57-52-pin-exact-marked-partition-charges.md) offers the analogue of an aggregate degree test that still needs a named partition; the [Ferrers cut semigroup](https://github.com/eliottcassidy2000/math/blob/a35e93704fb0b1b87624e640805ed55b4bd753ec/research/determinant-cover-positive-ferrers-read-semigroup.md) suggests checking a single binding capacity; the [independently marked conic normal cone](https://github.com/eliottcassidy2000/abstract-structures/blob/5978178bb72e032edfb191241806a9ccabe7dc20/abstract-concepts/witt-marked-conic-normal-cone-exact-relations.md) is a different instance where fixing coarse invariants leaves a marked family to enumerate. These are proof-design parallels, not arithmetic transfers to prime gaps.
