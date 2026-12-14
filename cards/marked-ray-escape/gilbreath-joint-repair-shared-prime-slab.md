# A target-clock check can be preserved if the marked joint residues really span a plane

The [coprime joint-syndrome lemma](https://github.com/eliottcassidy2000/math/blob/dbd974d8603f861be1ceaf1e2356bfc808d6dbe9/research/gilbreath_wall_repairs_joint_syndrome_sumset_single_power_rank_cost_20261214.md) gets pure scalar repair from projected support when syndrome and scalar primes are distinct. At a shared prime, the missing property can be expressed exactly by the direction of the stabilizer. Here is a sufficient slab criterion for **one linear check at the same odd prime**.

Let B_j⊆F_p² be each physical block's possible (check increment, scalar increment), including zero. Assume at least one block B_0 contains an affine line of p points whose direction is not the pure scalar axis. In every other block, let m_j count its distinct residues in the quotient by that line direction (a single F_p clock). If Σ_{j≠0}(m_j−1)≥p−1, the joint sumset is the whole plane, and every scalar value has a single-board repair with check preserved. Proof: Cauchy–Davenport fills the quotient, while B_0 supplies the entire marked line in each resulting translate. An affine offset of the line merely translates the quotient and has no effect. For more check coordinates, the same proof works with a supplied affine hyperplane and its one-dimensional quotient. This is a requirement on *joint* marked block reads, not on their separate projections.

There is also a criterion that does not require one full line inside a block. For every one-dimensional **nonscalar** subspace L, write π_L for quotient by L. Suppose
```
 Σ_j(|B_j|−1) ≥ p²−1
 and
 Σ_j(|π_L B_j|−1) ≥ p−1   for every such L.
```
Then every (0,z) is attainable. Indeed let K stabilize the sumset. A subgroup containing the scalar axis suffices because zero is attainable. If K=0, [Kneser's inequality](https://www.mathnet.ru/php/archive.phtml?jrnid=mat&option_lang=eng&paperid=182&wshow=paper) forces size at least p², which contradicts trivial stabilization. If K is a nonscalar line, the same inequality in the quotient forces size p there, again implying the sumset is the full plane. These cases exhaust subgroups of F_p². In the nonscalar-line case one also sees why the quotient, not the original scalar projection, is the right read.

Sharp directional obstruction: if every B_j lies in a single diagonal line {(x,cx):x∈F_p}, c≠0, both marginals can already be full in every block, and any number of blocks still cannot give a nonzero scalar at zero check. So projected support alone cannot substitute for a joint direction at the shared prime. The four-vertex marked analogy is exact in the role of the two probes: their values can both be present individually while constrained to one diagonal relation. This does not assert that actual prime-gap sign blocks supply the slabs or directional bounds.
