# The Petersen face XOR reports are exactly the K5 cycle code

Use the [six pentagon reports and projective-plane reconstruction](https://github.com/eliottcassidy2000/math/blob/347ac1e9ffbcff780c408925eda04d87334f29f6/research/petersen-pentagon-xor-platonic-dual.md) as input. Write the six selected pentagon indicators as the rows of B. The ten report slots are simultaneously edges of K5, vertices of Petersen, and triangular faces of the projective plane. A six-bit label vector x produces reports y=Bᵀx. The noise model here corrupts whole face reports; it is not a claim about simplicial homology of the projective plane.

## Exact structural decoder

Every selected row is a pentagon in K5 and so has even degree at each of its vertices. Thus y lies in the binary cycle space of K5. That space has dimension 10−5+1=6, and B has rank six mod 2 (BBᵀ=I mod 2). Hence this is an equality, not merely a code contained in a cycle space. In particular ∂y=0, where ∂ is the usual endpoint parity of the **K5 edges**. Once a report vector is corrected, B y gives the original six labels directly.

One wrong report produces exactly two odd endpoint syndromes, and the unique edge between them identifies the flipped report. Two errors on adjacent edges produce the same syndrome as the third edge of a triangle and are miscorrected by this one-error decoder; two disjoint errors produce four odd endpoints and are detected. There are respectively 30 and 15 unordered pairs of these types.

An erased set of slots E is repairable for all inputs iff E is a forest: otherwise a nonzero cycle supported in E makes two messages identical on the known slots; for a forest, parity at leaves reconstructs all erased reports. For six remaining reads this amounts to E being a spanning tree, so exactly 5³=125 of the binom(10,6)=210 six-report banks suffice. This is an exact erased-slot rule, stronger than a minimum-distance statement that only guarantees two arbitrary erasures. Puncturing at a forest E gives the cycle code of the quotient multigraph K5/E, retaining parallel edges and loops. Indeed parity on each contracted tree is necessary and sufficient to fill that tree uniquely. Thus the smallest possible number of non-erased changed reports after erasure is the girth of that multigraph (including loops as length one and parallel pairs as length two).

The role of 2 is literal twice over: it both makes the report map invertible via its Gram and allows endpoint syndromes to be XORs. At 3 the intrinsic common offset remains, so any ternary error-correction comparison has to be made **modulo** that offset, not on six independent input labels.

## Optional exact small-bank comparison

Using the incidence triples 356,245,126,134,146,234,125,135,236,456 from the input, the generalized Hamming weights of the direct output code are:
```
F₂:               3,5,6,8,9,10
F₃ (rank five):   5,7,8,9,10
other primes:     4,6,7,8,9,10
```
For a replay, enumerate the 1024 subsets S of the ten columns and row-reduce B restricted to S. If the full rank is k, the j-th weight is 10 minus the largest size of S with rank≤k−j; this follows by taking a j-dimensional subspace of inputs vanishing on S. It is enough to check primes up to 29, since all integer minors are bounded by 3³=27 by Hadamard (subcolumns have norm at most √3), making every prime above 27 agree with rational rank. These are finite enumerations, separate from the cycle-space proof above. For example the direct mod-5 code can correct one bad report plus one erasure, while the Gram contraction cannot even distinguish all six labels without the extra sum read.

The construction links the selected Petersen odd cycles to an actual finite error code. It does not identify the face code with Rule 90 evolution, but the decoder uses the same marked operation as a local XOR read: take an endpoint boundary before throwing away the site labels.
