# Exact equal-mass test for a weighted Ferrers profile

This extends the local [median reduction](https://github.com/eliottcassidy2000/math/commit/deaa365cd09fbfa61497a5ceb949acce4b6f229d). Write k≤l, m=k+l, δ=l−k. For a uniformly chosen prefix of length r, let I be the number of ones and p_i=P(I=i). Put μ=kr/m, a_i=(k−i)(r−i)p_i, and a_i=0 off the allowable range. At equal masses, the convex objective F has subgradient [D−K,D+K] with
* D = δ Σ_{1≤r<m} a_floor(μ)/(kl r(m−r));
* K = (2/m) Σ_{1≤r≤m} P(I=μ).

Hence 1/2 is optimal iff D≤K, and uniquely optimal when D<K. The test uses O(m) binomial terms once binomial tables are available. In particular equal masses are uniquely optimal whenever δ<4√(kl(m−1))/(πm).

Proof: Complement-pairing nonzero terms gives derivative δ/2 times the sum over r<m of E|I/k−(r−I)/l|/[r(m−r)], including half weight on a self-paired middle length. At a zero term the absolute-value slope magnitude after weighting by 1/r is 2/m. The hypergeometric probabilities obey a_(i−1)−a_i=(mi−kr)p_i. Summing over i>μ and doubling (the variable is centered) gives E|I/k−(r−I)/l|=2a_floor(μ)/(kl). For the window bound, its variance is r(m−r)/[kl(m−1)]. Jensen and Σ_{r=1}^{m−1}[r(m−r)]^(-1/2)≤π give D≤πδ/[2√(kl(m−1))], while K≥2/m from r=m. The sum-integral bound follows from convexity and symmetric unit intervals centered at the integer sample points.

## Fixed reduced ratios

For k=An,l=Bn with fixed coprime A≤B, put H=A+B, p=A/H. As n→∞, D/K→(B−A)/2. Equal masses are therefore eventually uniquely optimal when the primitive difference is 0 or 1, and eventually not optimal when it is ≥3. This leaves the critical difference 2 and any comparison across sign counts separate.

To see the limit, set x=r/m. In the interior ε≤x≤1−ε, Stirling applied to the exact hypergeometric probability at i=floor(pr) gives, uniformly in r,
  p_i = (1+o(1))/√(2πm p(1−p)x(1−x)).
Also a_i/[kl r(m−r)]=(1+o(1))p_i/m² uniformly there. For K the same mass is sampled exactly on r divisible by H. The Stirling bound p_i≤C_p/√min(r,m−r) for 1≤r<m follows by applying the square-root factorial bounds at i within one of pr (bounded small endpoint sizes can use p_i≤1). The ratio (k−i)(r−i)/[kl r(m−r)] is O_p(m^-2) globally, since k−i≤p(m−r)+1. Therefore the normalized omitted sums have error O_p(√ε), and the endpoint r=m contributes O(m^-1) to K. Sending m→∞ and then ε→0, the two Riemann sums differ by exactly the sampling factor H: with J=∫_0^1 [2π p(1−p)x(1−x)]^(-1/2)dx, we obtain √m D→(B−A)J/H and √m K→2J/H.

This is a local star tariff mass-split result, not a proof that balanced sign counts always maximize the edit tariff or a solution of Erdős #151. Archive joins: [Wronskian vertex transfer](https://github.com/eliottcassidy2000/math/blob/228f0cd46e66b0aed8983ad1024ec676a248ea45/04-computation/wronskian_even_proof.py), [Farey sampled spectra](https://github.com/eliottcassidy2000/math/blob/8a7d2a2c36151f4af491e2dc384b060273b7e4c8/05-knowledge/results/lrc14_spectrum_intersection_sum_kpswf12.out), [metagraph spine](https://github.com/eliottcassidy2000/math/blob/82b66aaf7fb142a3f5d7fb470e6a5aef545fd5e1/07-reflections/product-graph-sc-spine-fractal-dimensions.md). AI-assisted.
