# Genuine consecutive-prime cones with zero driver parity and no local cooling

[The finite coarse collar](https://github.com/eliottcassidy2000/math/blob/bd026b61d6a485373be562ff4578b88e357f26df/research/gilbreath-million-gap-coarse-parity-renewal-368-and-219-driver-certificates.md) first assumes integer cap/reset data, then uses a dyadic Pascal contraction to count cooling drivers. [The prime-ending chord formulation](https://github.com/eliottcassidy2000/math/blob/6c8b82dfb22ece8232a8c462722401af35cd7ee1/research/riemann-gilbreath-dyadic-prime-ending-chord-tensor.md) identifies an all-zero driver band with equal/complementary residue words. Here actual consecutive prime windows simultaneously give zero bands, fixed comparison signs, and almost no fractional cooling. This is not an almost-prime countermodel and not a counterexample to the leading wall.

## Theorem

Fix L≥2, M≥2, H≥1 and 0<ε<1. Infinitely many length-L windows a of consecutive prime half-gaps have the following properties. Set D(a)_i=|a_(i+1)−a_i| and Δ(a)_i=a_(i+1)−a_i. For every valid cell (r,i) of this triangle:
* D^r(a)_i=Δ^r(a)_i>H and D^r(a)_i≡0 mod M;
* (1−ε)a_(i+r) ≤ D^r(a)_i ≤ (1+ε)a_(i+r);
* ν₂(D^r(a)_i)=ν₂(a_i), and these valuations strictly increase with i in the raw row.

In particular for an endpoint at the last gap, take any fixed number of right-edge fold steps less than L. Every incoming value is within relative ε of the **last** raw gap, and every driver parity is zero. All dyadic bands supported on the available local cone are zero too when M is even. One can enforce even modulus without loss by replacing M by 2M.

### Proof

Choose an even power of two B=2^b large enough that (1+1/(B−1))^(L−1)−1<ε. Choose k meeting the Banks–Freiberg–Turnage-Butterbaugh threshold for L+1 primes. Let A be any sufficiently large multiple of 2M and of every prime ≤k, with (1−ε)A/2>H, and use offsets A B^e for e=1,…,k. This tuple is admissible: at small primes every offset is zero and at primes >k there are fewer offsets than residues. Apply [Banks–Freiberg–Turnage-Butterbaugh, Theorem 1](https://arxiv.org/pdf/1311.7003#page=2) with g=1. Some fixed L+1 offsets, with exponents e_0<⋯<e_L, yield consecutive primes for infinitely many translates. Their half-gaps are a_i=(A/2)(B^(e_(i+1))−B^(e_i)). Hence a_(i+1)≥(B−1)a_i, M divides all a_i, and ν₂(a_i)=ν₂(A/2)+b e_i.

In Δ^r(a)_i the rightmost term is a_(i+r) with coefficient +1. The sum of absolute sizes of the earlier terms is at most a_(i+r)((1+1/(B−1))^r−1). All plain forward differences therefore stay positive and agree inductively with the absolute-difference array. This proves the relative estimate and the lower height bound. At the other end of the same binomial row the coefficient is (−1)^r, and every other term has strictly higher 2-adic valuation than a_i. Thus the first raw gap determines the exact valuation, while the last one controls the real size.

For any fixed finite depth R, take L>R, H arbitrarily large. Thus the full prime half-gap row at depth R is unbounded, not just nonbinary. A uniform extension of a finite binary reset must use an endpoint-dependent depth (or use a criterion weaker than a full-row reset). This does not preclude a fixed-length *moving* collar entered with valid binary drivers; it specifically rules out proving its renewal by excluding zero bands everywhere or by using a uniform absolute cap at a fixed depth. The infinite left wall from 2 is untouched. No rate in prime rank is asserted.

## Three old interfaces, now in one cone

1. [Curried Euler–Zeckendorf seam](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/05-knowledge/results/curried_euler_zeckendorf_seam_20261209.md): a boundary evaluation can be stored as a function of a named bit, not as a scalar. Here registering the all-zero tail does determine its action **after** a binary reset (identity); it gives no bound on the value entering the tail.
2. [Tetrahedral prime-ending current](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/05-knowledge/results/prime_ending_braid_wheel_magic_ghost_20261209.md): making A divisible by 10 keeps the decimal ending constant, so the closed ending word has zero signed current despite strict integer comparisons throughout the cone.
3. [Four-coset Smith cut](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/research/lonely-runner-four-coset-tensor-smith-dyadic-loss.md): the observed cut matters. Here the two ends of the same exact Pascal functional control different norms, with precision loss of any prescribed finite number of low digits. This is an explicit mixed-norm obstruction, not a direct application of the planar two-error theorem.

An arithmetic renewal proof now needs a comparison between the first allowed reset depth for a particular endpoint and the actual magnitudes inherited at that depth. In particular, a parity-cooling statement alone cannot certify entry into its applicability regime.
