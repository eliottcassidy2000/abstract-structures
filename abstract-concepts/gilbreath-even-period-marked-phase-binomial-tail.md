# The marked near-ceiling law at every even period

Apply the [marked four-gap count](https://github.com/eliottcassidy2000/abstract-structures/blob/efd3ec8aa0401d530366428e9af08ce78002dbc4/abstract-concepts/gilbreath-positive-four-gap-marked-phase-cubic-tail.md) to the [even parity-balanced shell theorem](https://github.com/eliottcassidy2000/math/blob/aff3cc577ebc12fffb3684784ce58bf85137a7cd/research/littlewood-gilbreath-even-period-extremal-phase-count.md). Fix the nonzero period advance modulo the odd prime p, the physical starting phase modulo L, and the desired length H=(L−1)p−L−s. Put k=⌊s/2⌋ and use the shell theorem's range p>(L−2)(k+1). All its phase counts here are in the parity-balanced model, not necessarily in the narrower high-plateau model.

Of p^(L−1) shape-and-start residue classes, the exact number allowing H gaps is
```
s=2k:    binom(k+L−1,L−1) + binom(k+L−2,L−1)
s=2k+1:  2 binom(k+L−1,L−1).
```
The count is one at exact equality, and for large s in range at fixed L its density is asymptotic to (s/p)^(L−1) / [2^(L−2)(L−1)!]. The physical-phase condition allows multiplication of these counts across independently constrained primes by CRT; it does not produce actual primes.

Indeed an extremal shell of deficit 2j has L·binom(j+L−3,L−3) unmarked phases with one qualifying gap. A gap in that shell allows s+1−2j starting points. The unique maximum gap description from the shell theorem excludes a second qualifying gap in the near-ceiling regime. Reanchoring and renaming the hit labels cyclically makes the L starting phases equinumerous, so divide by L. With q=L−3, the generating function of the shell weights binom(j+q,q) is (1−z)^−(q+1), while the odd-slack fit multiplicity has generating function 2/(1−z)^2 and the even one (1+z)/(1−z)^2. Multiplying gives exactly the displayed binomial read. This is a marked convolution, not a new estimate on the occurrence of primes.
