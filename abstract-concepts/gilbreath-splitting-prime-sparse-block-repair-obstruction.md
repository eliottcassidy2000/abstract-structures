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

## Keeping the original binary phase mask and height difference

For an affine two-height tape, sparse repairs can even change both gap heights by the **same** amount in each repaired block. This keeps the eight-bit mask and its depth-six XOR exactly; it need not preserve real-valued saturation. Let a bank of s primes all exceed 17s and not divide the quadratic coefficient, assume p∤A for all of them, and assume all nominal gap heights are at least 34s+2. Call a block bad if any of its nine nominal endpoints vanishes at a bank prime. The nine addresses are quadratic in block index, so the number of bad blocks is at most 18 Σ_p ⌈L/p⌉. Allow a variable z_i∈{0,…,17s} only at boundaries adjacent to a bad block; keep all other z_i and z_0 equal to zero. Give boundary i cumulative displacement 16z_i. Inside block i change every gap by the common even amount 2(z_(i+1)−z_i). Its phase-r address has displacement
```
2[(8−r)z_i + r z_(i+1)],   0≤r≤8.
```
Thus it depends affinely on at most two variables, each with nonzero coefficient modulo every bank prime whenever it occurs. Keep only one copy of a shared boundary address. A variable occurs in at most fifteen addresses (its boundary and seven internal addresses on either side). Process the variables in order. Enforce each address when its last free variable is chosen; each address forbids at most one palette element per prime, so at most 15s are forbidden and a choice always remains. Addresses with no free variable were already safe: if a formerly bad address is at the initial boundary it was excluded by p∤A; otherwise a bad phase either has a neighboring free variable, or for a noninitial boundary has that boundary variable itself. The gaps stay positive, the cumulative displacement remains bounded by 272s, and at most three times the number of bad blocks can change. This rules out rescuing the single fixed-wheel argument merely by preserving the binary mask, within-block two-height form, and common height difference.
