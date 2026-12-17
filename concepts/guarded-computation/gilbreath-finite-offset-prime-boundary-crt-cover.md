# Finite cumulative noise: a CRT upper bound for Gilbreath prime runs

The [overlapping Pascal argument](https://github.com/eliottcassidy2000/abstract-structures/blob/f349fa4eb20cc0753031ca84aac95d791ad04b45/concepts/guarded-computation/gilbreath-overlapping-pascal-hot-runs-prime-logarithmic-cap.md) forces a dyadic period in the *binary* gap bands of any sufficiently long hot run. It gives a logarithmic bound when each band is a single exact gap. Bounded local noise alone loses the arithmetic progression. A weaker condition than zero noise still gives a polylogarithmic bound: finitely many **cumulative** offsets for the prime boundaries.

## Finite certificate

Let j=0,...,M−1 index checkpoint primes in [X,2X]. Suppose each checkpoint is of the form B+jS+a_j for integer S>0 and a_j in a fixed nonempty finite set A. Set K=|A|. Let q₁,...,q_K be distinct primes less than X, none dividing S. Then
```
M < q₁···q_K.
```
Indeed assign one distinct prime to each named offset a. The corresponding equation B+jS+a=0 mod q has a unique j mod q. CRT gives a single time class mod the product where *every* permitted offset is composite. The entire product is a sharp certificate for the existence of an index meeting that specific full assignment (the least nonnegative CRT representative can give an earlier one). No prime tuple occurrence assumption is used.

More generally a prime can kill several offsets at once if they coincide in one residue class modulo that prime. Any set of distinct primes whose chosen residue classes cover A gives the same product obstruction. One can first restrict to any phase j=j₀ mod Q and filter the permitted offsets to
```
A_(Q,j₀) = {a in A : gcd(B+j₀ S+a,Q)=1}.
```
Here Q is squarefree with prime factors below X. In that phase the step is QS; the CRT cover uses primes outside QS. If the filtered set is empty, no prime is possible in that phase. Otherwise the size of that named surviving set, rather than the unfiltered width, can be used in the next bound.

## Asymptotic cap and actual-prime transfer

For fixed K, if M is unbounded, put Y=M^(1/K) and restrict to primes up to Y (or to primes below X if needed). For increasing distinct primes in [X,2X], M≤X/2+1, so Y<X for large X. If K primes up to Y did not divide S, their product would be at most M, a contradiction. Thus all but K−1 such primes divide S:
```
θ(Y) ≤ log S + (K−1) log Y.
```
The prime number theorem implies M≤(1+o(1))(log S)^K in the large-M regime. This reduces to the ordinary primorial argument at K=1.

In the Gilbreath model let P be the dyadic period at depth d and take checkpoints every P top half-gaps, from actual consecutive primes. If the cumulative deviation of each boundary from a fixed nominal stride S lies in A of fixed size and fixed diameter, then S=O_d(X^0.525)+diam(A) by the [Baker–Harman–Pintz gap bound](https://www.cs.umd.edu/~gasarch/BLOGPAPERS/BakerHarmanPintz.pdf#page=1) applied to the P actual gaps between successive boundaries. Hence the run length is at most
```
(1+o(1)) P ((21/40) log X)^K
```
for fixed d,K (with bounded short runs harmless). If the boundary errors are confined to two integer offsets, the cap is quadratic in log X, even if the choice between tracks is completely irregular. An arbitrary bound on each individual gap error gives no such guarantee that their accumulated sums have finite range; that is still the obstruction to a general noisy-band result.

## Three archival transfers
- [Pfaffian–Betti phase separation](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-120-pfaffian-betti-separation.md): keeping the finite *set* of possible readings is stronger than just bounding their magnitudes. The exponent here counts named offset tracks, not the size of their envelope.
- [One-ray cube closure](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_f1_one_ray_prime_cube_additive_criterion_20261210.md): keep a named mark on the source before testing a common transport. Here distinct offset classes must all be killed at the same CRT time, rather than merely being individually vulnerable.
- [Universal path congruence experiment](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/Dk_universal_congruence.py): use common congruence checks on registered positions, not only aggregate counts. The CRT certificate locates the exact failing phase without predicting which offset was selected.

This is an unconditional obstruction for actual checkpoint primes in the finite cumulative-offset class. It neither proves Gilbreath nor implies that arbitrary noisy gap runs have this structure.
