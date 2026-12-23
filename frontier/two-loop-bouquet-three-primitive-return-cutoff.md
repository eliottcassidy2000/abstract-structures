# Exact three-orbit cutoff for two coprime loops

Let directed loops of coprime lengths 2 <= a < b share exactly one hub. Count primitive orbits up to cyclic rotation, not reversal. The last elapsed length with fewer than three orbits is ab+a+b, except for (2,3), (2,5), and (3,4), where it is ab+a+b+1.

The complete list of lengths with exactly two orbits is:

- ab+a+b, with one orbit at each of two different content pairs;
- 2a+jb for j in {3,4} with j<=a;
- ia+2b for i in {3,4} with i<=b.

## Proof

For positive content (i,j), a necklace with one run of each letter is primitive. At min(i,j)=1 it is unique. At i=2, the two B gaps are an unordered pair of nonnegative integers summing to j. Equal gaps give a square, so precisely ceil(j/2) are primitive. The analogous rule holds for j=2. If i,j>=3, three primitive necklaces are the one-run necklace and the two ways to align the long and short A runs with the long and short B runs. The unequal run lengths preclude a square, and the alignments are inequivalent under rotation.

At a fixed elapsed length all content pairs are related by shifts of (b,-a). If there are at least three positive pairs, each supplies one primitive orbit. If there are exactly two and the total is two, both pairs must supply just one. In the pair with larger j, that coordinate exceeds a; in the pair with larger i, that coordinate exceeds b. The single-orbit classification therefore forces the pairs (1,a+1) and (b+1,1), giving ab+a+b. If there is exactly one positive pair then it lies in 1<=i<=b, 1<=j<=a. The fixed-content tests give the two remaining families. The individual pure loop lengths have one orbit each and cannot coincide with a mixed length.

The previous two-orbit cutoff is below ab+a+b. Among the unique-content two-orbit lengths, 2a+jb is at most ab+2a < ab+a+b. The other family is at most min(b,4)a+2b. Checking b=3,4,5 gives the three exceptions, each exceeding ab+a+b by one. For b>=6 the difference ab+a+b-(4a+2b) is (b-3)a-b >= b-6 >=0.

## Checks and independent parallels

The primitive fixed-content recurrence subtracts imprimitive words with smaller multiplicities from the binomial total, then divides by i+j. All 48,494 elapsed lengths through ab+a+3b for 186 coprime pairs with b<=26 matched the classification.

- [Frobenius near-saturation](https://github.com/eliottcassidy2000/math/blob/345ed48dff4bb19af7fbb283ad417c75bc896694/research/projective_frobenius_near_saturation_exact_semigroup_support_20261214.md) tests existence through coin lengths; the two-orbit families show exactly where existence alone loses the count.
- [March Witt necklaces](https://github.com/eliottcassidy2000/math/blob/345ed48dff4bb19af7fbb283ad417c75bc896694/04-computation/witt_necklace_s90at.py) eliminate shorter cyclic words by divisor inversion. Here one must hold the two multiplicities fixed before weighting by elapsed length.
- [Gilbreath's aligned Ferrers bands](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/gilbreath-pascal-aligned-band-ferrers-erasure-weights.md) give a different exact support hierarchy where a cutoff changes how many witnesses survive. Here the fundamental content rectangle gives the corresponding test for one available representation, after which a separate necklace count is required.
