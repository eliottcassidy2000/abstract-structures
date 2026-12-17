# The optimal Hölder loss can be exponentially larger than the true correction

The [one-bit bound](https://github.com/eliottcassidy2000/abstract-structures/blob/070711b092f545d3cde16a439295ec89e60598a3/research/parity-holder-nullity-sharp-comparison-gap.md) is additive. The [principal-partition formula](https://github.com/eliottcassidy2000/math/blob/9288985a5ecf6ff2863761ca927f6249c4bd9e0a/research/parity-gaussian-principal-partition-and-exact-holder.md) also gives an exact multiplicative comparison in the following regime. Keep positive named costs a_i fixed, and scale the type factors to z_i=exp(−L a_i) as L→∞. Parallel columns may be retained or merged by adding their costs.

Let d_a be the least total cost of a nonzero dependency support, and M its multiplicity. Write

    β = min_(proper flats F) a(E−F)/(r−rank F).

Here E is the column set, r is its rank, and a(E−F) sums the named costs. Equivalently β is the least ratio a_j/r_j of a positive-rank block in the weighted principal partition. Let R be the total rank increment of blocks attaining this ratio. If Z is the exact positive dependency enumerator and H is the optimized Hölder log bound, then

    log Z ∼ M exp(−L d_a),
    H ∼ R exp(−L β).

In particular, if β<d_a the multiplicative loss H/log Z grows like (R/M)exp(L(d_a−β)), even though the absolute loss tends to zero. If β=d_a the ratio tends to R/M. This is a statement about the log correction, not the full exponential moment including its independent cosh product.

**Proof.** The first formula follows by separating the finitely many least-cost nonzero words in Z−1 and using log(1+u)∼u. Scaling all costs together does not change the principal blocks; applying the exact formula to each block and expanding log(1+exp(−L a_j/r_j)) gives the second. To identify β directly, the minimum feasible t for basis marginals satisfying p_i≤t a_i is max_S dim(C_S)/a(S), by the [named capacity criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/3e6f30f0d33ffea79b07c15687f9dbeb0dc49476/research/parity-gaussian-weight-ordered-local-rate-certificate.md). Inverting gives min a(S)/dim(C_S). Replacing the complement of S by its closure keeps its rank and can only shrink a(S), proving the flat formula. The principal-partition minimizer has maximum p_i/a_i equal to that same minimum feasible t, since its last positive block saturates this ratio on the complement of the preceding flat. Taking reciprocals identifies β. A cheapest nonzero support yields β≤d_a (use that support as S and dim C_S≥1).

**Circuit instance.** For one circuit of m distinct generator types with unit costs, d_a=2, M=binom(m,2), β=m/(m−1), and R=m−1. The relative loss therefore grows exponentially in L for m≥3 even in the nullity-one setting, while the maximal additive loss over all tilts is governed by the [single-circuit finite optimization](https://github.com/eliottcassidy2000/math/blob/1e6ed2da3232504fc1ca12104850a6f1d043feb7/research/parity-holder-single-circuit-sharp-finite-loss.md). The distinction is which quantity is being approximated: additive log accuracy does not preserve the first nonzero coefficient of the dependency contribution.

This is a random-model certificate theorem, not a deterministic Liouville estimate.
