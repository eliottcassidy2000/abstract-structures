# Two fixed-separated quadratic prime packets have a fourth-root start bound

The [local polynomial-packet larger sieve](https://github.com/eliottcassidy2000/math/blob/162a4e1b4c65590071354ba5fe70390d21817133/research/gilbreath_polynomial_prime_packet_optimized_local_start_bound_20261214.md) gives a square-root launch count for one quadratic shape. A pair of launches a fixed nonzero distance h apart gives a fourth-root count, unconditionally, because the two launch residues share the same quadratic-character mark. This is [Gallagher's larger sieve](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/18/0/97714/a-larger-sieve) with exact two-shift local data, not an independence assumption.

Let F∈Z[x] be of degree two, with leading coefficient a≠0. Consider T integer starts x in an interval of width X≥2 for which both x+F(j) and x+h+F(j) are primes exceeding N at all j in a consecutive integer window of size N. Put D=|2ah|, E(D)=exp(Σ_{p|D}(log p)/p). If C E(D) X^(1/4)≤N for an absolute constant C, then
```
                   T ≪ E(D) X^(1/4).
```
For fixed shape and h, this saves a square-root factor in X over the single-packet bound at short launch widths.

## Exact local count

At every odd p not dividing ah with p≤N, complete the square. A translation of x reduces the two conditions to v and v+h both lying outside c times the set of squares including zero, for c≠0. The number of allowed classes is
```
 ν_p = (p−3+χ(c h)+χ(−c h))/4.
```
Here χ is the Legendre symbol, including χ(0)=0. The nonsquare indicator off the dilated image is (1−χ(cv)−1[v=0])/2. Multiply its translates and sum. The linear character sums vanish, the cross term is −1 because v→v/(v+h) bijects F_p∖{−h} with F_p∖{1}, and each of the two zero corrections removes the corresponding singleton or nonsingleton term. This yields the displayed formula. In particular if ν_p=0 at a good wheel prime there are no such starts at all; otherwise 1/ν_p=4/p+O(1/p²) uniformly. At p≡3 mod 4 the two directed marks cancel exactly; at p≡1 mod 4 their square-class sign survives. That is the same named-phase distinction as the four-vertex XOR comparison, rather than two independent exclusions.

## Larger sieve

Stop at Q≤N. Either a good prime already vetoes the pair, or the exact local counts give S(Q)=Σ_{p≤Q,p∤D} log(p)/ν_p≥4 log Q−4 log E(D)−O(1). Counting equal-residue ordered pairs and then charging each distinct start difference at most log X gives
```
 T(S(Q)−log X) ≤ Σ_{p≤Q,p∤D} log p − log X.
```
Take Q a sufficiently large constant times E(D) X^(1/4), with rounding absorbed in C. The denominator is positive and bounded below, and the prime log sum is O(Q). This counts actual prime-valued launches, not just admissible templates. It applies in particular to two consecutive-prime packets, but it neither varies h freely nor forces a bound on the prime-2 wall.

Direct checks of the local identity: 3,048 pairs (c,h) over primes 3 through 31. The global proof needs no prime-tuple conjecture.
