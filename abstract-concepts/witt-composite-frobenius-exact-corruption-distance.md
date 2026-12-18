# Exact error distance of unaligned Frobenius cycle reads

Consider unknown cycle partitions of fixed size N≥2. A physical slot at degree d reports only the cycle partition after raising a permutation to d: a length l splits into gcd(l,d) copies of l/gcd(l,d). Let the m slots have degrees d_i (repetitions allowed); the output alphabet at each slot is the set of partitions of N. This is not a model of aligned permutations, coherent maps, or geometric root lifting.

**Exact distance.** For nonempty S of primes occurring in the bank, put
`W(S)=2^(|S|-1) prod_(p in S) p` and `A(S)={i: some p in S divides d_i}`.
Among different source partitions the minimum Hamming distance of their reports is
`m - max_{S: W(S)≤N} |A(S)|`, with the empty option giving zero coverage.
The formula also holds for positive slot weights by replacing m and |A(S)| with total and covered weights. An identity slot, d_i=1, is never covered.

**Proof.** Given a pair with a nonempty set J of equal reports, apply the [composite extension hitting-set theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f657eea2593a675ac7db74bfb0753240ff13edec/sources/riemann-witt-composite-extension-ambiguity-hitting-set.md) just to the sub-bank J. It produces an affordable S with J⊆A(S). This bounds any pair's agreement. Conversely use the signed tensor of e_1-p e_0 in every p-coordinate in an affordable S. At a slot with p|d_i one factor is killed. At a slot with gcd(d_i,prod S)=1 every supported cycle length is unchanged, so the reports differ. The positive and negative parts each have total size W(S); adding identical fixed points gives size N. This realizes exactly A(S). If the most coverage is zero, any distinct pair gives distance m.

**Fault budget.** Recover uniquely with up to b arbitrary wrong reports and r erasures iff the distance is >2b+r. For necessity, erase up to r of the differing slots of a closest pair, then assign the remaining differing reports between the two sides, no more than b disagreeing with either side. Sufficiency follows by counting differing slots. The first size with an ambiguity under those faults is the least W(S) hitting at least m−2b−r slots. If that count is nonpositive, size two already suffices; if no S hits it, there is no failure. This is a static bank result, not a result about adaptive queries.

**Read-bank design.** R_(ab)=R_b∘R_a. Replacing a degree by any prime divisor can only improve the distance, since an equality for the prime read implies equality for the old read. Thus, when degrees are charged by an increasing cost and repetitions are allowed, composites are never needed for optimal protection (provided the prime divisors are available). If a fixed bank must have distinct degrees, simple replacement can violate the constraint; the distance formula itself still applies.

**Examples.**
- At degrees 6,10,15,35 the distance is 2 for 2≤N≤4, 1 for 5≤N≤19, and 0 from 20. Thus one arbitrary wrong slot is already fatal at size two despite clean recovery through 19. At size five, one 5-cycle versus five fixed points confuses 10,15,35; at size twenty, [10,1^10] versus [5^2,2^5] confuses all four.
- At degrees 3,5,7,11, the distance is 4 at N=2, 3 for 3≤N≤29, and 2 for 30≤N≤41. The first failure with one wrong report is at 30; all clean reads remain injective through 9,239 axes, since the first all-slot cube costs 8·3·5·7·11=9,240. One erased read and one wrong read together already fail at size three.
- Exact partition enumeration through N=31 reproduced both distance sequences in range. Replay by grouping partitions for each subset of slots; the largest subset with a repeated report gives the complement of the distance.

## Independent archive connections

- [Fibonacci pseudoprime witnesses](https://github.com/eliottcassidy2000/math/blob/d021f4aa5f1c31caf3bbd40e6ca150ed0203e2dc/05-knowledge/results/fib_prime_practical_s116l.out): a clean single witness can have false positives even if its small-range behavior is excellent. Here the minimum distance rather than the clean ambiguity size prices a second phenomenon, namely corrupted but plausible reports.
- [Torus-grid discrepancy with a Dedekind shadow](https://github.com/eliottcassidy2000/math/blob/d8b29ef260a7f75e229ee0bc7df9bef0340d868d/04-computation/lrc_q108_general_prime_dedekind_kps.py): the absolute residue discrepancy is not its signed projection. The analogous mistake here would be to count agreement after coherently adding different slots; the correct distance counts them separately, with positive weights if needed.
- [Free Collatz angle necklaces](https://github.com/eliottcassidy2000/math/blob/836cb689df8f365bf6e0b9aca036501331c50cba/01-canon/theorems/THM-4715-free-cycles-of-3x-plus-clock-realise-every-period-q-angle-orbit-and-the-christoffel-one-is-the-bulb.md): many different necklaces can share the same clock; their distinction survives a richer read. Likewise a Frobenius power erases some cycle partitions outright, and additional powers help exactly on pairs for which a new slot lies outside the hit set.
