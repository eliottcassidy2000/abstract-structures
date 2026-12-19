# One broken prime adjacency: exact whole-triangle aliases

**Unconditional finite extensions of the prime-2 prefix, not a counterexample to Gilbreath.** The splice deliberately omits primes at one edge. [Hadamard](https://github.com/eliottcassidy2000/math/blob/fa75350978688db9f9d18f8745daee131a12b806/research/hadamard-zeckendorf-gap-law-two-atoms-and-prime-adjacency.md) exactly matches signs and residues for one append. [The arbitrary-prefix Pascal wake](https://github.com/eliottcassidy2000/math/blob/1cae1cef93f9d052cba46173361c980f5e71a54b/research/gilbreath-arbitrary-verified-prefix-one-break-pascal-wake.md) proves affine sensitivity of each wall apex. The following retains those aliases simultaneously across the entire marked triangle and supplies a two-block actual-prime witness.

Fix any initial segment p_0=2,...,p_(m-1) of the actual prime sequence, any number L of new tail gaps, and any modulus M. By [Maynard's bounded-diameter cluster theorem](https://annals.math.princeton.edu/2015/181-1/p07), infinitely many ordered consecutive-prime blocks q_0,...,q_L lie in intervals of some fixed diameter. There are only finitely many tail gap shapes and start residues modulo M, so infinitely many blocks have exactly the same tail gaps and the same q_0 residue. Splice any sufficiently late one of them to the chosen prefix, breaking adjacency only between p_(m-1) and q_0.

For all these sufficiently late blocks, the full arrays have (i) the same residue at every cell mod M, (ii) exactly the same comparison signs including ties, and (iii) the same exact integer in every cell outside the single-spike Pascal support. At cells in that support, the difference is exactly the difference between the tail starts.

## Proof

On the positive first-gap row only the gap G=q_0-p_(m-1) changes; its index is j=m-1 in zero-based indexing. All other entries are fixed. Let D be the adjacent absolute difference map. Compare this input with the word having just the impulse G at j. At r folds, the difference of the two outputs in sup norm is at most 2^r B, where B bounds the fixed gaps, by the triangle inequality. The one-impulse input evolves in {0,G}; after division by G the evolution is XOR, so its cell at (r,i) is G times binomial(r,j-i) mod 2 (zero outside the dependency interval). Each actual cell is a finite composition of piecewise-affine functions of G, hence is eventually affine. Bounded distance from the impulse forces that affine slope to be exactly 0 or 1 with the stated Pascal support. All adjacent signed differences are also eventually affine, so their signs stabilize, including any constant ties. There are finitely many cells. Matching G mod M now matches every residue, and the slopes give the exact changes. At original depth d≥1 the fold index is r=d-1. The original prime-label row itself has slope 1 throughout the appended block, independently of the folded cells.

Consequently one can keep any fixed initial actual prime prefix, and unboundedly vary one approved-looking late gap while preserving every modular and comparison mark on the finite triangle. This strengthens the distinction with the [moving chamber with one genuine anchor](https://github.com/eliottcassidy2000/math/blob/4c1095f3eb40543676418f0f56b98db490d8146a/research/erdos-gilbreath-one-actual-interior-prime-every-ferrers-chamber.md): there the prime can move between marked and unmarked slots but the other marks are almost-prime. Here all marks are prime but the splice is not adjacent. Neither observation justifies replacing the true next-prime relation.

## Witness modulo 210

Both words begin with 2,3,5,7. Append respectively these two actual consecutive-prime blocks:
```
67699,67709,67723,67733,67741,67751,67757,67759,67763
100459,100469,100483,100493,100501,100511,100517,100519,100523
```
Their tail gap tapes are (10,14,10,8,10,6,2,4). The starts differ by 32760, a multiple of 210. Exact trial division verifies all prime labels and excludes every intervening integer in each tail. The 91 triangular cells agree mod 210, all 78 comparisons agree including ties, and 31 entries differ, each by 32760 (including nine in the label row). The wall reads:
```
1,1,1,67689,7,5,1,67663,7,5,1,67663
1,1,1,100449,7,5,1,100423,7,5,1,100423
```
Depths 4,8,12 are exactly the support seen from the prefix of length four. The only broken adjacency in either word is the edge out of 7, whose true successor is 11.

## Three archive transfers

- [Reversible golden digits](https://github.com/eliottcassidy2000/math/blob/75daccc120891cae50c0b7741dbe096b534e206d/05-knowledge/results/golden_digit_carry_20261003.md): the value and a representation need different marks. Here sign and residue transports are identical, but the integer affine parameter remains free.
- [Difference families](https://github.com/eliottcassidy2000/math/blob/676c0c1fe12ed0d03c47c287bad159dc78ef5da3/05-knowledge/results/difference_families_20261004.md): triangular splice laws require keeping signed endpoint charges. Here the binary Pascal support tells *where* an unbounded charge propagates but cannot specify its size or legal adjacency.
- [Cospectral tournament boundary](https://github.com/eliottcassidy2000/math/blob/28036b5a381a46d33ffa1e0b06d51a5b06d3dff2/01-canon/theorems/THM-499-the-spectral-reframe-boundary-H-is-finer-than-the-spectrum.md): identical cycle traces can retain different Hamilton behavior because overlap is separate. The prime-array analogue has an exact single missing edge, and agrees even on the marked comparison data.
