# Counting admissible five-site two-moment collision shapes by span

Use [Fermat's exact chamber, prime data and local test](https://github.com/eliottcassidy2000/math/blob/115bd9015e43390d2e45c1910bf267f938c4b453/research/fermat-gilbreath-five-site-moment-collisions-consecutive-primes.md). We count **ordered gap shapes**, not prime occurrences, and only for that named stencil and strict comparison chamber. A shape is admissible when its five offsets do not occupy all residue classes modulo any prime.

For reduced c/a=m/n>4/3, g=gcd(n,3), and dilation k>=1, the exact normal form is
```
(a,b,c,d) = (k/g)(n²,3m(m−n),nm,n(2m−n)),  prime span = 6km²/g .
```
The admissibility veto is precisely 3 not dividing k and (n/g)m=1 mod 3. Let P(H) count primitive (k=1) admissible shapes and A(H) count all admissible shapes of span at most H. Then
```
P(H) = [3/(8π²)] H + O(sqrt(H) log(2H)),
A(H) = [7/(16π²)] H log H + O(H).
```
Without the local veto the constants are 9/(16π²) for both H and H log H, respectively. Thus the limiting proportions are 2/3 for primitive shapes and 7/9 including dilations. The two primitive span squareclasses contribute equally to each primitive leading constant.

## Exact class count

Count residue pairs (m,n) modulo 9 with gcd(m,n)=1, separating g=1 and g=3. Start by excluding m,n both divisible by 3; coprimality at other primes will be imposed next. For g=1 there are 54 classes before the veto: six choices for n and nine for m. For each n the veto removes three choices of m, leaving 36. For g=3, there are 18 classes: three choices for n divisible by 3, and six units m. The values n/3 = 1,2 (mod 3) each lose three classes and n/3=0 loses none, leaving 12. If 3 divides k retain the entire count, since all offsets then share a residue mod 3.

For a given residue pair, the count in 0<n<3m/4, m<=X is
```
(3X²/8)/81 * (27/(4π²)) + O(X log(2X)).
```
Indeed the triangle has area 3X²/8. Apply Möbius inversion for common divisors d coprime to 3. At fixed d<=X, the residue pair is carried bijectively to a residue pair modulo 9 after dividing by d, and its lattice count is area divided by 81d² plus O(X/d+1). Summing the errors gives O(X log(2X)); extending the main sum to all d costs O(X). Its Euler product is 1/zeta(2) divided by (1-1/9), namely 27/(4π²).

Take X=sqrt(Hg/(6k)). The resulting main term per k is H/(192π²k) times the weighted count of residue classes, weighting g=3 threefold. This is 72 or 108 according as 3 does not divide k or does. At k=1, each g contributes half the 72. The sum of the lattice errors for k<=H is O(H), for instance by grouping k in [H/2^(j+1),H/2^j] and summing O(H(j+1)2^(-j/2)). The harmonic sums of k divisible and not divisible by 3 contribute (1/3)log H and (2/3)log H, giving [108/3+2*72/3]/(192π²)=7/(16π²).

## Finite replay and scope

Enumerating reduced slopes m,n in the indicated region gives (H, primitive admissible, all admissible, all unfiltered):
```
1000       35      170      213
10000      367     2701     3441
100000     3828    37335    47719
1000000    38044   475500   608576
```
The local test does not count how often primes realize a shape, does not show they are consecutive, and does not control Gilbreath's wall starting at 2. In particular the constants above must not be used as prime-window densities.

## Historical comparisons

- [Farey/Fibonacci additive-basis scout](https://github.com/eliottcassidy2000/math/blob/9810b243204af4b8a1d4a65e36d3008ba8135bee/04-computation/farey_fibonacci_additive_basis_s169.py) separates the reduced address from the carried payload. Here the reduced denominator changes the fold without necessarily changing its span.
- [Lonely-runner CRT quotient](https://github.com/eliottcassidy2000/math/blob/9810b243204af4b8a1d4a65e36d3008ba8135bee/07-reflections/lrc-n14-metagraph-crt-proof-s524.md) warns against multiplying unrelated success rates. Here the one-prime filter is counted exactly before coprimality outside 3 is imposed.
- [Real-and-adic Mahler carry separation](https://github.com/eliottcassidy2000/math/blob/9810b243204af4b8a1d4a65e36d3008ba8135bee/05-knowledge/results/mahler_waring_pillai_carry_separation_20261130/README.md) distinguishes a real constraint from a local reading. In this chamber, the real slope inequality fixes the triangle area, while the mod-9 table acts on its residue labels only.
