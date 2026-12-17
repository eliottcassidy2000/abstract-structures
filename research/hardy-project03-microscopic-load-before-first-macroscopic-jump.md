# Microscopic load before the first macroscopic spine jump

The [microscopic cutoff race](https://github.com/eliottcassidy2000/abstract-structures/blob/a1214990f57064f5040274baeb1fe6a5cc5573e3/research/project03-large-total-spine-microscopic-cutoff-race.md) counts retained higher-mode jumps above b/x². One can also sum **all** higher-mode jumps before the first macroscopic arrival. In the large-total conditional limit, let T be the first macroscopic time in depth multiplied by x. Write A=2π². Then T is Exp(A). Given T=t, the higher-mode mass up to that time, multiplied by x², has Laplace transform exp(−t√s). After averaging over T the transform is
```
E exp(−s W) = A/(A+sqrt(s)).
```
The largest microscopic jump before T has distribution Pr(J≤z)=A/(A+1/sqrt(πz)), z>0. The number above b, for fixed b>0, is geometric on nonnegative integers with probability of zero A/(A+1/sqrt(πb)). These observables are not independent of one another. All are independent of the winning macroscopic fraction, which is Beta(1,2).

## Limit with no microscopic cutoff

Condition on total load greater than x. The cited split and total-variation tilt put the higher modes in the Poisson limit with intensity du dz/(2√π z^(3/2)), for u=x times depth and z=x² times size, jointly and independently of the macroscopic race. Initially this is a convergence on z bounded away from zero. For u≤L and z≤1 the scaled tilted spectral sum is bounded by C z^(−3/2), uniformly for large x. Indeed the cited Riemann sum is bounded by a constant times that Gaussian integral plus its mesh times the maximum of v² exp(−c z v²). The latter is at most C/(xz)≤C z^(−3/2). Thus the expected scaled mass lost below δ on u≤L is O(L√δ) under the tilt. Markov and total variation give the same vanishing-in-probability estimate under the conditioned law; no transfer of an unbounded expectation by total variation is needed. The upper size tail above B has probability O(L/√B) by the cited count bound.

Consequently the higher-mode cumulative mass converges locally, with the two cutoffs removed in probability. To define the stopping point before passing to the limit, take the first mode-zero jump of size at least εx, assigning infinite time if there is none. Pass x→∞ and then ε↓0. The PD fractions sum to one, so the first-floor times decrease to T, which is finite. The higher-mode Poisson process has almost surely no jump at the independent T (or at an independent positive-floor time). This lets us evaluate the truncated sums at the random time and then remove the cutoffs. Alternatively cap the time by L first and send L→∞ afterwards.

## Calculation

The microscopic Poisson integral has conditional exponent t∫_0^∞(1−e^(−sz)) dz/(2√π z^(3/2))=t√s, by integration by parts. Counts above b are Poisson at rate t/sqrt(πb); integrating with respect to the exponential T gives the geometric law and the maximum formula. Conditional on the PD mass fractions, the macroscopic clocks are independent with rates A times their fractions. The minimum time has the same Exp(A) law for every fraction vector and is independent of the selected fraction. Since the microscopic process is independent of that entire race, the independence claim follows. This is an ordered limit in the limiting spine, not a statement about finite read banks or the source Lean proof.
