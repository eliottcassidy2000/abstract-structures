# Narcissistic digit circles and the exact one-trim twin-window scale

## Radix atlas, bases 2–16

These are counts of **positive fixed points indexed by radix**, not the fixed points themselves. The totals use [Dik Winter's original enumeration](https://deimel.org/rec_math/dik2.htm) and the [archived histogram/carry dictionary](https://github.com/eliottcassidy2000/math/blob/553dd1014cab558bf86b8a072a21570b11cf13b1/05-knowledge/results/radix_carry_moments_and_tournament_orbit_dictionary_20261205/README.md). The factorization and two-digit split below are calculated independently. As [Gauss's replay](https://github.com/eliottcassidy2000/math/blob/af15a1bfbe0e3964774d6fa60841e0c6d28e04a8/research/narcissistic-base-census-quadratic-overlap-and-twin-deficit.md) caught, the supplied base-15 count 203 includes zero; the consistent positive count is 202.

| base | total | total factored | b²+1 factored | exactly two digits | three or more |
|---:|---:|:---|:---|---:|---:|
| 2 | 1 | unit | 5 | 0 | 0 |
| 3 | 5 | 5 | 2·5 | 2 | 1 |
| 4 | 11 | 11 | 17 | 0 | 8 |
| 5 | 17 | 17 | 2·13 | 2 | 11 |
| 6 | 30 | 2·3·5 | 37 | 0 | 25 |
| 7 | 59 | 59 | 2·5^2 | 4 | 49 |
| 8 | 62 | 2·31 | 5·13 | 2 | 53 |
| 9 | 58 | 2·29 | 2·41 | 2 | 48 |
| 10 | 88 | 2^3·11 | 101 | 0 | 79 |
| 11 | 134 | 2·67 | 2·61 | 2 | 122 |
| 12 | 87 | 3·29 | 5·29 | 2 | 74 |
| 13 | 201 | 3·67 | 2·5·17 | 6 | 183 |
| 14 | 103 | 103 | 197 | 0 | 90 |
| 15 | 202 | 2·101 | 2·113 | 2 | 186 |
| 16 | 293 | 293 | 257 | 0 | 278 |

One-digit positives contribute b−1. The recorded decreases 62→58 and 134→87 come entirely from the three-and-up counts: 53→48 and 122→74, respectively; with the one-digit increase, the second also offsets an unchanged two-digit sector. Base 13 has the strongest two-digit sector here (six), not the strongest total. Base-10's 88 is 9+79, whereas the archived self-converse tournament count at order 7 is 88 from two permutation packet types. That is a numerical echo, not a shared enumeration. The value 203 is the base-15 population size only when including zero, and is also the spelling of a base-four fixed point: 203 in base four is 35 and 2³+0³+3³=35. An exact replay, not an explanation of the coincidence. Another echo: in base 12, 29 divides both the total (87) and b²+1 (145); that factor comes from the circle calculation only in the latter.

## Why the two-digit formula is exact

For leading digit a≥1 and units digit c, the fixed-point equation ba+c=a²+c² becomes (2a−b)²+(2c−1)²=b²+1. Write D for the divisor count of the odd part of b²+1. All its odd prime factors are 1 mod 4, so the Gaussian integer count of ordered signed representations is 4D. For even b choose even first coordinate and positive odd second coordinate, leaving D. For odd b both are odd and choosing positive second coordinate leaves 2D. The two points (±b,1) are invalid boundary digits; every other point in the chosen sector is valid. Therefore the exact two-digit count is D−2 for even b and 2D−2 for odd b. As a quick structural check, an even base has no two-digit points iff b²+1 is prime; an odd base always has at least two. In all lengths an exact fixed histogram can be screened modulo b−1 by sum c_d(d^k−d)=0; it still needs exact digit replay. A fixed point ending in zero is paired with the one ending in 1 by replacing 0 with 1, and conversely for multiple-digit units-1 points.

## What transfers: enforce admissibility before aggregating rows

The prior [critical-window result](https://github.com/eliottcassidy2000/abstract-structures/blob/6e2387c05390d0ac5fd81786da54b2814d4cab5a/abstract-concepts/hardy-littlewood-moving-window-exact-single-spike.md) trims one row at width comparable to (log log T)². For twin–twin **singular-series weights**, the sharp uniform one-trim transition is smaller: put L=log log T. The trimmed mean approaches the ordinary mean when H/(L log log L)→∞; at H~cL log log L, c>0 fixed, there are windows whose trimmed mean stays above it by a fixed amount. Use the original window length as denominator. Exact overlaps still have weight zero. This is the local-factor estimate, not the prime triangle-deficit bound.

### Upper bound

The local factors at 2 and 3 force every nonzero row h to be a multiple of 6. In particular two surviving rows cannot share an actual translated integer h−2,h,h+2. For p>Q=H+10 the large-prime charge is assigned to just one nonzero row. With U the sum of 1/(p−4) over all such distinct primes, the nonnegative log boosts ell_h sum to at most 2U. The product bound from the distinct translated integers gives exp U≪L/log Q for H≤L³. The truncated weights are each O((log Q)²) and have the unconditional expected mean with error O(1/log H), by the [moving-window proof](https://github.com/eliottcassidy2000/math/blob/a25c77b424784904239e9d234599cb801bc18f35/research/parallel-prime-shift-local-singular-series-uniform-threshold.md).

Temporarily set aside the two rows with largest log boosts. All other boosts are at most 2U/3; the exponential chord bound gives total extra weight O(L^(2/3)(log Q)^(4/3)). To bound the smaller of the two set-aside **full** weights use a separate pair argument. At p>5 the sum of alignment multiplicities of distinct nonzero rows h,g is at most 2 unless p divides one of the differences between {h−2,h,h+2} and {g−2,g,g+2}. These nine differences are all nonzero, at most H+4 in absolute value, and their product has log-size O(log(H+4)). Extra multiplicity at these shared primes is at most 2. Factoring out the bounded generic product, Mertens' product estimate applied to the product of the six translated integers (log-size O(log T)) and to the nine differences proves
```
S(h)S(g) ≪ L²(log log(H+16))².
```
Thus after erasing the largest full weight, the upper excess over the truncated sum is O(L log log(H+16) + L^(2/3)(log Q)^(4/3)) plus the bounded generic-factor error. The lower bound loses at most one truncated weight and the generic-factor error. This settles H≫L log log L up through L³; for H>L³ even the untrimmed mean obeys the known uniform theorem (a single erased term is controlled by its pointwise bound O((log log(T+H+16))²)).

### Matching two-spike construction

Let y→∞, L₀=log y, z=(log L₀)/10, and D=product_(p≤z) p. Then D=L₀^(1/10+o(1)), far smaller than H~c L₀ log log L₀. Both chosen rows h and h+D can attain simultaneously maximal factors for all p≤z, by taking h≡0 there. For z<p≤y split the primes into two lists with the sums of log(1−1/p)^(-1) as equal as possible: putting each successive weight into the lighter list makes the discrepancy O(1/z). Prescribe h≡0 on one list, h≡−D on the other and use CRT with h in [P_y,2P_y]. Both rows get a boost of order (log z)² times log y/log z, or L₀ log log L₀, with an absolute positive lower constant. To see it directly normalize all factors for p>5 by the convergent generic product; a maximal alignment at a charged prime p contributes (1−1/p)^(-2)(1+O(p^(-2))), and uncharged primes do not reduce the generic product. The truncated contribution of either row is O((log H)²), negligible compared with its full weight. Even after deleting the largest row, at least one of these boosts survives over the truncated mean, yielding the required positive excess. All CRT congruences concern weights, not simultaneous primality.

The actual proof move shared with the digit circle is the ordering of the checks: first enforce integrality and boundary admissibility, then group the survivors. In the twin window, trying to make h and h+2 share a translated integer is the tempting but invalid chart: they cannot both survive modulo 3. The new step isolates the sharp smooth arithmetic contribution; actual prime scarcity or extra concentration still needs an analytic bound.
