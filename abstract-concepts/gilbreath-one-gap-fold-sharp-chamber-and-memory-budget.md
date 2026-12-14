# Sharp chamber count and delayed information budget for a single Gilbreath gap

Extend [Kaczynski's actual depth-eight paired carry](https://github.com/eliottcassidy2000/math/blob/b552aea6d8641caf8553d256a6c16049972267f3/research/gilbreath_actual_prime_overlap_delayed_carry_depth_eight_20261214.md). The next result concerns one unknown left half-gap and an exact fixed right tape. It does not assert a lower bound for all algorithms that see the actual left gap.

## Exact sharp count as a function of the total driver

Let F_0(x)=x>0 and F_(j+1)(x)=|F_j(x)−b_j| for a nonnegative integer driver b_0,…,b_(d−1) coming from the left edge of the fixed right tape. Write S=Σb_j. The maximum possible number of strict edge comparison signatures, as the real seed x>0 varies and the driver ranges over tapes with those parameters, is exactly **min(2^d,S+1)**.

For the upper bound there are only 2^d strict sign words. Every fixed prefix sets an interval and every partial iterate is of the form ±x plus an integer there. Therefore every threshold is integral. For x>S the trajectory falls strictly at every comparison and there is no further threshold. There are at most S positive threshold addresses. Strict intervals cannot have the same word on opposite sides of a threshold, since the feasible set of one word is an interval.

For sharpness, use induction on d. A tail of sum T with comparison thresholds 1,…,T, under prepending b, has preimages b+a and (when positive) b−a for a=1,…,T, together with its new threshold b when b>0. If S≤2^d−1, take T=floor(S/2), b=ceil(S/2); T≤2^(d−1)−1 and the resulting addresses are all of 1,…,S. The case S=0 has no threshold. If S≥2^d−1, take T=2^(d−1)−1 and b=S−T; all 2T+1 addresses are positive and distinct. Every driver is realizable from some nonnegative right tape: starting from its last singleton b_(d−1), build each preceding row by beginning at b_j and cumulatively adding the child entries. For strictly positive b all internal right comparisons so built are strict.

## An arbitrarily delayed, exponentially ambiguous packet

Fix a prefix length m, future depth d≥1 and positive modulus M≥2. Let L be a multiple of M and the small primes ≤m+d+2. Choose a multiple K of L larger than 2(1+(2^d−1)L). After m common positive drivers of size K, take the remaining drivers K·2^(d−1), K·2^(d−2),…,K. Take the 2^d seeds
```
x_j = mK + jK + η_j,   η_j=1+jL,   0≤j<2^d.
```
They are congruent modulo M. They all share the same *strict* falling prefix of length m, then occupy the 2^d distinct strict intervals (jK,(j+1)K) of the future driver after subtracting mK. On each such interval the final apex is either η_j or K−η_j: endpoints map to 0 and K in some order, since they are multiples of K, the driver ends at K, and every piece has unit slope. Equivalently this is the scaled alternating triangular-wave fold of the descending dyadic driver. The resulting apices are pairwise distinct, because the η_j are distinct and all less than K/2.

Every right entry is the same integer across the family and the left trajectories have the same modular and signed comparisons through the shared prefix. Thus a register that is to recover even the *final integer apex* on this family must distinguish 2^d states (at least d bits) beyond the common observations. This is independent of the size of the earlier m. The depth-eight source above gives an unconditional two-packet prime example, but it does not provide the full finite family on primes.

Under Dickson's conjecture, each of these finitely many packets can be realized by actual consecutive primes in the same starting congruence class modulo 2M. For each small odd prime ≤m+d+2 the designated offsets lie in two residue classes only, 0 and 2, because K,L are divisible by that prime and x_j≡1. Choose one common starting residue avoiding the two; all offsets are even. Larger primes cannot be covered by the m+d+2 designated positions. To force consecutiveness, put each unwanted intervening offset in its own prime congruence using separate primes larger than the full diameter and match the chosen small-prime residues and the starting mod-2M residue by CRT (for any other p dividing M choose an admissible residue and lift it). The resulting affine forms are admissible, and Dickson supplies the prime packets. This conditional conversion is only a statement about chosen windows, not about the anchored Gilbreath wall.
