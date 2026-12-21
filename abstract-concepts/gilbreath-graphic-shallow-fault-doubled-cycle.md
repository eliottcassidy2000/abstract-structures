# Three shallow Gilbreath rows as an anchored cut graph

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/a78e9b24bffc66558f929d90a13d7886ea02d287/research/weil-gilbreath-optimal-shallow-mixed-fault-doubled-cycle.md). Read base phases as edges to a fixed-zero anchor, the next row as adjacent XOR edges, and the second next row as skip-one XOR edges. A difference between two candidates is an even support of phase flips, so its transcript distance is exactly the cut size. One bad report plus one erasure means every nonempty even phase cut has size at least four.

The minimum in the unrestricted pair model is at least ceil(4(h+1)/3) at even width h. Equality at h=3k−1 forces the suppression of all degree-two vertices to give a 4-regular 4-edge-connected core. A doubled cycle subdivided once realizes it with just three physical rows. At eight phases the core is uniquely the doubled triangle, and the 12-report theorem applies to the full finite actual-prime fibre. At larger widths this is an even-phase model result unless the actual fibre is separately realized.

This is distinct from the [missing-seed shore read](gilbreath-prime-two-shore-fibre-and-phase-distance.md): the older bank reads fixed phase coordinates, the cut graph adds genuinely new independent reported cells. Neither reconstructs integer heights.
