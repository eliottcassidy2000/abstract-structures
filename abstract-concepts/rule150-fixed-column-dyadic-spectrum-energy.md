# Rule 150 fixed columns have an exact dyadic spectral tail

Use the [finite-seed Rule 150 lane law](https://github.com/eliottcassidy2000/abstract-structures/blob/e6e2fb3da1e42103751a090f32f67590e12dfced/abstract-concepts/rule150-fixed-column-period-doubling-density.md). Write P=2^k, t=Pq+b, and put η_b=(1−2A_b)B_b, so the real-valued trace is A_b+η_b g(q), where g(q)=v₂(q+1) mod 2. Let ĉ(ξ) denote the limiting time average of c(t)e^(−2πiξt). The spectrum is pure point on the dyadic frequencies. At ξ=a/2^(k+ℓ), with a odd and ℓ≥1, the exact coefficient is

    ĉ(ξ) = [(-1)^(ℓ+1) 2^(1−ℓ) / (3P)] · e^(2πi Pξ) · Σ_(b=0)^(P−1) η_b e^(−2πiξb).

Every one of these higher dyadic frequencies is nonzero whenever the column is aperiodic. The total power at denominator exactly 2^(k+ℓ) is

    (2^(1−ℓ)/9) · wt(B)/P.

In particular a column with bounded counting discrepancy can still have every sufficiently high dyadic line present.

## Proof

The clock has the expansion

    g(q)=Σ_(j≥1) (-1)^(j+1)·1[q≡−1 mod 2^j].

The first J terms differ from the actual bit on at most one residue class modulo 2^(J+1), whose density tends to zero. This approximates the trace in mean square by periodic functions and proves the asserted pure-point interpretation. At a reduced frequency a/2^ℓ, each summand with j<ℓ has zero coefficient. All later summands contribute the common phase e^(2πia/2^ℓ) times (-1)^(j+1)2^(−j). Their geometric sum gives the clock coefficient. Splitting times into the P lanes now gives the displayed trace coefficient; for ξ whose denominator divides P, it instead gives the finite transform of the lane mean A_b+η_b/3.

Let Q(z)=Ση_b z^b, a polynomial with integer coefficients of degree <P. An aperiodic column has B≠0, hence Q is nonzero. A primitive 2^(k+ℓ)th root has minimal polynomial z^(2^(k+ℓ−1))+1 of degree ≥P, so Q cannot vanish there. Summing |Q|² over the odd exponents of that root gives 2^(k+ℓ−1)Ση_b² by orthogonality: no nonzero difference of lane indices reaches that orthogonality modulus. Since Ση_b²=wt(B), the level power formula follows. Its sum over ℓ≥1 equals (2/9)wt(B)/P, precisely the mean Bernoulli variance within the active lanes.

For example the [balanced seed {0,1,2,3} at site 5](https://github.com/eliottcassidy2000/abstract-structures/blob/e6e2fb3da1e42103751a090f32f67590e12dfced/abstract-concepts/rule150-fixed-column-period-doubling-density.md#exact-discrepancy-even-for-joint-spatial-patterns) has bounded cumulative discrepancy but all these lines, totaling 1/18 above the P=16 lane scale. This separates bounded discrepancy from spectral cutoff in the additive control, without asserting any analogous spectrum for nonlinear rules.
