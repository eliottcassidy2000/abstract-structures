# One common splitting prime prices the number of edits in an actual prime run

Combine [Heraclitus's finite-alphabet obstruction](https://github.com/eliottcassidy2000/math/blob/e1f720ef52c7f0082ab51269e45f4ea7cb15c02e/research/heraclitus-gilbreath-bounded-cumulative-error-prime-blocks.md) with [the exact two-level switch cost](https://github.com/eliottcassidy2000/abstract-structures/blob/220081dffc0b85cd4bcc10adb18fa2393da433da/abstract-concepts/gilbreath-splitting-prime-two-level-optimal-repair.md). Keep a fixed finite error alphabet E of size r. In the notation of the first paper assume actual consecutive-prime block endpoints A+Sj+D*binom(j,2)+e_j, e_j in E, block size b<=log^B A, and let s count changes of e_j. Under Dirichlet GRH the number of blocks K satisfies
```
K = O_(E,B)( min( (s+1)(log A)^2, (log A)^(2r) ) ).
```
In particular boundedly many erroneous block sums cost only a log-squared bound even when the alphabet has several possible offsets. This does not supply either the alphabet or the edit bound from a hypothetical Gilbreath counterexample.

## Use the intersection of the splitting subgroups once

The case of fewer than two blocks is trivial. Otherwise the first two actual blocks control |S|,|D| by O_B(A^(1/2)log^(B+1) A), plus O_E(1), with the same GRH short-gap estimate used in the finite-alphabet argument. For D nonzero, let Delta_c=(2S−D)^2−8D(A+c). Include in a modulus q the factor 8|D|, all fundamental discriminants of the nonsquare nonzero Delta_c, and a fixed factor making q>=20000. The subgroup on which all the corresponding quadratic characters are +1 has index h<=2^r and log q=O_(E,B)(log A). When h>1, [Lamzouri–Li–Soundararajan, Theorem 1.4](https://arxiv.org/abs/1309.3595) applied to the subgroup itself gives a prime p=O_(E,B)(log² A), coprime to q. All the polynomials split or have a repeated root modulo that *same* prime. If h=1, elementary exclusion via the primorial bound finds p=O(log q). If D=0 but S nonzero, use the same elementary argument avoiding 2S; if both vanish the strictly increasing endpoints range over a fixed finite set.

For large A, p<A. Every uninterrupted interval of p endpoint indices with the same offset contains a root mod p for that offset, so no such interval can consist of primes. There are s+1 constant pieces, each of length at most p−1, proving K+1<=(s+1)(p−1). The older simultaneous-index CRT bound remains stronger if s is very large. More specifically when E={0,2}, for a common splitting prime each offset supplies a nonempty forbidden level of one centered quadratic. The forced alternations give the sharper local bound s>=2K/p−O(1), with an absolute O(1). No independence of the two root classes is assumed.

A fixed wheel with no common splitting prime for the palette can miss an indefinitely long constant phase; this is why the common-prime selection and the switch count are complementary, rather than interchangeable.
