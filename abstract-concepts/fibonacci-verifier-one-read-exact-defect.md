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

## Generalization: every finitely generated monoid, still only one extra read

The [binary subset chain](https://github.com/eliottcassidy2000/abstract-structures/blob/56ebc332e3a0990aeed2273d967e0f3033f1405b/abstract-concepts/singleton-multicover-binary-subset-chain-compiler.md) makes this simpler and removes the Fibonacci restriction. In that compiler, every production set J_i is the whole earlier list or the list without its first entry. Set y_1=1; impose y_i=Σ_(j∈J_i)y_j−e_i with e_i∈{0,1} and y_i≥0. As before set x_i=y_i except for x_d=y_d+1 on the last probe, which is never a production input. Every complementary pair has both sides at least k exactly as above.

Inductively the attainable totals of each prefix are **all** integers from 1 to its original normalizer Q. An append using the whole prefix turns S into 2S−1 or 2S; these pairs tile [1,2Q]. An append omitting the first entry turns S into 2S−2 or 2S−1; for S=1 keep only 1, and for S≥2 these pairs partition [2,2Q−1]. The latter restriction is precisely nonnegativity of the new entry. This proves the induction, including Q=1. For any q, the exact ray extends the first q receipts to every k. The construction uses at most 2(1+ceil(log₂ q)) probes.

Taking the disjoint product join of blocks for generators q_i gives the stronger realization
```
B(k)=2k+1[k is not in <q_1,…,q_s>]
```
for every nonnegative k, with at most 2Σ_i(1+ceil(log₂ q_i)) probes. The support count in the product join need not be logarithmic. This is an amplitude statement, distinct from [how late it can first stabilize](https://github.com/eliottcassidy2000/math/blob/cab3d1fca3f7a896c9f16404e2652637ca2a82dd/research/riemann-singleton-multicover-superexponential-onset.md). The bound does not say that compiler's anti-Hadamard example has defect one, or that the much more restricted fixed Rule 30 pivot realizes these supports.

## One shared face with linear support count and one-read defect

The [shared consecutive-generator face](https://github.com/eliottcassidy2000/math/blob/89d56b531e8b58ab51e98008c32e058e082c4a6d/research/singleton-verifier-binary-shared-face-exponential-transient.md) extends to arbitrary generators, including closely packed ones. Let q=min_i q_i; discard repeats and call d_i=q_i−q for the other generators. Start with free atoms u_0,u_i. In the binary q-chain replace every occurrence of the first atom by the subset consisting of all the free atoms. In addition, for each i attach an independent binary chain of normalizer d_i+1 starting from u_i. Its starting atom is already present and is not counted twice. All production constraints are the same complementary exchanges.

At zero defect the total of the Y side is exactly q u_0+Σ_i q_i u_i, since the core contributes q Σ u_i and the branch for i adds d_i u_i. Conversely any nonnegative integral starting atoms give the forced nonnegative integral production values, and their copy on both sides solves the exact constraints at that total. Thus the exact monoid is the prescribed one. There are at most
```
2 [s + ceil(log₂ q) + Σ_(i with d_i>0) ceil(log₂(d_i+1))]
```
probes for s distinct generators and at most twice as many supports. Unlike a product join, the actual support list is linear in the number of probes.

For k not in the monoid (so q>1), set u_0=1 and all other atoms zero, and perform the binary one-read repair in the core at the unique residual level 1≤k_0<q congruent to k mod q. Every branch can be identically zero: it refers only to its own zero atom and its own productions, never to the extra-read last core probe. All branch exchanges therefore pass as well. Add exact covers of level q to get k. This achieves cost 2k+1 and proves the same sharp full curve for the *shared* compiler. In particular for two generators q and q+d the budget depends on log(q) and log(d+1), not on two separate copies of the long core. Independent work gives a [different, more general repair for complemented DAG banks](https://github.com/eliottcassidy2000/math/blob/a970f15cbcbea818cccc71f635b256691b878274/research/singleton-multicover-logarithmic-arbitrary-semigroup-exact-cost.md); the new feature here is compiling the shared low-support face for arbitrary differences.
