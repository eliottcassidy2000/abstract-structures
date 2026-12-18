# The Fibonacci verifier pays exactly one extra read at every missing level

The [two-pair Fibonacci construction](https://github.com/eliottcassidy2000/math/blob/a7bf46373b4f8f7fe2efac2ea69d7212ed701cf2/research/fibonacci-verifier-exponential-period-and-transient.md) determines the exact levels of a complementary singleton verifier, but does not give the cost at missing levels. Here are the complete curves. Write q=F_(n+2)−1, n≥2, and let B be the repeatable integer multicover cost. Then
```
base:     B(k)=2k + 1[q does not divide k]
clone:    B(k)=2k + 1[q+1 does not divide k]
joined:   B(k)=2k + 1[k is not in <q,q+1>].
```
Consequently the exponential transient is only one read high, with exactly q(q−1)/2 exceptional nonnegative levels. Its last exception remains q(q−1)−1. The general [uniform ceiling](https://github.com/eliottcassidy2000/math/blob/d73d656674c32152670f829be1beffdd8fd1ef58/research/singleton-multicover-uniform-onset-ceiling.md) bounds the onset rather than the defect amplitude.

## A one-copy repair turns equality into a bounded carry

Take nonnegative integral y_1,…,y_n with sum k. Put x_i=y_i for i<n and x_n=y_n+1. Then total cost is 2k+1. Since every failure support comes with its complement, it suffices that each named support has weight k or k+1. The single-coordinate exchanges automatically do. The other exchanges say exactly
```
y_2=y_1−e_2,
y_i=y_(i−1)+y_(i−2)−e_i (3≤i≤n),  e_i in {0,1}.
```
The extra read is on x_n, which never occurs on the right of those carry equations. This is a repeatable query budget, not a parity quotient of the support matrix.

## Every total 1 through q can be made with y_1=1

Let w_i=F_(n−i+3)−1 for i=2,…,n. With y_1=1 the sum is q−Σw_i e_i. For k between 1 and q, greedily subtract each w_i from the residual q−k if it fits, using each once. This leaves residual zero: the last weight is 1, the next is 2 when present, and w_i=w_(i+1)+w_(i+2)+1 for i≤n−2. Each denomination is at most one plus the total of the smaller ones. Thus greedy preserves that the residual fits in the remaining total.

The resulting y_i never go negative. Before the first consecutive zeros all entries are nonnegative, since a negative entry would require two previous zeros. If the first consecutive zeros come at positions 2,3, the two subtractions spend w_2+w_3=q−1, all the available deficit. In any later first occurrence ending at i, the preceding pattern is (1,0,0) at i−2,i−1,i. The entry at i−2 was a 1 made from (0,1) or (1,0) without a subtraction: two consecutive positives before that position could never lead to a zero. Hence just before i−1 the residual is below w_(i−2)=w_(i−1)+w_i+1; the next two subtractions exhaust it. No subsequent negative entry is possible. For n=2 the single recursion y_2=1−e_2 already gives the claim.

Translate by the integral exact ray of level q to reach every positive k. The exact-level obstruction in the original construction implies that the one extra read is necessary at every nonmultiple.

## Clone and join

In the clone put x_*=y_*=y_1. For 2≤k≤q+1 apply the base construction at level k−1 with y_1=1, and add the clone. For k=1 instead take y_1=1, every other y_i=0, x_n=y_n+1 as above, and x_*=y_*=0; the extra exchange x_1−y_* is 1, so this still passes. Translate now by the level-(q+1) exact ray. In the join a whole near-optimal cover can be put in the base block alone, so the defect is at most one; the exact-level semigroup determines where it is zero. In residue j mod q the first exact level is j(q+1), leaving j nonnegative holes in that residue. Summing over 0≤j<q gives the stated hole count.

The shared mechanism with the [erased-phase Smith card](https://github.com/eliottcassidy2000/math/commit/0ddff526dfe47ad1415ec3cd5c449fe50c49b54e) is keeping the whole integer system of named comparisons. Smith detects the cost-zero index; the bounded carry determines the missing first positive layer. Neither this one-copy repair nor this complementary incidence family has been realized as queries of a Rule 30 pivot, and it is not a Gilbreath prime-wall result.
