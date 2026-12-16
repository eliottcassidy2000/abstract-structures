# Count the surviving starts at the Gilbreath flat-tail boundary

The [first-missing-prime horizon](https://github.com/eliottcassidy2000/abstract-structures/blob/cebaa439a75831718ba8feb13332231ba7772cb0/abstract-concepts/gilbreath-first-missing-prime-and-exact-tail-horizon.md) counts whether any start survives. Here we count the individual starts, retaining the joint shift-and-start labels. This also resolves the narrow boundary factors that a [first-order singular-series estimate](https://github.com/eliottcassidy2000/math/blob/3a6ae8d7e4360ba5cad93cf40ee127fd8340c0ef/research/gilbreath-primorial-packet-singular-series-universal-tail.md) can absorb in its error term.

Take prime p, a nonzero shift a modulo p, six head offsets 2ia+C_i for i=0,…,5 and C=(0,0,4,18,34,34), then p−d flat offsets 2ja+70 for j=6,…,p+5−d. For d≥1 and p>70 max(5,d−1), the number of joint pairs (a,x) for which all marked integers are nonzero mod p is exactly
```
d(p−7) + min(d,6).
```
For d=1,2,3, the exact histograms below have columns numbered by surviving start residues (not by endpoints or by shift size):
```
d   0   1   2   3
1   5   p−6
2   1   8   p−10
3   0   3   9   p−13
```
Independent boundary primes multiply these *joint counts* under CRT. At a prime dividing a, the collapsed head and tail must instead be counted directly. None of these counts asserts the marked positions are prime or the intervening positions composite.

## Proof

The flat offsets are distinct since a is nonzero. The omissions are the d positions obtained by setting j=6−h for h=1,…,d. Each corresponds to one possible starting residue x, the negative of that offset. A head mark spoils it exactly when
```
(i+h−6) a = n_i mod p,   n=(35,35,33,26,18,18).
```
A zero denominator does not spoil any shift. For fixed h, the nonzero-denominator fractions are all distinct over the rationals. At h≤5 check the five finite rows. At h≥6 the positive denominators increase strictly while the numerators do not increase, so the fractions decrease strictly. The cross-multiplication difference between any two is at most 70 max(5,d−1) in absolute value, so the nonzero differences stay nonzero mod p. There are five forbidden values of a per omission for h≤6 and six for h≥7. Summing the unspoiled (a,h) pairs gives d(p−7)+min(d,6). With a fixed a the distinct h correspond to distinct x, so this sum does not double-count.

For the displayed histograms, the forbidden shift lists for h=1,2,3 are respectively
```
−7, −35/4, −11, −13, −18
−35/4, −35/3, −33/2, −26, 18
−35/3, −35/2, −33, 18, 9.
```
The first two share −35/4; the second and third share −35/3 and 18; the first and third are disjoint. There is no triple overlap. The same determinant bound makes these exact mod p. This distinguishes a shift that loses two of its possible starts from one that loses just one even when both remain admissible.

Below the generic threshold the same recipe still works: use each modular forbidden set directly and sum its size, rather than assuming distinct reductions. The full joint distribution is the multiplicity distribution of the union of the forbidden sets.
