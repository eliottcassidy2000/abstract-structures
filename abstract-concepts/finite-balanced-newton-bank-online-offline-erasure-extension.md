# Finite balanced Newton bank — online/offline erasure equivalence

Aliases: residue-tree prefix compiler, unit Pascal bank, adaptive physical-address reserve.

**Carrier:** distinct integer address pool A, prime p, target m. A selected set is balanced iff its loads differ by at most one modulo every p-power. Equivalent to a p-adic unit determinant of the first |S| Newton-binomial columns.

**Operation:** a balanced prefix smaller than maximum feasible capacity can always grow by one fresh address: descend into a least-filled child that has unused balanced capacity. A flagged erasure deletes the queried site without changing the selected prefix.

**Invariant:** an online strategy with m successful reads after ≤E flags exists iff every offline deletion of ≤E addresses leaves some balanced m-set. The exact residue-tree failure radius gives the online threshold. For m=p^k, it is minimum occupancy mod m; min bank size m(E+1).

**What is lost:** rank completeness is not hidden-state independence. Object-dependent flags can alter the actual conditional distribution, so this invariant does not imply an unchanged orientation TV or exact signed repair. Nor does a one-prime unit chart establish simultaneous unit determinants at all primes.

**Next check:** minimum finite bank for non-power target and joint constraints over two different primes.

[Derivation, exhaustive replay, and application to Rule210](https://github.com/eliottcassidy2000/math/blob/590b7895e689b289aef3d8da13e565c387795665/research/heraclitus-rule210-finite-address-erasure-online-balanced-newton-compiler.md).
