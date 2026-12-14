# One full logarithmic period removes the divisor-budget oscillation exactly to leading order

The [polynomial first-moment bound](https://github.com/eliottcassidy2000/math/blob/171a46f163b372e2b8ec2014ccea08ac9695ec57/research/linear_scale_polynomial_divisor_sparsity_and_sharp_clipped_budget_20261214.md) and [lattice refinement](https://github.com/eliottcassidy2000/math/blob/c0412d70f27acea30cd907ca85f47cfbd98443ab/research/polynomial_divisor_clipped_budget_log_periodic_constant_20261214.md) give a useful positive read with no phase constant.

Let P_z=∏(1+V_p)/E_p and U_z(A)=E min(1,AP_z). Put b=log 2, t=−log(b)/b, L=∑h_p/p; the primes marked are the fixed good-prime range through z. For any fixed A₀>0 define
```
B_z(A₀) = (1/b) ∫_[A₀,2A₀] A^(−t) U_z(A) dA/A.
```
Then
```
B_z(A₀) ~ E(P_z^t) / [ b t(1−t) √(2π 2^t L) ].
```
Here E(P_z^t) is asymptotic to a positive constant times exp(−δ L), as in the clipped theorem. The leading constant above is **independent of A₀ and of the random higher-valuation phase**. This is an averaging result for the clipped budget, not an upper bound for actual divisor counts at growing mark depth.

## Reasons

Under tilt by P_z^t, dividing A^(−t)U_z(A) by E P_z^t leaves E_Q K(log A+log P_z), where K(w)=e^(−tw) on w≥0 and e^((1−t)w) otherwise. The [local-limit refinement](https://github.com/eliottcassidy2000/math/blob/c0412d70f27acea30cd907ca85f47cfbd98443ab/research/polynomial_divisor_clipped_budget_log_periodic_constant_20261214.md) applies uniformly for log A in a fixed compact interval: after conditioning on the finite high-valuation configuration, the central atom estimate is uniform over bounded shifts and the exponentially decaying K controls the tails; the same maximal-atom bound and O(1/L) removed-variance exception justify averaging. Consequently the scaled kernel is asymptotic to the periodization of K on bZ translated by the random high-valuation phase. Integrating over any full b-interval unfolds the translates and gives
```
(1/b)∫_R K(w)dw = [1/t+1/(1−t)]/b = 1/[b t(1−t)].
```

There is also an **exact finite-z** whole-line identity, needing no local limit:
```
∫_0^∞ A^(−t)U_z(A) dA/A = E(P_z^t)/[t(1−t)].
```
It follows by Tonelli and u=AP_z. Thus the full integral reads the fractional moment, but the single-octave integral reads its critical L^(−1/2) share. The raw budget does not have this invariance under changing its phase. The next information needed to improve it is a count of genuine joint divisors, not another average of the same conditional means.
