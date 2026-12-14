# Four cap-four wheel primes cannot be replaced by any others

The [one-factor omission replay](https://github.com/eliottcassidy2000/math/commit/c9b8cf13157e2bbf99fb05b49821b1f6cc841da8) showed that 11, 13, 17 and 19 are indispensable inside the wheel through 19. Each is in fact indispensable among **all** prime-residue checks if the target is binary at depth 46. The following normalized raw words each have 47 digits and apex 2; their 48 physical partial sums exhaust exactly the marked prime and no other prime.

| Sole exhausted prime | Word |
|---:|---|
|11|`04010402212340423212343432104043404340404321042`|
|13|`24012340404340404340123434321232422321220401040`|
|17|`21234343104343434040401040404321012343431043212`|
|19|`24040401234043434321232122232243404040432122232`|

They were found by retaining the antidiagonals and checking every prime through 47 except the omitted prime. At depth 46 the four banks have 472, 24, 22 and 8 words respectively. The individual witness certificate is simpler than the search: fold the word by integer absolute differences and check the distinct residues of its cumulative sums of 2(g+1) at each prime through 47. No higher prime can be exhausted by 48 offsets. Each word therefore passes even the infinite collection of all other prime-modulus admissibility tests. This does not certify dispensability or indispensability for 3, 5 or 7; nor is this a consecutive-prime realization.

**Exact minimum, even allowing arbitrarily large primes.** [The seven-factor theorem](https://github.com/eliottcassidy2000/math/blob/b15c60d4eadf8530fb76c7f0c32f2b644d5727bf/research/gilbreath_cap_four_unique_minimal_wheel_20261214.md) shows that a set of prime-residue tests certifies normalized cap four at depth 46 exactly when it contains all of 3, 5, 7, 11, 13, 17 and 19. Each prime has a literal bad word failing only that test. The canonical bad-parent cut can be read on the penultimate cell of the new antidiagonal, removing the visited layer from the exact search.

**Sharp sparse-hot cutoffs and exchange of wheel factors.** [Proof and replay](https://github.com/eliottcassidy2000/math/commit/5e701b0065ba15aa941be643e3864193dca92290): maximum normalized digit 6 with two, three, or four hot sites (digits ≥4) gives first binary depths 27,32,36. At the first two depths the six primes through 17 are exactly necessary. With four hot gaps the five primes through 13 are necessary and one can choose either 17 or 23, a true disjunctive certificate. With maximum digit 7 and two hot sites, the sharp depth is 34 and just the five primes through 13 are necessary. With maximum digit 8 or 9 and at most two hot sites, depth 38 is sharp and 23 is indispensable.

**The entire optional-prime graph.** [Depth-38 literal vertex-cover classification](https://github.com/eliottcassidy2000/math/commit/f351d7add44d6a5454d6caaeea3fa4bd3bb26d0a) agrees with [Gauss's independent census](https://github.com/eliottcassidy2000/math/commit/4447f5ab642047713878d979cc6bd916e684f189). With two hot gaps the optional primes must cover 11–13–17 as a triangle, and only at height nine the extra edge 11–19. Always retain 3,5,7,23.

**A different use of a periodic cut.** [Fold-preserving repair](https://github.com/eliottcassidy2000/math/commit/be9249f3e5f0701c911b9004f1f89f84ea3f38b4) prices seam moves under a fixed parity mark, which guarantees integer height ≥3 in two of every three columns. The [dyadic gate](https://github.com/eliottcassidy2000/math/commit/50b00059908e559cbdd6bbbf21539f40c42a12b2) combines a changing valuation with a surviving parity state; for indefinitely repeated words, a failed shift comparison guarantees every column sees a hot visit in every run of m−N rows after the transient.

**No cooling at the exact minimum growing-wheel span.** [Odd-circumference proof](https://github.com/eliottcassidy2000/math/commit/41064a7943b95702327abe21c2e3a10fe48b330c): in Shannon’s optimum, the odd wheel circumference forces at least one odd seam; dividing all gaps by three leaves a nonempty parity response supported in just one residue class mod three. The dyadic valuation gate cannot erase it. Thus every period-Q optimizer stays hot, at exactly the unconstrained span cost, without a large seam perturbation. The tapes still depend on the finite wheel.
