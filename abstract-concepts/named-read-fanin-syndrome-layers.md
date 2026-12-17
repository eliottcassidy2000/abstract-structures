# Named reads versus bounded fan-in

**Carrier:** a binary marked read bank with fixed named data and added XOR queries. **Move:** regard each data flag as the subset of added queries it meets. **Invariant:** single-fault robustness requires these subsets to be distinct and to have size at least two. **Exact budget:** take the shortest available subsets first, and balance the last partial weight layer by exchanges. Feasibility is exactly that their total size fits the total query fan-in.

The six edges and four stars of a tetrahedron realize first-error protection of six data flags by ten reads, each with fan-in three. One error plus one erasure needs eleven encoded reads, but twelve when all direct reads are mandatory. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/ab77b2c8aace02b8bf5632a4c65ad8c3627ed436/research/ramanujan-gilbreath-three-local-systematic-toll-budgets.md).

**Loss:** this does not evaluate a nonlinear budget from raw traces. See [binary seam erasure versus weighted seam erasure](absolute-difference-seam-direction-versus-binary-erasure.md).