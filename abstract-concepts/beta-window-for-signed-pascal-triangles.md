# Beta windows for signed Pascal triangles

**Key:** beta-window / moving-start finite difference / signed spectral density.

**Carrier and marks.** A sequence represented by a signed Laplace density, with both starting column and Newton order retained. A signed binomial row becomes the positive beta kernel times the signed density under (x=e^{-t}). The ratio (r=mathrm{order}/mathrm{start}) selects (t=log(1+r)); keeping only order or reducing modulo two loses the bulk observer.

**Verified witness.** [MRB bulk sign chambers](https://github.com/eliottcassidy2000/math/blob/0275f024efc1a19c972bc99be411455a6fae5deb/research/weil-mrb-bulk-newton-sign-chambers-and-square-blocks.md) uses the cube edge excess and the Poisson observer's signed density. Flatness at zero of the Laplace transform plus one-sided moment bounds forces both signs arbitrarily far out. Any nonzero finite shift filter is a polynomial multiplier with eventual constant strict sign near (x=0), so cannot suppress that oscillation.

**Cross-links.** Burns's square-block and Euler observers share multiplier (1/(1+x)) in the bulk. His leading logarithmic-gain observer has just one sign change. The prior fixed-start Rice saddle is a different scaling regime, and a signed linear Pascal profile isn't a Gilbreath absolute-difference or prime-adjacency theorem.

**Next test.** Quantify the first sign reversal or certify any chamber with explicit rational endpoints, then compare what happens when signs are folded rather than retained.
