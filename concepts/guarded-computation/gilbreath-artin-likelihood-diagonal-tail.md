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

## Close the full terminal fluctuation, without assuming conditional independence

Use the [centered terminal estimate](https://github.com/eliottcassidy2000/math/commit/2d78024aba4c94b08f505350407ba9791acee98e) and its unconditional lower bound ≫1/(log k)^2 for the admissible fraction of the geometric bank. Keep U fixed. After inserting U, put m'=p−ν_p(H∪{U}) and J=1 if V lies in a still-unused residue. The terminal relative factor is (1−J/m')/(1−1/p). At non-Artin p≥5 its log centered over uniform V modulo p is exactly
```
F_p(U,V) = log(1−1/m') [J−m'/p].
```
This remains true when the prefix orbit is incomplete. The coefficient is O(1/p) since at most one class was lost from an at-least-half vacant non-Artin orbit.

For p≥k(log k)^4, write J=1−I with I the event V collides with H or U, and n'=ν_p(H∪{U})≤k. Then
```
|F_p(U,V)| ≪ k/p² + I/p.
```
On every unconditioned u-slice of length L, an invertible odd-modulus progression gives E[I]≤k/p+k/L. First keep u≥k/(log k)^2 so L≫k²/(log k)^4. Sum up to k², average, and divide by the unconditional admissible fraction: the resulting bound is
```
O((log k)^2 [k/(k(log k)^4) + (log k)^4 loglog k/k]) = o(1).
```
No use is made of the conditional distribution of V. On the discarded u-slices, the unconditioned geometric mass is O((log k)^−6), and the deterministic |F_p|≪1/p bound makes their conditional contribution o(1) too. For p>k², use the high-prime product bound above with I alone, and add Σ_{p>k²}k/p². It follows that the whole band p≥k(log k)^4 has vanishing centered terminal L¹ norm on admissible shapes.

The short missing bridge k^(1−ε)<p<k(log k)^4 costs O(−log(1−ε))+o(1) deterministically by the prime reciprocal sum and |F_p|≪1/p. Below k^(1−ε), the cited centered terminal theorem covers the range (log k)^4<p by L². Send k→∞ first, then ε→0. **The entire sum of centered terminal log fluctuations for non-Artin p>(log k)^4 tends to zero in L¹ on admissible two-tail shapes.** This completes the growing high-prime terminal channel under the cited unconditional shape estimate. It still does not control the shared penultimate channel, the low cut through (log k)^4 under full conditioning, or actual prime occurrence.
