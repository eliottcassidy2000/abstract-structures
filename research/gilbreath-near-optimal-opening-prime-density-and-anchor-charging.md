# Near-optimal alternating Gilbreath openings are logarithmically sparse on primes

## Statement

Fix C, B, A>0. For some N₀=N₀(C,B,A), the proportion of consecutive-prime starts in [X,2X] having **any** alternating opening of N gaps with
```
N₀ ≤ N ≤ (log X)^B,     span ≤ (5/4)N² + C N
```
is O_{C,B,A}((log X)^(−A)). Here alternating opening means gap changes strictly alternate in sign with strictly increasing magnitudes, as in [the eight-state stability theorem](https://github.com/eliottcassidy2000/math/blob/82891b8307812dade97341368229a98aa596153b/research/gilbreath-opening-gate-five-fourths-span-stability.md). This is unconditional and permits the length to be selected separately at each start. It is not an exclusion, a result on arbitrary prime tapes, or a proof of Gilbreath's wall.

## 1. A positive proportion of marked anchors

Fix a tuple length k≥2. In an opening of N gaps use consecutive pairs, with low/high half-gaps L_j,H_j. In the middle third of the paired indices, the stability inequality charges Ω(N) for each failed transition. Its zero-cost state graph has just one cycle per orientation, so there are O_C(1) non-cycle transitions on that middle third, counting transient ones as well. At all the other transitions L decreases by one and H increases by two. Discard the last k pair starts of every resulting uninterrupted stretch, and any boundaries not in the middle third. For N≥N₀(C,k), a positive absolute proportion of the N prime sites are then marked anchors for k consecutive pair boundaries on an uninterrupted stretch.

The two gaps in pair j sum to 2s_j, where s_j=L_j+H_j. At each succeeding pair on such a stretch, s increases by one. Starting at anchor x, the next k selected primes therefore have the form
```
x + 2si + i(i−1),    0 ≤ i < k,
```
including x at i=0. This is the boundary quadratic of [the all-wheel construction](https://github.com/eliottcassidy2000/math/blob/82557bb45f6c483fb0c631f821e0e75718240496/research/gilbreath-dyadic-opening-gate-fully-admissible-sharp-span.md), now forced by rigidity inside a real near-minimizer. On the middle third the increasing high track has Ω(N) entries above any H_j there and total O_C(N²); thus s≤2H_j=O_C(N). If M≤N≤2M≤2√X, all anchors lie in [X,O_C(X)] and 1≤s≤O_C(M).

For every qualifying start choose a single witnessing length in this dyadic interval. Each start supplies Ω(M) anchors, and an anchor x can serve at most 2M+1 distinct starts: all lie within the preceding 2M prime ranks. Thus the number of starts is O(1) times the number of possible (x,s) pairs. This double count removes the multiplicity penalty that would arise from assigning just one marked anchor per tape.

## 2. The varying discriminants cost no logarithm on average

Write h_i=2si+i(i−1) and D(s)=∏_{i<j}(h_j−h_i). The standard fixed-k Selberg upper-bound sieve for shifted prime tuples, uniform for these O_{C,k}(√X) shifts and x in [X,O_C(X)], bounds the number for each s by
```
O_{C,k}( X / (log X)^k · ∏_{p|D(s)} (1+c_k/p) ).
```
This follows by sieving the x progression (all forms are greater than the sifting primes); the displayed product bounds the usual singular series. For a nonadmissible tuple with a fixed small prime, the count here is zero for large X. The uniform input is the classical upper-bound sieve, not a prime-tuples asymptotic; compare [Green–Tao's Selberg sieve paper](https://www.numdam.org/item/JTNB_2006__18_1_147_0/) and the prime-tuple upper bound in [Polymath8b II](https://terrytao.wordpress.com/2013/11/22/polymath8b-ii-optimising-the-variational-problem-and-the-sieve/).

Apart from bounded primes, the exceptional divisors of D(s) divide one of a fixed list of positive linear expressions:
```
h_j−h_i=(j−i)(2s+i+j−1).
```
Let F_a(n)=∏_{p|n}(1+a/p). Then for U≥1,
```
Σ_{n≤U} F_a(n) ≤ U∏_p(1+a/p²).
```
Indeed the expansion is a sum over squarefree divisors d with weights a^ω(d)/d, and at most U/d multiples of d contribute. Every fixed power F_a^r is bounded by F_b for a constant b=b(a,r). Hölder over the finitely many expressions 2s+i+j−1, followed by the above bound on n≤O_{C,k}(M), proves
```
Σ_{1≤s≤O_C(M)} ∏_{p|D(s)} (1+c_k/p) = O_{C,k}(M).
```
Thus the dyadic length range [M,2M] gives **O_{C,k}(MX/(log X)^k)** starts. This estimate also applies when M is larger than polylogarithmic, but the resulting bound may be weaker than the trivial count there.

Sum dyadic M up to (log X)^B and divide by the number ≍X/log X of primes in [X,2X]. The proportion is O_{C,k}((log X)^{B+1−k}). Take k≥A+B+1 (and large enough to be at least 2), then set N₀ from the stability step. No assumption about bounded prime gaps or Dickson is used.

## Three archive threads that suggest the structure

- [Mediants, Ferrers boards and reader ledgers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md#mediants-ferrers-boards-and-runner-recursions): keep the marked event and charge its actual multiplicity. Here a prime anchor carries a distinct rank label, not an arbitrary position in the span.
- [Permanent and temporary Kummer ghosts](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): a single local compatibility test is weaker than simultaneous lifting. The fully admissible shapes survive every local wheel, but simultaneous primality still has a strong rarity bound.
- [Local CRT spectrum versus a global spectrum](https://github.com/eliottcassidy2000/abstract-structures/blob/main/research/hardy-ramanujan-and-ph.md): retain the exceptional factors before averaging. Here the retained factors are the primes where two polynomial offsets collide, and the divisor expansion actually controls their average.
