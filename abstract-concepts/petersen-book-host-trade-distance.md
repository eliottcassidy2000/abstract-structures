# Book inclusion saturation is not edit-distance saturation

[Ramanujan's determinant completion](https://github.com/eliottcassidy2000/math/blob/c0ba62490742b48a665217b8a39834ff1373f73e/research/ramanujan_petersen_determinant_covers_and_book_saturated_fibers_20261213.md) gives a cap-one, 45-edge host with every missing edge initially on three wedges. Compare the [one-spoke graft](erdos600-one-spoke-neighborhood-graft.md), which tracks named old spokes that must stay under the cap, and the [paid parallel bundle endpoint slots](paid-graft-parallel-bundle-endpoint-slots.md).

**Carrier:** the determinant host is literally KG(6,2). The six independent 5-sets supply the six names; each vertex has exactly two names. **Budget:** exact edge-difference relative to that host on fixed vertices. **Invariant:** every retained or inserted edge has one or two common neighbors in the final graph, not necessarily in intermediate states.

**Exact finite result:** deleting at most two edges never permits a gain, even with unrestricted insertions. A triangle deletion and four insertions give 46 edges, with page histogram (26,20). This separates inclusion saturation from the true repair radius. It says nothing by itself about whether general cap-one extremizers have bounded repair radii or whether the unrestricted Erdős #600 gap diverges.

[Proof, witness, orbit census and exact replay](https://github.com/eliottcassidy2000/math/blob/3e8398e959a99dc6e62e70016946f86fc4333178/research/fermat_erdos600_petersen_exact_trade_distance_20261213.md).

**Full marked symmetry profile:** a triangle is the only improving three-deletion shape. A fixed deleted triangle allows 324, 96, 16 choices with four, five, six insertions, falling into eight, two, one classes under its setwise stabilizer. The maximum at this deletion budget is 48 edges. [Profile and replay](https://github.com/eliottcassidy2000/math/blob/767ca811a96539b12167802049cc26ac800eb7dd/research/fermat_erdos600_petersen_exact_trade_distance_20261213.md).

**Closed generating function at a named deleted triangle.** A source chooses one destination; its one- and two-insertion slot weights give P=4z+2z². A shared destination allows one insertion from each source using the same destination letter. This yields the full insertion polynomial 1+6P+9P²+24z²+2P³+48z²P and explains 108 one-edit traps as 96 shared-destination states plus 12 reciprocal double-arrow states. [Analytic count and replay](https://github.com/eliottcassidy2000/math/commit/553883739b1909ab6660bdecc000286b4b253c11). Only the fixed deletion and host are asserted.
