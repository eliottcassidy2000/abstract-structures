# Typical two-low ramp depth is not typical of a passing split

[Lagrange's split table](https://github.com/eliottcassidy2000/math/blob/5956fda5476ec2903fa8955379d11a03e8d028b5/research/lagrange-gilbreath-triangular-ramp-split-moments.md) has an exact bit tilt. It yields limiting constants for **all positive real moments**, not just the first two, and a marked central limit law distinguishing a uniform depth from the depth of a uniform passing split.

Use the block 2^k≤n<2^(k+1), j=k−2. Replace the first zero count by the next dyadic zero count as in the split table. Then a consists of one leading 1 followed by j bits, b∈{0,1,2,3}, and n−1=4a+b. If w is popcount(a), t the trailing run of ones, put U=2^w. The four split counts have the form
```
N_b = U f_b(t) − c_b,
f(t) = (2, 2+2^(1−t), 4, 6·2^(−t)),
c    = (2, 4,        4, 6).
```

**All moments.** For fixed s>0 put p_s=2^s/(1+2^s). Let T have the geometric law P(T=t)=(1−p_s)p_s^t, t=0,1,… . Then
```
lim Σ_n N(n)^s / (1+2^s)^j
   = 2^s E[ f_0(T)^s + f_1(T)^s + f_2(T)^s + f_3(T)^s ].
```
Factoring out U^s changes the j low bits exactly to independent Bernoulli(p_s), with normalizer 2^s(1+2^s)^j. Under this law U goes to infinity and the capped trailing run tends to T. Since (N_b/U)^s≤6^s, a fixed run cutoff followed by dominated convergence gives the formula. At s=1 and s=2 the constants are 24 and 440/3, agreeing with the exact finite moments.

**Depth sampled with weight N^s.** Under this sampling, the pair (b,t) has a limiting joint law proportional to
```
   (1−p_s) p_s^t f_b(t)^s.
```
Independently of that limiting mark, the centered log₂ split count, divided by sqrt(j p_s(1−p_s)), tends to a standard normal when centered at j p_s. To see this, fix t below the truncation boundary: it fixes only t+1 low bits, and the rest are still independent with the same bias in the factored measure. The reweighting (N_b/U)^s approaches the constant f_b(t)^s on that event, and log₂ N_b−w is bounded there once w grows. Tightness of t lets the cutoff tend to infinity. Under uniform depth the same argument with fair bits gives center j/2 and variance j/4 (zero-count depths may simply be omitted). For a uniform passing split s=1, the center becomes 2j/3 and variance 2j/9, and the limiting b probabilities are (1/6,1/4,1/3,1/4). Thus the typical log count under split sampling differs by order j, not just by a constant factor.

This is a census of congruence-admissible chart splits; it is not sampling prime windows or asserting that distinct splits share a legal start.