# One table read counts breaks and their moments across unknown mixed macro lengths

**Proved for a redesigned finite bank on either signed Collatz rail.** An endpoint read of O_d(log H) bits, from a fixed starting receipt, recovers the total number of broken seams and the first d binomial moments of their backward chunk positions over at most H chunks. The endpoint must be at a completed chunk boundary. The read does not need the total duration or the sequence of macro lengths. It is not a decoder for the unchanged six-hop ternary alphabet or an arbitrary Collatz path. It extends the [slope-one count](https://github.com/eliottcassidy2000/math/blob/60196101581b2ec02bb388914d1e614b5642eae2/research/collatz-growing-wheel-aggregates-hidden-gap-count-in-one-read.md) and the [square-modulus centroid](https://github.com/eliottcassidy2000/math/blob/fe1dd0195475903a079849e743d02d9bc3e27731/research/collatz-slope-one-square-reads-macro-centroid.md).

## Fixed point cancels the unknown baseline

The two-hop odd-to-odd packets A=(1,3) and B=(2,2) are affine functions (9x+5s)/16 and (9x+7s)/16. A has no even halving depths; B has two. Let ℓ be a positive integer coprime to 7 and choose
```
q = (16^ℓ − 9^ℓ)/7 > H^(d+1),  M = q^(d+1).
```
The integer q is prime to 2,3,7: after division by 7 the geometric quotient is ℓ·2^(ℓ−1) modulo 7. The all-A fixed point x_* = 5s/7 is well-defined modulo M. Fix the boundary start x≡x_* mod M.

A chunk has ℓ packets, all A except for an optional B in the last slot. In coordinates centered at x_* it is exactly the affine rule
```
z ↦ G z + (s/8) ε,   G=9^ℓ/16^ℓ=1−q u,   u=7/16^ℓ,   ε∈{0,1}.
```
All denominators and u are units modulo M. Allow macro lengths of two or three chunks (or any known collection of lengths at least two). In the first two chunks of each macro take zero, one, or two optional switches, and pad any remaining chunks with A. This gives the ternary macro break counts 0,2,4 at *each* allowed length, without changing the switch coefficients at chunk boundaries. Only a length bound H is needed to decode.

## Binomial moments read backward

Let J≤H be the actual total chunk count (possibly unknown). Define S_j=Σ_(i=1)^J ε_i binom(J−i,j), for 0≤j≤d. Writing y for the final height, the normalized endpoint residue is
```
(y−x_*)/(s/8) ≡ Σ_(i=1)^J ε_i G^(J−i)
                ≡ Σ_(j=0)^d (−q u)^j S_j     mod q^(d+1).
```
Because 0≤S_j≤Σ_(t=0)^(H−1) binom(t,j)=binom(H,j+1)<q, recover S_0 modulo q as an ordinary integer. Subtract it, divide by q, invert −u modulo q to find S_1, and continue recursively with known coefficients. The number of broken depths is 2 S_0; 2 S_j is the corresponding chunk-weighted moment for j≥1. One knows the physical final table size modulo M instead of y if desired, since m=4y+s is invertible for y modulo M. For fixed d, taking the least eligible ℓ gives log M=O_d(log(2H)). Any named finite choice sequence is realized by genuine positive integers on each rail: its finite shortcut word and the final odd condition specify a dyadic cylinder, and the starting receipt modulo M is independent by CRT. One can prepend a common surplus-building odd head if noncontraction over the whole finite path is desired.

For example ℓ=3 gives q=481 and M=231361. For two banks of five chunks, switches at positions {1,4} or {2,5} both give 2 S_0=4 breaks but S_1=5 or 3. For the + rail the centered starting receipt corresponds to x=132207 modulo M; the two ending height residues are 209047 and 155175 respectively. This example can use a two-chunk macro followed by a three-chunk macro.

## The same lift works for the literal five-hop 0/2/4 alphabet

[Von Neumann’s unequal-macro construction](https://github.com/eliottcassidy2000/math/blob/05a092e77c645b19b5119076e127cc750797f2b4/research/collatz-ternary-break-counter-common-modulus-unequal-macros.md) supplies three five-hop cores with numerator carries 601, 1741, 2881 at common slope 243/2048. They can be used without replacing the three-way core by two binary switches. Set q=(2048^ℓ−243^ℓ)/1805, with ℓ coprime to 95 and q>2H^(d+1). Since 1805=5·19², reducing the geometric quotient modulo 5 and 19 shows q is prime to both (it is also prime to 2 and 3). Fix the start at the neutral fixed point 601s/1805 modulo q^(d+1). Keep the original layout: insert the choice at the first core of each macro and fill the rest with the neutral core. For g=243/2048, the centered first-chunk map is G z+(1140s/2048)g^(ℓ−1)ε for ε=0,1,2, where G=1−q·1805/2048^ℓ. All remaining chunks use ε=0. The switch coefficient and the slope defect divided by q are units because q is prime to 2,3,5,19. The same decoding therefore gives all moments of the literal three-way break counts, at backward chunk positions, regardless of the unreported completed macro lengths. The moments intentionally record physical elapsed chunks, not ordinal position in a list with unknown lengths.

## Prouhet explains the remaining order aliases exactly

Let the possible distances from the endpoint be 0,…,2^(d+1)−1. Split them by even or odd binary digit sum, and put the switches on one side or the other. These are permitted banks, for example with macros of exactly two chunks, placing switches freely in the two slots. The difference of their generating polynomials is
```
∏_(j=0)^d (1−z^(2^j)).
```
It has a zero of exact order d+1 at z=1, so the two banks have the same binomial moments through d and differ at d+1. At z=G the difference is divisible by q^(d+1), but after dividing by that power it is a unit modulo q: the leading factors are u times powers of 2. Thus the next q digit recognizes these two equal-moment histories, while the original read provably cannot distinguish them. Compare the [Prouhet–Tarry–Escott archive](https://github.com/eliottcassidy2000/math/blob/edf2cf7620cdb1a5d5323b80016fabd4437e4d4d/05-knowledge/results/littlewood_erdos1033_600_prouhet_tarry_escott_shared_part_20261212.md). No assertion about a single infinite Collatz orbit is made.
