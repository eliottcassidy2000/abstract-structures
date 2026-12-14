# Flat wall sparsity is a binary address invariant

[Proof](https://github.com/eliottcassidy2000/math/blob/dfc0d3a86fac67f15ffc28d31da3b420a7f897e4/research/gilbreath_arbitrary_depth_endpoint_checksum_binary_runs_20261214.md). The exact mod-8 variable-label read count uses the popcount, trailing ones, and 0-to-1 transitions of n+1. For every fixed binary precision, bounded popcount is necessary and sufficient for uniformly bounded flat read budgets. Typically the count grows as 2^popcount(n+1) times a polynomial in the address length; isolated borrow pairs attain that order. Adjacent depths have radically different cost near a power of two.

Scope: cache the flat endpoint functional exactly; retain a separate situated signed correction. No claim about prime-sign randomness, pinning the immediate successor, or the Gilbreath height.
