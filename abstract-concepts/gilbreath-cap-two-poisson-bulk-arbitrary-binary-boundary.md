# An arbitrary pulse clock changes only the edge of the Poisson cooling window

Take the independent cap-two entrance law with masses ((1−theta)/2,theta,(1−theta)/2) at 0,1,2. Replace the constant-one moving boundary by **any deterministic binary word** b. Under n·2^(−t)→s in (0,infinity), the [marked Poisson bulk](https://github.com/eliottcassidy2000/math/blob/74389bf5bfae271985baa0d01d9fcad14f4684c8/research/weil-gilbreath-entrance-marked-poisson-hot-cell-process.md) remains exactly the same, uniformly over b. At the left edge add at most one independent limiting atom at 0. Its distribution has an explicit clock-dependent formula below.

## Bulk is unchanged

For any address j>=t, the t-fold spatial backward difference of the final parity equals the initial bit e_j. This identity never touches the supplied boundary. Thus the register after its first t output bits uses exactly the same independent innovations; the supplied word only selects the law of the initial register. The [Fourier mixing bound](https://github.com/eliottcassidy2000/abstract-structures/blob/faaba04e7f7e5fdcefc4fd9e12816a2619782551/abstract-concepts/gilbreath-cap-two-random-entrance-poisson-window.md) is uniform over that initial register. For j>=t the eligible-slot test is also boundary-free: positions j−t,…,j must all have final parity zero. Conditional on the entire parity state, [eligible hot bits](https://github.com/eliottcassidy2000/abstract-structures/blob/134e891a66a312a97f73868c4d955458431027a0/abstract-concepts/gilbreath-cap-two-sparse-clock-all-iterate-fibers.md) are still independent fair marks.

Discard addresses t through g for g on the order of log^3(n). By the triangular parity map, any tested zero window is t+1 independent affine constraints on the iid entrance bits; solving for pivot bits bounds its chance by max(theta,1−theta)^(t+1). Hence those discarded addresses contribute no heat with probability 1−o(1), uniformly in b. The remaining mixing and block argument gives the same point process as before: intensity s theta(1−theta)/(1+theta), with independent positive geometric marks of parameter 2theta/(1+theta). The coupling after the burn-in is uniform even conditional on the parity and hot marks in the first t sites, so the bulk is asymptotically independent of the edge contribution. One can realize the marks at all sites by independent auxiliary coins, independent of the parity state.

## The exact edge correction

Let ell be the last pulse by t, or 0 if none. Let Z_ell be the number of leading zeros of the parity row at time ell. Any subsequent all-zero forcing preserves the length of this leading zero run (the affine update becomes invertible triangular with no translation). For j<t, eligibility is precisely ell<=j<Z_ell. Thus the number of edge cells at time t is distributed as
```
Binomial( max(0,min(t,Z_ell)−ell), 1/2 ).
```
The bound P(Z_ell>=r)<=max(theta,1−theta)^r follows by inverting those r leading bits. In particular:
- If b has infinitely many ones, ell→infinity and the edge term vanishes, however sparse the pulses. The full constant-one limit is recovered.
- If b has a last pulse at a fixed ell, the limiting edge contribution is Binomial((Z_ell−ell)_+,1/2), collapsed to the point 0 and independent of the bulk.
- For the entirely zero boundary, Z_0 is the leading zero length of the original parity word (geometric on 0,1,… with stopping probability theta), so the limit probability of **no** hot cells is
```
[2theta/(1+theta)] · exp(−s theta(1−theta)/(1+theta)).
```
This differs by a factor 1/2 from the constant-one no-heat limit at uniform ternary entrances.
- For fair initial parity, every final parity row is uniform. A finite last pulse at ell therefore gives a limiting **edge-hot** probability 2^(−ell)/3, regardless of the earlier pulse positions.

Verified the fair-entrance late-edge count as an exact histogram on 320 width/boundary pairs (widths 1–5, all six-step binary words, observation time 6). This permits a supplied prime-generated binary clock if one separately supplies the iid cap-two entrance law. It does not establish either independence or cap-two entry for the actual prime wall.
