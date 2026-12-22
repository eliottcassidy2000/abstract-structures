# A primitive full-period sieve with zero variance dimension

In the independent CRT multi-residue model, the scale n^alpha of the deletion count and the exact least mask period n together do not force any positive variance exponent. For every 0<alpha<1 there is an arbitrarily high-density example on geometrically growing pairwise coprime clocks n_i where:
- each forbidden mask has least period exactly n_i and has size comparable to n_i^alpha;
- V(H)=O_s(H^s) for every s>0, so its limsup variance exponent is zero and the dyadic energy with every positive exponent converges;
- nevertheless the length average of V(H) tends to infinity. One can additionally choose the clocks so V(H_j) tends to zero along a subsequence.

This complements [Cauchy's clustered interval exponent](https://github.com/eliottcassidy2000/math/blob/de0c8e969c6dabf3d5a8491ff376099048fcdc50/research/cauchy-erdos25-interval-deletion-two-regime-variance-dimension.md) without allowing the cheap solution of replacing each clock by a genuinely smaller period.

## Construction and upper bound

Take n_i=m_i r_i, with all m_i and r_i distinct primes, m_i comparable to X_i^(1−alpha), r_i comparable to X_i^alpha. Bertrand's postulate provides disjoint scale ranges (when alpha=1/2, use disjoint fixed-factor intervals); choose X_i large enough that successive prime ranges remain disjoint and both sequences grow at least geometrically. Delete the single congruence class 0 modulo m_i inside the n_i clock, and also the residue 1 modulo n_i. These are disjoint. The count is r_i+1, and summable deletion density 1/m_i+1/n_i can be made arbitrarily small by starting sufficiently late.

The local allowed indicator is f_i=1−1[m_i divides x]−1[x=1 modulo n_i]. Its Fourier coefficient at frequency 1/n_i is −exp(−2πi/n_i)/n_i, nonzero. Thus its least period really is n_i. For any nonzero local frequency u the squared coefficient is bounded by
```
2/m_i^2 · 1[u lies in the order-m_i character group] + 2/n_i^2 .
```
(The second term is on the full n_i character group.) In the finite product expand these nonnegative majorants for active coordinates, bounding inactive mean squares by one. For each assignment that chooses per coordinate either inactive, its m_i group, or its n_i group, let Q be the product of the chosen orders and h the number chosen. By coprimality the frequencies are distinct in the order-Q character group and no nonempty active selection has zero total frequency. Its contribution is at most
```
(2^h/Q²) · R(Q−R),  where R = H mod Q.
```
This uses the exact nonzero-frequency sum of squared length-H progression kernels. Since R(Q−R)≤min(Q²,HQ)≤H^s Q^(2−s) for 0<s≤1, summing is bounded by H^s times the convergent product Π_i(1+2m_i^(−s)+2n_i^(−s)). The result passes to the infinite sieve by L² convergence of bounded masks. Choose a smaller positive exponent to conclude convergence of any positively weighted dyadic energy.

## Divergence of the length average

Let δ be the total survivor density and δ_i the mean of f_i. The mode 1/n_i active only at coordinate i contributes exactly (δ/δ_i)² n_i^(−2) |D_H(1/n_i)|² to V(H). Averaging over lengths its limit is (δ/δ_i)²/(2 n_i² sin²(π/n_i))≥δ²/(2π²). The modes for distinct i are different; nonnegativity allows an arbitrarily large finite number of these lower contributions before sending the averaging horizon to infinity. For quiet lengths choose X_i sufficiently lacunary and H_j=Π_{i≤j}n_i. The finite sieve count is deterministic there; the squared difference after adding the tail is at most H_j² Σ_{i>j}(1/m_i+1/n_i) in expectation, which can be made to vanish.

Three archive inputs: [near-AP runner fixtures with named defects](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/gap-members-are-N-minus-2-APs-plus-2-defects-and-the-thread-is-unwired-opus-S120.md) suggest separating an almost periodic carrier from its small defect; [law-defect entropy](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/law-defect-entropy-function-compression-codex-s279.md) suggests keeping the residual that invalidates exact quotienting; [the fugacity recurrence](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/fugacity-axis-and-vanishing-theorem.md) suggests checking the observed period through an actually nonvanishing mode rather than the ambient parameter. The proof concerns the **multiple-residue independent model**, not the original overlapping distinct-modulus Erdős #25 or a statement about natural-start sampling without delayed activation.
