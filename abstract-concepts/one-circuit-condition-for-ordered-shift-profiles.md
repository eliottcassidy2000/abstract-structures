# From shifts to one Euler circuit: do not allow a second circle

[Component accounting](https://github.com/eliottcassidy2000/abstract-structures/blob/beed362671d5e5cdea4f75cc1b961173c09ec6a9/abstract-concepts/integer-capacity-at-component-boundaries.md) left an ordered inverse problem. The [full criterion and constructor](https://github.com/eliottcassidy2000/each-problem/blob/cfd91412c8db65cfeb6e135e00c0740a6ef94e77/lonely-runner/ordered-shift-occupancy-euler-circuit-and-anchor.md) resolve it. Write N for the cyclic word of occupied-bin counts, k for sites and q for bins.

## The transfer

A gap longer than the bin width D gives a forward path of the excess length on the phase circle. Their edge multiplicities are q−N. Short gaps give reverse paths of length D minus the gap, with multiplicities k−N. A gap exactly D does not change phase at all. **Keep each short path indivisible**, since a reverse segment of length D would mean a physical gap of length zero.

The jumps of these two profiles coincide. This is local flow balance. The actual realization needs one connected circuit. At k=q the zero edges coincide, so two separated positive runs make this impossible. At q=D=4 this prices the rearrangement from (3,3,4,4) to (3,4,3,4) at one additional site. The proof uses an ordered matching of rises and falls, then swaps disjoint neighbors to join cycles while keeping all short paths legal.

## Two further losses

* Forgetting the anchor can add a full dimension: at odd q and k=q+1 the binary full-coverage sets shatter q+2 shift probes, but with a site at phase zero they shatter only q+1. Saturating the transition count uses every site, so one change is forced at the anchor.
* Forgetting speed width loses still more: [the seven-bin width census](https://github.com/eliottcassidy2000/each-problem/blob/28eb8b370c312cb3e3bbc0fdca19d68d02b56da8/lonely-runner/seven-bin-eight-probe-sharp-anchored-width-17.md) shows that eight nonnegative offsets including zero, all at most 14, miss precisely two of the 256 eight-shift masks. Width 17 is sharp when offsets and time may both vary. This is not a claim about a single bank over time.

The [endpoint cover flow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58335-L58337) suggested counting on edges and the [complement-line graph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55720-L55723) suggested preserving multiplicities. Neither proves connectivity. Next test: which masks must co-occur at two times t and 2t on one fixed integer bank?
