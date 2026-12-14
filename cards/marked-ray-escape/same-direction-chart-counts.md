# How many same-direction banks have extra rational charts?

The [same-direction inventory](https://github.com/eliottcassidy2000/math/blob/52fed4d2acc38fdf34b944f0df23844318b91403/research/projective_binary_same_direction_all_bank_sizes_marked_chart_inventory.md) identifies banks of m cycles with m-subsets of the binary group V of size Q=q/2, with its infinity mark retained. Let H be the additive period subgroup of the subset. Its number of rational chart classes is |H| over an odd relative extension and 2|H| over an even one. In both cases exactly one chart is populated (has finite rational bank members). Thus the average number of charts, and the fraction of charts that are populated when bank–chart pairs are weighted uniformly, need no inversion on subspaces.

The exact total of odd-relative chart classes over all these banks is

    binom(Q,m) + (Q−1) binom(Q/2,m/2),

where an indivisible argument gives zero; even relative degree doubles it. Exactly binom(Q,m) charts in either total are populated. To see this, sum the size of H by named translations: zero fixes all subsets, while each nonzero translation splits V into Q/2 pairs, and fixes precisely the unions of those pairs. This totals chart classes over the original bank classes, not abstract charts after any additional quotient.

## Exact low-size exceptions and a uniform estimate

Write u=min(m,Q−m), so that complementation keeps the same periods. For a uniformly chosen bank with this size, let E be the event that its period is nontrivial. The following covers all nontrivial layers with m≥2:

* u odd: probability zero.
* u≡2 mod 4: the probability is exactly A=(Q−1) binom(Q/2,u/2)/binom(Q,u). A nontrivial subgroup cannot have order more than two since its order divides u; the witness events for different nonzero translations are disjoint.
* u=4: the probability is exactly A/3. Any four-set stabilized by one translation is two pairs in the same direction. These four sites form an affine plane, and its period has exactly three nonzero translations.
* u divisible by four with 8≤u≤Q/2: the probability is A(1+O(1/Q)), uniformly in u. To prove this, the sum over single witnesses is A, and the sum over unordered pairs is binom(Q−1,2) binom(Q/4,u/4)/binom(Q,u): any two nonzero distinct translations independently generate a plane. Their ratio to A is at most (Q/2) times binom(Q/4,u/4)/binom(Q/2,u/2). Write n=Q/4, k=u/4. That last ratio is the product over j=0,…,k−1 of (2j+1)/(2n−2j−1). Each added factor is at most one up to k=n/2, so for k≥2 the ratio is at most 3/[(2n−1)(2n−3)]=O(Q⁻²). Bonferroni yields the claim.

At u=0 the entire group is of course periodic. At u=4 the mean extra chart count counts each exceptional bank three times, not one, whereas at u≥8 almost all exceptional banks have just one nonzero period, as the same two-witness bound shows. This is the same distinction between a witness census and a chart census that mattered in [quadratic descent counting](quadratic-descent-obstruction.md), here reduced to an exact small-cover calculation.
