# Invert the latent Poisson clock from unread spine mass

In the [Poisson–Ewens coupling](https://github.com/eliottcassidy2000/math/blob/5a5e1700239c73fb2868e189a32d12876c2e00e0/research/project03-marked-spine-poisson-ewens-count-residual-coupling.md), observe the unread fraction R=r at radius u>0. For 0<r<1 put c=u(1−r). The posterior clock count has the exact distribution
```
K | R=r   = in law   1 + Poisson(c) + Bernoulli(c/(c+2)),
```
with independent summands. At R=1 the clock made no ticks. Given this posterior K, the discovered count N has the Ewens(2) cycle count, with its usual independent Bernoulli(2/(j+1)) construction for 1≤j≤K. This is different from imposing K deterministically at its posterior mean.

Proof: given K=k≥1 the residual density is k(k+1)r(1−r)^(k−1), independently of the Ewens count. Multiply by e^(−u)u^k/k!, and normalize. For j=k−1 the resulting mass is (j+2)/(c+2) times Poisson(c) mass at j; since j·Pois_c(j)=c·Pois_c(j−1), this is exactly the mixture of an unshifted and shifted Poisson, with shift probability c/(c+2). This proves the asserted independent-summand representation. The joint conditional generating function E[v^K z^N | R=r] consequently is
```
 2 z v exp(−c)/(c+2) · 1F1(2z+1; 2; cv).
```
For a direct check, substitute the Ewens polynomial (2z)_k/(2)_k in the posterior series, let j=k−1, and use (2)_j=(j+1)!. In particular the posterior mean and variance of K are 1+c+c/(c+2) and c+2c/(c+2)^2.

There is another reconstruction when the **full observed first-hit marks** are retained. Given observed masses p_i and their first hit times t_i≤u, conditional on those values (and on no other first hit by u), the repeat counts at the observed labels are independent Poisson(p_i(u−t_i)). This follows from independent label clocks and the post-first-hit Poisson increments; the kernel depends only on the observed masses, so integrating over the identities and unread masses leaves it unchanged. Hence K−N is Poisson with parameter Σ p_i(u−t_i) given the observed marked profile. The reversed mass-only clock and the marked repeat clock are exact but retain different observations. Neither is a finite Lean bank theorem.

Three archive translations:
- [Burnside class expansion](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/05-knowledge/results/burnside_enum_extensions.md): cycle type organizes a combinatorial sum. Here the conditional Ewens cycle polynomial replaces orbit weighting, and it must be averaged against a *posterior* clock.
- [Ordinal additive ladder](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/07-reflections/the-additive-ladder-reaches-the-ordinals-macmini-s1.md): remembering column data distinguishes the decorated relation from its gap. Here retaining first-hit times, not just summed mass, gives the repeat parameter Σp_i(u−t_i).
- [Marked Bott matrix corner](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/05-knowledge/results/collatz_bott_marked_periodicity_20261007d.md): a named projection can retain an exact parameter even as the ambient state gets larger. Here the coarse observer retains only a posterior distribution; the extra Bernoulli term is a concrete difference from treating the observed mass as an exact count.
