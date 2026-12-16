# Two-ended logarithmic checkpoints remove the log-log loss in Collatz occupancy

For either signed positive shortcut map, let S be forward-closed with the map injective on S. Then uniformly in interval location and S, for lengths X≥2,
```
#(S ∩ I) ≪ X^θ / (log(2X))^(3/2),   θ = H₂(log_3 2).
```
This extends [the one-ended logarithmic checkpoint argument](https://github.com/eliottcassidy2000/math/blob/6b095eec591b2c751c786e2664c1f5c84379193f/research/collatz-two-sided-ballot-occupancy-refinement.md), which has an additional factor (log log X)^2. The change is to put logarithmic barriers at both ends and apply survival to the *curved* barrier rather than its maximum depth. This is not a Collatz proof.

## Elementary curved survival bound

For a centered nondegenerate i.i.d. random walk W with increments in [−1,1], fixed a≥0, and x≥0, let τ be its first strict failure of x+W_t ≥ −a log(t+1). Then
```
P(τ>n) ≪_a (x+1)/√n .
```
The flat survival bound above −b, O((1+b)/√n) when starting at zero, follows by optional stopping at exit from the interval (0,√n) after shifting the starting altitude up by b+1. Upper-exit probability is O((b+1)/√n) by the mean martingale. Expected exit time is O(√n(b+1)) by the squared martingale and bounded overshoots. Markov then bounds no exit by n. The same proof works for the negated increments.

First apply that flat bound with b=x+a log(n+1), giving the crude P(τ>n) ≪(1+x+log(n+1))/√n. Consequently
```
E[log(1+τ∧n)^q] ≪_a x+1       (q=1,2),
```
by summing the crude tail against the increments of log(1+t)^q, bounded by O((1+log t)^(q−1)/t) for t≥1.

Now stop at σ=min(τ, first time x+W_t≥H, n), with H=√n and x<H (x≥H is trivial). Write Z=x+W_σ. In every case Z⁻≤1+a log(1+σ), including the overshoot when τ≤n. The moment bounds give E Z⁻=O_a(x+1) and E[(Z⁻)^2]=O_a(x+1). Since E Z=x, E Z⁺=O_a(x+1); also Z⁺≤H+1. As a result, the probability of an upper exit by σ is O_a((x+1)/H), and the square martingale gives Eσ=O_a(H(x+1)). Survival to n implies either upper exit by σ or σ=n, so Markov completes the sharper curved bound. All martingale uses in the curved argument are at bounded stopping times. No lattice or smoothness assumption is needed here.

## Charge the contractions at both ends

Put k=floor(log_2 X), p=log_3 2, U_t=o_t−pt, and for each t=1,…,k use the checkpoint
```
U_t ≤ −d − 2 log_3(1+min(t,k−t)).
```
Charge each first failure separately by t and by the exact odd count. For fixed t/count the affine slope is 3^U_t and the carry is O((3/2)^t), independently of the input interval position. The cohort injects at time t into a translated interval of length ≤ X·3^U_t + O(X^γ) with γ=log_2(3/2)<1. The induction on lengths is the same as in the linked one-ended argument: take γ<η<1. Slopes with X·3^U_t≤X^η give O(k²) intervals of length O(X^η) and cost o of the proposed majorant times the induction constant. For the other slopes the lengths are within a factor two of their linear parts for large X. The sum of their relative costs is at most a fixed multiple of
```
3^(−dθ) Σ_(t=1)^k (1+min(t,k−t))^(−2θ) · Σ_(j≥0) 3^(−jθ).
```
Here j indexes lower odd counts at fixed t. The sum is uniformly bounded because 2θ>1, so a fixed large d absorbs this contribution. No injection is presumed between different crossing times.

## Ballot count of the uncharged words

At t=k all survivors have U_k>−d. Under Bernoulli(p) letters, U is a centered bounded walk. Fix its possible endpoint u>−d, and divide the k steps into three comparable blocks. The first block must survive the lower logarithmic boundary from height d, which costs O_d(k^−1/2). The last block reversed in time must survive a logarithmic lower boundary from height d+u with negated increments, costing O_d((1+d+u)k^−1/2). These restrictions concern independent blocks once the target u is fixed. Given the two blocks' steps, the middle binomial count must take one value for the given endpoint, which costs O(k^−1/2). The inverse weight of the words at u is 2^(θk)((1−p)/p)^u. Summing over the unit-spaced endpoints u>−d costs O_d(2^(θk)k^−3/2), with neither log-log factor. Each such word has O(1) representatives in the input interval via its single dyadic parity cylinder. That is the uncharged budget, closing the induction.

If the signed table product makes height and the bare multiplier A_j=3^(o_j)/2^j comparable on a fixed nonrepeating orbit, the new estimate gives the endpoint weak bound: up to time N the count with A_j≤c j^(1/θ)(log j)^(3/(2θ)) is O(c^θ N) for each fixed c>0 as N→∞, with a seed-dependent constant and finitely many initial times absorbed. In particular the lower-tail density tends to zero as the prefactor c tends to zero. Neither this critical-power statement nor occupancy forces a return or shows that an escaping positive orbit exists.
