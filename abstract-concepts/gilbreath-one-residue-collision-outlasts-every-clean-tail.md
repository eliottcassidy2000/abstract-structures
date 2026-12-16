# One protected residue collision outlasts every clean tail

The [cap-83 wheel and active-prime partition](https://github.com/eliottcassidy2000/math/blob/fb19bc929a48669b641ede4a73b6d555da2060a8/research/gilbreath-shift-thirty-weighted-cap83-and-exact-tail-thinning.md) give a count-only kernel after the last collision. The [real-rooted tail proof](https://github.com/eliottcassidy2000/math/blob/592417764730d9f68a13ad95f8375a0f3c44922b/research/gilbreath-collision-free-tail-exact-poisson-binomial-law.md) starts from a fixed count. On a two-address projection of that very cap-83 row, an earlier joint deletion produces a non-real-rooted count that **no finite extension through later odd primes repairs**. Its complete-clearance probability is higher than the matched-mean binomial's, reversing the clean-tail comparison.

## A two-site test

For a protected finite CRT experiment let x and y be the marginal survival probabilities of two sites and z their joint survival. For a given prime with a eligible start residues, let i,j be the indicators that each site can be deleted, and k the number of distinct eligible deleting residues used by the pair. Multiply x,y,z by (1-i/a),(1-j/a),(1-k/a) respectively. The count PGF is
```
F(s) = 1-x-y+z + (x+y-2z)s + zs².
disc(F) = (x+y)² - 4z.
F(0) - (1-(x+y)/2)² = z - (x+y)²/4.
```
Hence a strictly negative discriminant and clearance above the matched binomial are the same test. A one-sided eligible prime multiplies z/(xy) by 1. A collision of two eligible sites multiplies it by a/(a-1). A distinct, doubly eligible prime multiplies it by 1-1/(a-1)². This test prices the difference between a shared deletion and the two separate deletions; the mean alone cannot see it.

## An exact witness from the published row

Use half-offset pair {2,105}, protected half-offsets (0,30,62,99,137,167,215,245,275,305,335), and the leading cap-83 start residue 69,797,929,287,393,764,063,439,298,823,113. Both sites are live at cap 83 by trial division. Primes 89,97,101,103 have eligible counts 78,86,90,93. At 89 both deleting residues are distinct. At 97 and 101, only site 105 is eligible: site 2 is congruent to the protected marks 99 and 305, respectively. At 103 both sites share one eligible residue.

Every prime above 103 is clean for this pair: the difference of the sites is 103, and direct trial division of their differences with protected marks shows no other collision above 103. Thus for any full cutoff at least 103, y/x=t=(85/86)(89/90). Put c=92/93. The normalized joint survival is z/(xy)=R/c, with
```
R = (1-1/77²) ∏_(103<p≤cutoff)(1-1/(a_p-1)²).
```
For p>103, a_p-1 ≥ p-12. Bounding even by *all* odd integers p≥105, the sum of losses is at most 1/93²+1/186 (first term plus the integral of (93+2s)^(-2) for s≥0). Products of factors in [0,1] are at least one minus the sum of losses. Therefore
```
R ≥ 1 - 1/77² - 1/93² - 1/186
  > (92/93)(1+t)²/(4t).
```
The last step is a strict rational comparison (lower bound >994/1000; right side <990/1000). Consequently z>(x+y)²/4 at every finite cutoff ≥103. At 401 the clearance probabilities are about 0.0682396 actual versus 0.0631557 matched binomial. The strict sign persists, not a uniform positive gap in absolute probability. The statement concerns just the two-site marginal, not the whole 39-site count or actual prime occurrence.

## Address compression that is still safe

Keep the tuple of each site's deletion blocks in the remaining *active* primes, with a separate null block for a forbidden residue. Equal tuples can be stored once with their multiplicity: every active residue choice deletes an entire tuple or none of it. Equivalently use the common refinement of the prime partitions, retaining the connection from each refinement cell back to each prime block. The unordered list of per-prime block sizes is not a replacement for that connection. At the truly clean tail swap to total surviving count, but use the actual mixed starting polynomial if the active primes have not been conditioned on. Preserving real-rootedness is not the same as creating it.

## Three archive transfers

- [Finite unit-circle two-sums into the Petersen layer](https://github.com/eliottcassidy2000/math/blob/b75f4939293794c04521a88a0dd4b620621f034a/01-canon/theorems/THM-4701-kuratowski-graphs-the-petersen-graph-and-the-finite-unit-circle-graphs.md): the residue graph criterion retains the two constituent pentagon marks. Likewise it is the *pair incidence*, not the two singleton counts, that distinguishes the 103 collision.
- [Depth-two p-adic Morse slots](https://github.com/eliottcassidy2000/math/blob/c7d59f7ec845e6d45b3f48f3bfe1fd2cbe08cb45/05-knowledge/results/morse_local_sums_depth_two_and_density_floor_20261210.md): separate regular and critical input classes before compressing to output depth. The active/clean wheel split is analogous; the two-site witness gives a falsifier for unconditional pooling.
- [The higher-exponent Belyi–Keller tower](https://github.com/eliottcassidy2000/math/blob/6f947c9b4213d90f9038213bafe402e4554313ea/01-canon/theorems/THM-3576-higher-exponent-belyi-keller-collision-tower.md): generic degree does not certify the exceptional fibre. Here a generic collision-free tail preserves the earlier exceptional signature, even when all later observations satisfy the clean hypothesis. This is a comparison of failure mechanisms, not a transfer of monodromy.

This is finite-wheel arithmetic for arbitrary finite cutoffs. It does not prove an eleven-prime consecutive packet or Gilbreath's conjecture.
