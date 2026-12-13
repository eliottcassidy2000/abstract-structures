# Reliability curve ↔ Rényi window ↔ canonical mask

**Carrier.** Equilateral marked, locally disjoint rectangular multiplication blocks of row/column sizes u_i,v_i and common inner width j. The squared-norm masses are m_i=j u_i v_i. Use M=∑m_i and p_i=m_i/M.

**Forward and inverse maps.** The KL-ball maximization giving R(η) has conjugate J(λ)=sup_η(R(η)−2λη)=log₂ M+½ H_q(p), where q=(1+λ)/(3/2+λ). The inverse is R(η)=inf_λ(J(λ)+2λη). At known M this preserves exactly the multiset of areas and the pointwise order on the Rényi window [2/3,1]. It forgets the row–column factorization and registration. The sums ∑p_i^q are finite exponentials. A Hankel moment solve recovers up to K distinct areas from 2K−1 exact conjugate samples plus the known sum at q=1.

**Without norm calibration.** If j is fixed and symmetric widths are positive integers, normalize by removing the greatest common cube d³ from all widths and multiplying all multiplicities by d⁴. This changes neither the precision curve nor the normalized representative. Conversely equality of curves forces this equivalence: the entropy shifts by a constant, so exponential-sum uniqueness forces multiplicity replication, and integrality yields a cube width ratio and fourth-power multiplicity ratio. Hence the full curve determines a canonical cube-free-width-gcd multiset, not the original norm.

**Counterexample.** Sixteen blocks of each of widths 1 and 2 produce the same full irregular curve as one block each of widths 8 and 16, with different norms. This is a spectral-value statement under the marked block model, not a wire-network achievability theorem.

[Proof, comparisons, and replay](https://github.com/eliottcassidy2000/math/commit/2c3125240401398d4f1a0f6d69e58614c550c4fa).
