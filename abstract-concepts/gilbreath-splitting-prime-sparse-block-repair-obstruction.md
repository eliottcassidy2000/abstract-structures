# A sparse block-sum defect can hide one splitting prime completely

The [affine endpoint splitting clock](https://github.com/eliottcassidy2000/math/blob/ec13a9afde23dd1966fe1c357059c5ebd0720cbd/research/fermat-gilbreath-affine-prime-endpoints-splitting-clock.md) requires exact cumulative quadratic addresses. Agreement of even almost all block sums with the proposed progression does **not** by itself preserve its obstruction at a single splitting prime, even with bounded cumulative error and all internal endpoints retained in the local prime test.

Take even nominal block sums B_i≥20 in an arithmetic progression, i=0,…,L−1, with nominal endpoints F(0)=A odd and F(i+1)−F(i)=B_i. Fix an odd prime p≥11 at which F has degree two, and take p∤A. Put
```
e_i = 2 if F(i) ≡ 0 mod p, otherwise 0,
P(i) = F(i)+e_i.
```
Every P(i) is nonzero mod p. The cumulative error takes only the two values 0 and 2, and the real block sum differs from its nominal value only across an edge incident to a nominal root. There are at most 2⌈(L+1)/p⌉ roots in the L+1 consecutive indices, hence at most 4⌈(L+1)/p⌉ altered blocks. Each change is ±2. All altered block sums stay even and at least 18. Inside each block use seven of the eight positions at even offsets 2,4,…,16 from P(i); at most one is zero mod p, so these positions can be chosen while keeping all nine block endpoints nonzero mod p. Taking successive differences gives eight strictly positive even gaps. No actual prime occurrence is asserted.

The distinction from a random erasure model is sharp: after fixing the prime, the exceptional blocks target its two root classes. Agreement proportion 1−O(1/p), accompanied by a bounded cumulative error, is compatible with suppressing every veto of this prime.

## Several prescribed large primes

The same argument works simultaneously for a *fixed finite* bank of s distinct odd primes, all >s+7, all coprime to A and the quadratic leading coefficient. At any nominal endpoint divisible by some bank prime, choose e_i from 0,2,…,2s avoiding every forbidden residue, since each prime forbids at most one of these candidates. At all other endpoints leave e_i=0. At most `4 Σ_p ceil((L+1)/p)` block sums change. If each nominal block is at least 4s+16, every repaired block is at least 2s+16; choose seven good positions out of the interior candidates at offsets 2,4,…,2(s+7), at most s of which are blocked. This removes every veto from the chosen bank, with cumulative error in [0,2s]. It neither covers all primes nor shows that the repaired tape retains depth-six saturation. A transfer to the true prime array must use something stronger than the density of nominally correct block sums, such as restrictions on where the cumulative error can change.
