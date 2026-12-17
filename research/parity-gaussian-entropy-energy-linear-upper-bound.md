# Energy improves the universal Gaussian threshold to 2.249 times the rank

The [stationary cap](https://github.com/eliottcassidy2000/abstract-structures/blob/c11bffff782492721fb2f8e53d1a60e18a2817f7/research/parity-gaussian-linear-rank-universal-stationary-cutoff.md) gave a sufficient leading coefficient about 3.80738 for rank r binary dependency codes. It can be improved to **2.248675**. The key is to charge the total Gaussian slack on each support before applying Jensen, rather than using only the largest coordinate.

Put D(z)=((atanh z)^2+log(1−z²))/2, 0≤z<1. Let z_* be the solution of zD'(z)=1 as before, and set

    c = D(z_*) − log z_* = min_(0<z<1) [D(z) − log z].

The minimum follows since the sign of the derivative of D(z)−log z is the sign of h(z)−1, for the strictly increasing h(z)=zD'(z). Numerically c≈0.308247057, and log(2)/c≈2.248674125. For any ε>0 and all sufficiently large r, minimum dependency size

    d ≥ (log(2)/c + ε) r

guarantees the independent-sign Gaussian bound, uniformly in weights and frozen signs. The exact constant here is implicit in c; the decimals are explanatory, not used by the proof. This is a sufficient coefficient, not asserted sharp.

## Support energy and the common budget

For a fixed tilt let z_i=|tanh(t w_i)| and s=Σ_i D(z_i). The surplus over the Gaussian log moment is at most log(1+Σ_(a≠0) p_a)−s, with p_a=∏_(i in supp(a)) z_i. It suffices to bound the sum by exp(s)−1. If s≥r log 2 this follows from p_a≤1. If s=0 every nonempty support product vanishes.

Given a support of length ℓ, one has p_a≤exp(s−cℓ) directly, by multiplying z_i≤exp(D(z_i)−c) over the support. Consequently when s≥1 and d obeys the stated inequality,

    Σ p_a ≤ exp(s+r log 2−cd) ≤ exp(s−c ε r) ≤ exp(s)−1

for large r. No assumption on incidences among different supports is needed here.

For 0<s≤1 the preceding estimate does not pay the small value of exp(s)−1. Use the positive series bound D(z)≥z⁴/12, and AM–GM on the fourth powers over the individual support:

    p_a ≤ (12s/ℓ)^(ℓ/4) ≤ s (12/d)^(d/4)

once d≥12. The last inequality uses s≤1 and the decrease of (12/u)^(u/4) for u≥12. Thus Σ p_a ≤ s·2^r(12/d)^(d/4)≤s for sufficiently large r, since d is linear in r. This proves the theorem for every energy range, including unequal or zero weights.

The same proof yields a finite explicit check: d≥12, 2^r exp(−cd)≤1−exp(−1), and 2^r(12/d)^(d/4)≤1 suffice. In particular the sufficient asymptotic bound is actually d ≥ (log 2/c)r+O(1). The random-code obstruction in the earlier note (and its refined lower coefficient in [the rank-five paper](https://github.com/eliottcassidy2000/math/blob/dab347d8c99b02aaeb8ad229b0b0a1906f593672/research/random-chowla-rank-five-eleven-and-linear-rate-lower-bound.md)) is still far away. The support-energy proof is purely about the random-sign benchmark, not deterministic Liouville cancellation.
