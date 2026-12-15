# Separate end costs, retain the named seam

**Carrier:** periodic finite-state transfer, with a nonnegative charge on each move. **Mark:** named entrance and exit states, the phase at each, and a convention for which segment pays a seam arrival. **Read:** minimum path charge, computed by multiplying transfer matrices with minimum and addition.

If a transfer matrix is of the form W(x,y)=F(x)+G(y), its two normalized end profiles suffice for every prescribed endpoint pair. Certify the factorization by an entrywise equality, not by equal row or column minima alone. When two factored transfers are joined, the composed cost is

`F₁(x) + min_z (G₁(z)+F₂(z)) + G₂(y)`.

The named seam correction cannot generally be replaced by two separate minima. It vanishes after normalization exactly when the two sets of minimizing seam states intersect. A seam with a prescribed bijection uses that bijection inside the minimum, not merely the two profile histograms.

**Pinned examples.** [Weighted Gilbreath wheel collars](https://github.com/eliottcassidy2000/each-problem/blob/986eaeafc2fa54fc5cdd091bce55b920234df6b8/gilbreath/wheel-weighted-endpoint-collars-sharp-all-lengths.md) have exact additive end profiles above sharp length cutoffs on wheels 5, 7, 11, 13, but alternating end matrices on wheel 3. A period's exact matrix equality propagates, whereas just a Boolean support equality need not preserve charges. The [joined-ramp seam census](https://github.com/eliottcassidy2000/math/blob/42a6f3fbc5b094c1cb1103ca8166f4f2b0823dad/research/gilbreath-joined-ramp-seam-tax-wheel-1155.md) gives a different example: matching full seam addresses raises a bound based only on seam label counts from 12 to 16. See [coherence versus cost](../concepts/coherence-vs-cost/README.md) for the broader issue of independently cheapest cuts failing to align.

These are finite transfer statements. They do not identify material prime inputs, arbitrate actual-prime occurrences, or establish arithmetic descent.
