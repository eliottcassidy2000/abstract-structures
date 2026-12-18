# A bounded-lag noise barrier can be decided at the endpoint

**Carrier.** Ordered scalar blocks with noisy reports of pair products, represented after logarithms by pair sums. Each report connects blocks at lag at most L. The shortest odd closed walk in a surviving graph controls the recovery of an individual block, not just the connectivity of the report bank.

**Mark.** If the walk has length at most 2h+1, its distance in the block order from the marked block is at most hL. A local failure inside that band therefore excludes the proposed noise bound for every longer extension, even when the undetermined edge stubs at its far side are allowed extra capacity.

**Move.** Enumerate legal degree assignments near the left endpoint, test the short odd walk after two report deletions, and mirror the necessary condition at the right endpoint. At minimum count an even bank is cubic; an odd bank has one degree-four vertex. For lag three and length seven the endpoint test forces that exceptional vertex at distance 1–8 from both ends, so no long odd bank can pass. In the cubic case even a single endpoint fails.

**Scope.** This is a finite-boundary certificate for a global lower bound, paired with direct cell tiling for the upper bound. It prices a noisy algebraic observer for positive block counts; it does not supply the missing arithmetic concentration. [Sharp 9/2 law and replay](https://github.com/eliottcassidy2000/math/blob/29f492cf3586604ea3a9dbb93be26e062d239518/research/hardy-littlewood-lag-three-sharp-noise-all-block-lengths.md).
