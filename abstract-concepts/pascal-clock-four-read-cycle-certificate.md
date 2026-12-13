# A Pascal clock read as a bipartite cycle

- **Carrier:** one arbitrary binary cyclic tape of length Pm with P a power of two and m odd. No stable projector has to be run first.
- **Mark:** test whether the eventual time period has 2-part greater than a named power-of-two j<P under the one-sided update I+S. Read four cells i,i+P,i+mj,i+P+mj. Odd parity certifies the higher factor; no three values can. With P=4,m=7,j=2 this reads 0,4,14,18 on the 28-gap witness.
- **Geometry:** CRT gives j copies of a P/j by m grid. Passing means its cell labels are sums of row and column bits. Available cells are edges of the bipartite incidence graph. With erasures, the exact known-tape certificate is a shortest odd-label-parity cycle; it may require six or more cells if no rectangle is available. Weighting reads gives the corresponding shortest path between opposite lifts in the parity double cover.
- **Reuse:** unlike [whole-clock cell reconstruction](one-cell-circulant-recurrence-and-rule90-readout.md), only certify the named dyadic thickness, not the tape or its odd period. Relate to [the open Pascal frontier](../concepts/guarded-computation/gilbreath-middle-out-periodic-zero-frontier.md) and [prime cap-ten named wheels](gilbreath-cap-ten-shared-sign-wheel-second-drop.md), but do not assume rings occur in prime data.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/be92446f2c3375f4b6a77b279afa71646fc5424e/research/gilbreath-pascal-clock-four-read-certificates.md).
