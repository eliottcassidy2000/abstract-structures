# Denominator 42: classification of multiplicative residue banks with at most three witness primes

[Base-42 stability cone and exact divisor test](https://github.com/eliottcassidy2000/each-problem/commit/b89b86f39eafb1c3f58574cc7272c5ddf00b2b72): D(6d)=42 when gcd(d,6)=1 and, for each divisor a>1 of d, both 2a+1 and 6a+1 are composite.

Use a finite bank Q of distinct odd witness primes, M=product Q, and a subgroup G of the units modulo M. Require every g in G to have a zero of 2g+1 somewhere in Q and a zero of 6g+1 somewhere in Q, not necessarily at the same prime. This is the residue-only certificate; for each supplied divisor a>1 the prime witness must separately be a proper divisor. The identity forces 3 and 7 to be in Q. A union of admitted unit classes forming a nonempty multiplicatively closed set is automatically a subgroup.

## At most three witnesses

If every g is 1 mod 7, coverage of 2g+1 forces every g to be 1 mod 3. Indeed a g outside that mod-3 class and its inverse must both use the third prime q (7 gives no witness on 1 mod 7). Thus both are -1/2 mod q, implying q divides 3, impossible. This is just a subgroup of the old cone modulo 21.

Otherwise put K=ker(G → F_7^×). Each g outside K and its inverse must both use q for 6g+1, so they are both -1/6 mod q. Hence q divides 35, and distinctness forces q=5. All of G outside K has mod-5 coordinate -1. Pick one outside element g; all of gK is outside and therefore K has mod-5 coordinate +1. The projection to F_5^× now has kernel exactly K and image {±1}, so its order equals the order of the mod-7 image. The latter is also {±1}, with the signs matched. Neither of these coordinates can witness 2g+1, since 2(±1)+1 is 3 or -1. The mod-3 coordinate must therefore be 1. This forces the single new subgroup, {1,34} mod 105.

For this subgroup, 3 divides 2a+1, and either 7 or 5 divides 6a+1 according to the paired sign. All are proper for a>1 supported on the indicated classes of primes (or any a>1 in these unit classes). Thus *exactly three witnesses are needed to reach outside 1 mod 21*, and the new cone has two classes modulo 105. Its unit-class fraction is 1/24, compared to 1/12 for the original cone, so it is not a density gain. For example the prime 139 is 34 mod 105, and every index 6·139^k has denominator 42.

## Any finite bank cannot strictly enlarge the full old cone

If G contains the full preimage of 1 mod 21, then on each pair of fixed mod-3 and mod-7 coordinates that occurs, all other CRT coordinates can be chosen independently. If such a pair has a nonidentity mod-7 coordinate, choose every other coordinate to avoid its at-most-one local root of 6g+1 (every odd-prime unit group has size at least two). That element has no witness. So every element is 1 mod 7. The same argument for 2g+1 forces 1 mod 3. This does not exclude a different, nonnested cone with a larger witness bank.

## Transfers

- [S94 sector-coupling ledger](https://github.com/eliottcassidy2000/math/commit/82195bf9ea49fdb2b7d25e7d817bca653d851b19): CRT gives separate ambient coordinates, but subgroup closure can require correlated signs.
- [S95 Casimir collisions](https://github.com/eliottcassidy2000/math/commit/2b30be9915bed68d9572d56ce7f151d05f6235f3): the denominator observer identifies the stable outputs, not which prime supplied a local composite witness.
- [S95b hard-core packing connection](https://github.com/eliottcassidy2000/math/blob/9ad099f29c56e10a27f2b5b434d433c634795d3a/07-reflections/the-cartan-passage.md): a union-of-covers test alone omits compatibility. Here taking inverses forces the exact two-state rule before permitting a cover.
- The [universal rooted-clone content theorem](https://github.com/eliottcassidy2000/each-problem/commit/e08260ba81fe77d3115eb737b93efcf9d85e3053) translates this into gcd 42 for Hamilton-count differences at clone size 1+6d; it does not assert identical individual differences or realize a Hamilton spectrum.

Scope: exact small-bank classification and a no-extension statement for banks containing the entire original CRT cone. No density or classification of actual Bernoulli indices beyond these sufficient cones.
