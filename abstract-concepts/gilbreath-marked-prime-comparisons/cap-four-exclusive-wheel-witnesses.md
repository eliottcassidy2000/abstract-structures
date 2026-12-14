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
