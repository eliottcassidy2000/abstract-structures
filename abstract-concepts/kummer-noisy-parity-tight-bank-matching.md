# Tight parity-repair banks are exactly paired matchings

Extend [Erdős’s fixed Kummer erasure bound](https://github.com/eliottcassidy2000/math/blob/92dc40ecbefb8212adbd907e95e2a599fe0ac655/research/gilbreath-kummer-fixed-bank-erasure-parity-budget.md) to arbitrary wrong reports and a **finite order menu without reuse**. Fix top 2-adic depth e≥1. Each menu slot may realize any top parity row in its Kummer-allowed binary subspace; exact lifts modulo 2^e may be chosen freely within their parity class. This last condition is the Kummer quadratic relation criterion, not an assumption about a bank of already selected primes. The target is the marked coordinate mod 2^e; odd parts are not included. Suppose no slot allows the isolated parity row (1,0).

With t wrong reports and f known erasures require distance D=2t+f+1 between different target fibers. A bank has size at least **2D**. At equality it exists using the permitted menu slots iff their graph of compatible repair pairs has a matching of size D. Two slots are compatible if some nuisance vector b permits (0,b) in one and (1,b) in the other. Every optimal binary installation can be partitioned into such pairs.

## Necessity and rigidity

For target difference 2^(e−1) and nuisance differences 2^(e−1)y, the number of unequal reports is W(y)=Σ_i [a_i+b_i·y=1]. If any W(y)≤2t+f, erase up to f of those positions and split the others into at most t changes for each candidate, making their received transcripts indistinguishable. Thus W(y)≥D for all y. An informative row must have b_i≠0 because (1,0) is forbidden; a row (0,0) never helps on these rivals. The average of W over y is therefore at most half the bank size, proving the lower bound.

At size 2D, no row can have b=0 and W(y) is identically D. Writing
```
2D − 2W(y) = Σ_b [n_(0,b) − n_(1,b)] (−1)^(b·y)
```
and using Walsh orthogonality shows exact balance separately at every b. Pair opposite a within each b. The physical menu slots in the bank must therefore form a matching in the compatibility graph. This does not follow merely from checking whether each surviving set could be installed *after* faults.

## Sufficiency at full depth

For each matching edge choose the two indicated parity rows. Lift them with equal nuisance coefficients and target coefficients differing by one mod 2^e, allowed since the parity constraints are the only Kummer constraints. Normalize the character values to a common 2^e alphabet. The difference of the two readings is exactly the marked coordinate. Every rival with a different target has unequal reports in at least one position in every pair, hence at least D in the whole bank. The standard error/erasure distance criterion now gives unique recovery of the target, without necessarily recovering the nuisance vector. Distinct primes for finitely many rows are supplied by Chebotarev. This is sharp for the specified finite menu whenever the matching exists; it gives no upper bound on the required auxiliary primes.

The construction separates fixed order slots from choosing prime witnesses afterward, and target recovery from full exponent decoding.
