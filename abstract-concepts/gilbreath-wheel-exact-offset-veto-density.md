# Hall's condition for a quadratic-offset prime wheel

The [bounded-error CRT argument](https://github.com/eliottcassidy2000/math/blob/e1f720ef52c7f0082ab51269e45f4ea7cb15c02e/research/heraclitus-gilbreath-bounded-cumulative-error-prime-blocks.md) assigns one splitting prime to each allowed cumulative error. For a prescribed finite wheel, this is an **if and only if** whenever the offsets are pairwise distinct modulo each wheel prime. Separate coverage of every offset by some prime is not enough.

Let E be the finite offset set, P the set of odd wheel primes, and Q(j)=A+Sj+D binom(j,2). Put R_p(e)={x mod p: Q(x)+e=0 mod p}. An index is a veto if every e∈E is blocked by some wheel prime. If the offsets are distinct mod p for all p, an index uses each prime to block at most one offset. Thus a veto gives an injective assignment of E to P, using only edges with R_p(e) nonempty. Conversely a matching saturating E gives a veto index by selecting one root for every matched pair and applying CRT. By Hall, the exact condition is |N(F)|≥|F| for every subset F of offsets. If it fails, there is a globally wheel-safe choice of offset at every index, not just an especially long initial segment. If it holds, the least *product of a certifying subwheel* is the minimum product among saturating matchings, with cost log p for choosing a prime. This product bounds an index within one period; it is not claimed equal to the first veto index.

There is an exact density formula even when offsets coincide mod some primes. With period M=∏P, the fraction of veto indices is
```
∑_(J⊆E) (−1)^|J| · ∏_(p∈P) (1−|⋃_(e∈J) R_p(e)|/p).
```
Indeed the product is the chance that all offsets in J are still allowed at a uniform CRT index. Inclusion–exclusion gives the probability that none is allowed. No probabilistic independence of prime gaps is used; independence here is solely CRT across primes.

## Exact hostile wheel with no veto

Take E={0,2,4}, P={11,13,17}, A=101, S=64, D=8. The root lists for offsets 0,2,4 respectively are
```
p=11 : {1,6}, {3,4}, ∅
p=13 : ∅, ∅, {1,10}
p=17 : ∅, ∅, {9,10}.
```
Every offset has a splitting prime and every prime sees an offset, yet {0,2} have only the single neighbor 11. There are zero vetoes in all 2431 indices of a full period (directly checked). Increasing S by 16M keeps the residue data, allows a wheel-safe even offset at every interior index, and makes every adjusted block larger than 14M. Use seven gaps of 2M and the remaining positive even gap as the eighth. All seven internal endpoints inherit the incoming endpoint's residues. At both ends of any whole number of periods take offset zero, which is allowed since A is coprime to the wheel. This constructs an arbitrarily long positive eight-gap toy tape for this wheel, **not** a consecutive-prime realization or a preserved Gilbreath saturation mask.

Three archive lenses: [golden-shadow quadratic charts](https://github.com/eliottcassidy2000/math/blob/a01f15c1d95b3c661cc06ec2eef4b43b8515b614/03-artifacts/substack/hook-G-golden-shadow.tex) distinguish a local quadratic address from its output; [tournament antipodes](https://github.com/eliottcassidy2000/math/blob/a01f15c1d95b3c661cc06ec2eef4b43b8515b614/07-reflections/complement-is-the-antipodal-map-of-the-arc-hypercube.md) suggest retaining both roots of a centered reflection without mistaking them for two simultaneous positions; [half-funded matching](https://github.com/eliottcassidy2000/math/blob/a01f15c1d95b3c661cc06ec2eef4b43b8515b614/05-knowledge/results/shannon_pair_read_half_credit_capacitated_matching_20261211.md) supplies the capacity-one bookkeeping, which here is a physical constraint on each prime at one common time.
