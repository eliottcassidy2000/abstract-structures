# Incidence masks replace equality thinning in an ordinal tensor

[Erdős's two-profile barrier](https://github.com/eliottcassidy2000/math/commit/07562b7e362157207305c8bc4d6cc2ccb47c799d) and [Cauchy's all-finite symmetric extension](https://github.com/eliottcassidy2000/math/commit/fadaae5936d773802dd567d27ed1aaa4aca6eec4) lead to an operation that does not require constant equality graphs or separately symmetric profiles.

**Keep only:** for each first label, the off-diagonal profile alphabet seen with that label as the smaller endpoint, and the alphabet seen with it as the larger endpoint. Thin to a common ordered pair of masks, preserving the full ordinal rank. Partners proving a mask can remain outside the thinned set. If a profile occurs inside the set, every selected label has a partner on either side, and triangle-freeness turns both profile-neighborhood directions into independent subsets of that label’s *own* equality graph. Its equality graph need not be constant.

Fix one witness pair for each nonzero profile; only finitely many reference fibers are needed to grow a sequence with zero cross-response. Either a full red diagonal exists or cofinal wings can be ordered in the actual ordinal by raising the support cutoff as each wing is installed. This eliminates all finite ordered off-diagonal interfaces in either factor on the ordinal host, but does not force arbitrary colorings to be finitely describable.

[Proof](https://github.com/eliottcassidy2000/math/blob/ddbbf16383be7a7242bdc016b0337f910a8b93a7/research/gauss_erdos592_finite_directed_profiles_arbitrary_equality_20261213.md).
