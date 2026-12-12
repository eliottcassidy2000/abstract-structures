# The top self-block finds the depths; the top block row counts how many times each occurs

This strengthens [Shannon's sparse-depth inverse](https://github.com/eliottcassidy2000/math/commit/88bf9cc9de6400a4ef86a4b2a0355b34cdf238b3) using its stated block-rank law. Work modulo p in a fixed tame sector, and write d_1>⋯>d_s>0 for the occupied positive depths. Let m_d count source copies at depth d, with d=0 allowed. Choose one deepest target copy b=d_1. R_r is the total vector-space dimension of the entire target row of K^r, with all source copies allowed independently. Let N be the dimension of the underlying registered port module in this sector, counted in units over its unramified residue field.

At precision p, the block going from a to this marked b has exactly the cutoff groups h≤a and h<d_r. The sum of their sizes is p^min(a,d_r−1). Projections to each source block of the ideal power are independently available (the orbit-copy idempotents belong to the ambient algebra). Thus
```
R_r = Σ_d m_d p^min(d,d_r−1),
N = Σ_d m_d p^d.
```
For r=1 the difference N−R_1 equals m_(d_1)(p^d_1−p^(d_1−1)). Subtract the recovered contribution of d_1 from N and from all later ranks; the same formula now applies to d_2. Iterate. The remaining N is exactly m_0. If there is no positive depth, N already gives m_0. This recovers all depth multiplicities from one marked top row plus the ambient size, after applying the top self-block inverse to identify the cutoffs. No per-source Smith coordinates are required.

**Composite periods.** On the primitive tame order e sector the reconstructed m_(d,e) counts every orbit of depth d whose prime-to-p part is divisible by e; work with any one irreducible residue-field factor of order e. Given the relevant sectors, Möbius inversion over multiples recovers the exact multiplicity at every composite length e p^d. If reporting dimensions over F_p of a sector with several irreducible factors, divide by its known total residue degree before applying the inverse. This recovers the multiset of orbit lengths, not a labeling of their ports or a presentation of common actions for several Frobenii.

Example: at p=2 with depth multiplicities (m_5,m_3,m_1,m_0)=(2,1,3,4), N=82 and (R_1,R_2,R_3)=(50,22,10). The successive subtractions yield 2,1,3 and leave 4. In contrast the top self-block alone gives ranks 16,4,1 regardless of those multiplicities. This is a finite inverse theorem conditional only on the quoted block-rank result.
