# Arbitrarily strong logarithmic screens from finite fixed Erdős–Straus ports

The [four-row sieve](https://github.com/eliottcassidy2000/math/commit/98b4d46627c9e7e69e16a255655c929db9c0c442) extends to an arbitrary finite list of distinct primes q≡3 (mod 4), not only safe primes. On p≡1 (mod 840), for each fixed A>0 some finite list of first denominators (p+q)/4 leaves only O_A(X/(log X)^A) input primes through X failing every listed row. This is a restricted-denominator statement and is weaker as a global exception estimate than the known Vaughan bound; it does not eliminate the remaining exceptions.

## Antipodal growth without safe primes

Let q be any odd prime, set r=(q−1)/2, and n=(p+q)/4 for an input prime p>q in the progression. Start with {1} in the quotient of divisor residues and insert any nonsquare prime-factor copy a of n as a factor {1,a,a⁻¹}. Every resulting set is symmetric under inversion. If the final set omits −1, every intermediate set omits it too. No intermediate set can be unchanged by a nonsquare insertion: stability under a would put all powers of a into the set, and an element that is nonsquare in the cyclic group has even order and generates −1. Moreover, since no set contains −1, its inversion-fixed part is just {1}; each strict growth thus costs at least two points.

There is a second, distinct budget: if that quotient set contains opposite points u and −u, this does **not** by itself imply it contains −1, so do not impose an r-point limit on this set. The safe universal bound follows instead by separately tracking the ordinary subset products D of the chosen nonsquare copies. If D has opposite points then D/D contains −1. Therefore |D|≤r on a failed row. Each nonsquare doubleton enlarges D by at least one by the same stability argument, so there are at most r−1 nonsquare copies. This bound is sharp for repeated copies of a primitive generator as far as the antipode target alone is concerned. The actual three-target row can succeed earlier.

## Multiply the independent residue screens, not the factorizations

For s fixed distinct ports, a simultaneous failure has at most K=Σ_q (q−3)/2 distinct exceptional prime divisors among the shifts p+q, counted with labels. As in the four-row proof, sieve primality and forbid p=−q mod ℓ whenever ℓ is nonsquare modulo q. Use ℓ above all the fixed primes and all nonzero port differences, so the forbidden residues are distinct. Each shift screen contributes 1/2 to sieve dimension by fixed-modulus Mertens in progressions; primality contributes 1. Choosing exceptional products of at most K primes and running the same fixed-dimensional upper-bound sieve gives
```
O_{ports}(X (log log X)^K / (log X)^(1+s/2)).
```
The exponent K is fixed and large, so obtain any desired A by first taking s with 1+s/2>A and then letting X grow. Dirichlet supplies arbitrarily many port primes q≡3 mod 4; no infinitude of safe primes is needed. The constants are not uniform as the bank grows, and this does not justify choosing s as a function of X or proving exact coverage.
