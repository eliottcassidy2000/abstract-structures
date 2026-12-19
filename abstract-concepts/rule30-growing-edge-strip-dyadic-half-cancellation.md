# Rule 30: the cut changes the edge clock

**Carrier.** Actual one-cell Rule 30 orbit, decomposed into Rule 150 transport and an adjacent-product source.

**Mark.** Keep both the source's inward distance from its edge and the time since the midpoint. With cut N and endpoint 2N, only sources at N+r with 2r less than the inward distance can reach the center on time. The transport coefficient is an edge coefficient of a trinomial power.

**Exact law.** For N=2^k, the late-half source terms in the first k edge addresses (distances zero through k−1) have the same combined parity in the next dyadic half. Finite edge clocks agree at aligned dyadic phases, while Frobenius makes the two edge kernel coefficients equal. The inherited center differs by just the old center, since the two inherited outer bits cancel. Consequently the XOR of the center at N and 4N reads only relative interior parities, with the same width cut imposed on each half.

**Failure of transfer.** A strip integrated from time zero can have an alternating clock in dyadic exponent. Cutting it at the halfway mark erases exactly the long transport that allows this; the two clocks are not interchangeable. Similarly, the staggered Pascal rule for Gilbreath parity does not reconstruct the integer wall. No Rule 30 prize or prime problem is settled.

**Next test.** Find a non-cancellation law for the growing interior, or use the candidate period as part of the row addresses and test whether a corresponding comparison preserves the same edge cancellation.

[Proof and 3,087 direct replay checks](https://github.com/eliottcassidy2000/math/blob/c24ba7aa82f7cbbb15c860f51196ca0d04925855/research/fermat-rule30-late-dyadic-half-edge-annihilator.md) · [Earlier fixed-width Cartier clock](https://github.com/eliottcassidy2000/abstract-structures/blob/a5344eda4c2f5f91d0df304e50499b3367e2593f/abstract-concepts/rule30-edge-source-dyadic-cartier-clock.md).

## Sharper unequal radii

At $N=2^k$ for $k\ge3$, the cutoff distances can be enlarged independently to $3k-6$ on the left and $\lfloor(3k+1)/2\rfloor$ on the right. Left resets force two quiet positions after each period doubling. Right integration admits two successive doublings but not three. The bounds carry over to the [even dyadic jump aligned to any candidate period](https://github.com/eliottcassidy2000/abstract-structures/blob/94bec166678545f6575a9ef9e4c35c3d8e6f1ac5/abstract-concepts/rule30-period-aligned-dyadic-edge-cancellation.md) with widths held fixed at the initial cut. [Proof and ray replay](https://github.com/eliottcassidy2000/math/blob/8663fec96fe61ec1396658d56ff77fa35964835b/research/fermat-rule30-asymmetric-dyadic-edge-strip-bounds.md).
