# One unsigned modular fiber can hide every first-zero depth from 2 to 2G

The pairwise [Newton relocation](https://github.com/eliottcassidy2000/math/blob/d5b0aa5840dc8f43a41deab1427df3acf5bb8fff/research/gilbreath-deep-prime-relocation-and-all-depth-admissibility.md) and [two-spike lag](https://github.com/eliottcassidy2000/math/blob/53a80dea1c4ee98517c331cb1d14056a303a578d/research/fermat-gilbreath-unbounded-first-zero-lag-two-spike-cones.md) leave a higher multiplicity question. Can *one and the same observed board* be consistent with a whole interval of first-hit depths? Yes.

For every G≥2 and every requested modulus m≥2 there are 2G−1 tapes of width 4G, each with the same positive input multiset, span and first half-gap, and the same full unsigned board modulo a multiple Q of m. Their first left-zero depths are exactly 2,3,…,2G. The common board has nonzero residue even at the first left difference modulo Q. A joint consecutive-prime realization follows conditionally from [Dickson's prime-tuple conjecture](https://arxiv.org/abs/1311.7003).

## One codebook and one swap per choice

Let W be the product of primes through 4G+1, and Q=mW. Let c_t=Q·binom(t,⌊t/2⌋) for 0≤t≤2G. Put
```
P(n)=D n + Σ_{t=0}^{2G} c_t binom(n,t),
```
for sufficiently large D≡W mod Q. Start with the 2G+1 core entries P(0),…,P(2G). For each target t from 2 through 2G store one guard in the tail, P(i)+sQ, where i=⌈t/2⌉ and s=−(−1)^(t−i). Select t by swapping its guard with core position i. All other addresses remain as in the common base. Each guard is outside every tested cone, and a swap preserves the multiset, span and first gap.

In the core, each ordinary forward difference of order r has unperturbed value at least c_r, since Δ binom(n,t)=binom(n,t−1). A single edit obeys |Δ^r edit|≤Q·binom(r,⌊r/2⌋)=c_r. Thus all core differences through depth 2G are nonnegative and the unsigned process exactly equals the ordinary differences there. For a left difference with r≥2 the baseline is exactly c_r; an edit cancels it precisely when i is central in row r and s=−(−1)^(r−i). At index i the only central rows are 2i−1,2i,2i+1. The odd rows need one sign and the even row the other. This gives first hit t by construction, and the ramp makes the depth-one left entry positive. In the even-hit subfamily a left equality check at a core depth sees only its own state, so distinguishing those G tapes by core left-zero queries needs G−1 queries even adaptively, and G−1 suffice. This does not claim a bound for arbitrary integer-value queries.

## All-cell modular agreement and the prime wheel

Each input address has the form D·a+Q·b with a fixed across the family, even at the swapped positions, because each guard uses the same ramp coefficient as its core mate. Induct up all unsigned rows. A nonzero difference of ramp coefficients determines the sign for large D, and gives the common new coefficient |a₂−a₁|. If those coefficients are equal, the whole difference has coefficient zero and is a multiple of Q, regardless of sign. As width is finite, one sufficiently large D governs all gates on all tapes; e.g. D greater than 2^(4G) times the largest absolute constant term suffices. Consequently a single unsigned ramp-coefficient board controls all residues. The first left difference has coefficient one and residue W mod Q, so this is not the all-zero board modulo Q.

Every gap is a multiple of W. All doubled-gap offsets occupy just one class at primes through 4G+1, and a larger prime cannot be covered by the 4G+1 endpoints of an individual tape. To realize the finite family jointly, put the blocks far apart with separations divisible by the product of the primes at most the total number of named endpoints. At each such prime the separate sets individually miss a class; one can equivalently choose each block shift by CRT so a specified missed class aligns in all blocks (then choose far-separated representatives). At larger primes the union is automatically admissible. Force every unlisted offset in the combined span composite with its own fresh prime larger than the whole span by CRT; the admissible named linear forms remain unobstructed. Dickson gives infinitely many joint realizations. This is not an unconditional prime claim or a result about the prime-2 wall.

Integer replay: subtract adjacent entries without signed saturation, then take absolute values. Checked all 1,200 selected tapes for 1≤G≤20 with normalized wheel W=1 and m in {2,5,36}; homogeneity restores W. Both first-hit depths and every modular cell matched the formula.

## Three archive connections

- [Mahler safe-terminal fiber](https://github.com/eliottcassidy2000/math/blob/59ba09fcaeb900e2937bd36ccdd79c2bbf0ebc19/01-canon/theorems/THM-4072-mahler-safe-terminal-fibre-product-and-finite-state-obstruction.md): a terminal label can hide the actual next decision. Here the ambiguity is quantitative: the single label admits an interval of first-hit depths.
- [Tournament sheet-return replay](https://github.com/eliottcassidy2000/math/blob/59ba09fcaeb900e2937bd36ccdd79c2bbf0ebc19/05-knowledge/results/sheet_return_compiler_20261103/audit.py): literal addresses and path legality are tracked independently from their native read. Here the tail guards keep addresses explicit even though the changed marked value is invisible mod Q.
- [Even Pascal seam](https://github.com/eliottcassidy2000/math/blob/59ba09fcaeb900e2937bd36ccdd79c2bbf0ebc19/research/gilbreath_cap_three_even_pascal_seam_20261213.md): a causal cone inherits a whole signed comparison region once the supporting row is controlled. Here the central binomial bound certifies that region until every selected crossing.
