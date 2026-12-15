# Named sheet-word packing and capacity cuts

Start with the [marked Zeckendorf norm-fiber](zeckendorf-norm-ferrers-and-signed-splitting-cube.md). Keeping a named sheet word instead of its total weight records which requests compete for the same label.

In an all-mixed Ferrers read, each nonzero relative word reserves one of two complementary pairs of four types. Sum the three first-pair allocations into one scalar. Each constituent allocation occupies an interval, so eight capacity cuts characterize feasibility. The two relative XOR checks make every nontrivial endpoint have the required parity; the only rounding step needed can be from zero to one. Thus the named-word positive semigroup has no holes in its own lattice, even though the simple coordinate box contains blocked points.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/0b8874a72b8ebfcccb9907263542bc3ddacea88b/research/determinant-cover-fixed-word-packing-saturation.md). Forgetting the named word histogram or adding self-node visits changes the problem and needs a separate proof. The note concerns transported tests, not effective geometric cycles at the fixed parameters.
