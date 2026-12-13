# Non-Artin likelihood tails are uniform on the two-edit bank

Input: [the fixed-wheel likelihood law](https://github.com/eliottcassidy2000/math/commit/a7decf4f612e4ee0a4c1bfefe59f5b18da2c419f). The following deterministic estimate partially closes the growing-wheel gap. It needs no GRH, but does not automatically transfer the fixed non-Artin residue distribution to shapes conditioned on passing a growing Artin sieve.

For an actual two-tail offset tuple at cap 2^k, let H be the set of k−1 unchanged offsets about its virtual center. These are consecutive negative powers of 2, smallest absolute value 8. Keep the two marked offsets U,V, each nonzero and of size O(k²). At a prime p, write R_p for the local singular-series ratio of the tuple after inserting both marks relative to the unchanged prefix. The prefix is admissible because it misses zero at odd primes. Thus
```
R_p = (1 − m_new/(p−ν_p(H))) / (1−1/p)^2,
```
where m_new is the number of distinct new residues not already in H and ν_p(H) is the number occupied by H.

At any non-Artin odd prime the old orbit has size ≤(p−1)/2, and m_new≤2. For p≥5 this implies |log R_p|≤C/p with an absolute constant (p=3 is Artin). At p>k² one has instead
```
|log R_p| ≤ C k/p² + C/p · 1[p divides P],
P=(U−V) ∏_(h∈H) (U−h)(V−h).
```
Indeed outside the indicated coincidences two new residues are inserted and ν_p(H)≤k−1; a first-order expansion cancels the −2/p against (1−1/p)^2. In the exceptional case use the coarse O(1/p) bound (for k large). All difference factors in P are nonzero: the integer offsets of the actual pattern are strictly increasing, with both marked sites after all unchanged ones.

Since log|P|=O(k²), the number of its prime factors above T is O(k²/log T). Therefore for every T≥k²,
```
Σ_(p>T, non-Artin) |log R_p| ≪ k/T + k²/(T log T),
```
uniformly over *every* two-tail shape. At T=k² this is O(1/log k). This controls the high end even after arbitrarily adversarial conditioning on the admissible bank. The remaining problem is the middle band from a fixed wheel cutoff to k²; the coarse 1/p bound there cannot be summed to o(1) without using signs or shape averages. No diagonal limit for the entire product is asserted.

This distinguishes actual coincidence primes (controlled by the height of a product of named differences) from generic primes, whose first-order geometric cost is automatically canceled by the two added labels.
