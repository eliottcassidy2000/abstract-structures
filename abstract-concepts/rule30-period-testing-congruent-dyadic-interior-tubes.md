# Rule 30: period-congruent reads that cancel a growing edge tube

For the public single-impulse Rule 30 orbit, write u_t(I) for the bit at site I, L=1+X+X⁻¹, and S_t(i)=u_t(i)u_t(i+1) over F₂. Fix any proposed positive center period p, write p=2^a q with q odd, and put

    D = lcm(2, ord_q(2)),  with ord_1(2)=1.

For N=2^k and k≥max(a,4), the times N+δ and 2^D N+δ are congruent modulo p. More is true: across the entire observer diamond |δ|+|I|≤k−2, their bit difference is exactly a sum of D **interior-source** parities, with both moving edge strips of inward width k−2 and all inherited outer bits removed. This answers the congruence question posed with [Fermat's late-half annihilator](https://github.com/eliottcassidy2000/math/blob/c24ba7aa82f7cbbb15c860f51196ca0d04925855/research/fermat-rule30-late-dyadic-half-edge-annihilator.md); the earlier edge clock propagated from time zero, not from the matching cuts.

For N_l=2^l N, define J_l(δ,I) as the source contribution to u_(2N_l+δ)(I) from times N_l+δ≤s<2N_l+δ, excluding sites i=±(s−j) with 0≤j≤W=k−2. Then

    u_(2^D N+δ)(I) XOR u_(N+δ)(I) = XOR_(0≤l<D) J_l(δ,I).

## Proof

On one slab the inherited term is L^N_l u_(N_l+δ), which at I is the bit u_(N_l+δ)(I) plus the two bits at I±N_l, by Frobenius. Those two bits have inward addresses δ∓I. A negative inward address is outside the cone. Otherwise its address is at most W. The wing recursions give a period dividing 2^W by time 2^W−1, as in Fermat's proof. All N_l are multiples of that period, and N_l+δ is beyond the transient. Hence the inherited two-bit correction is independent of l.

A retained edge source at time s=N_l+δ+r and i=ε(s−j) has possible distance from the kernel edge h=j−δ−1−2r+εI. If h<0 it cannot contribute, and otherwise h≤W+|δ|+|I|−1<N_l. Its coefficient is the coefficient of z^h in (1+z+z²)^(N_l−r−1). Below degree N_l this agrees with (1+z+z²)^(-r−1) by Frobenius, so the coefficient is independent of l. The source bit uses inward addresses at most W+1; its period divides 2^(W+1) by time 2^(W+1)−1. Again all cuts have the same phase and are beyond the transient. Thus every individual eligible edge term matches on each slab. Summing the slab identities telescopes the intermediate reads, and the two common corrections disappear because D is even. Finally p divides N(2^D−1), proving the congruence.

In particular, if p is an eventual period of the actual center, then at I=0 the interior parity must vanish for every sufficiently large k and every |δ|≤k−2. To eliminate a proposed p it would suffice to force a nonzero center interior parity on this family for arbitrarily large k. No such forcing is proved here, and off-center reads are not assumed periodic. The analogous Rule 90 parity cancellation in Gilbreath does not control these Rule 30 nonlinear sources.
