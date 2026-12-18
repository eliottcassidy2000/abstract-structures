# Gilbreath lane faults: a signed interval or a comparison cut

In the [two-fault reserve](https://github.com/eliottcassidy2000/math/blob/6e0a31b91aba80d29b77758ef0e87dc55b2321d5/research/gilbreath-two-wrong-adjacent-reports-sharp-342-cut.md), integrating two wrong adjacent XOR reports in a lane flips the interval between them. The exact loss comes from the extrema of oriented interval sums. Two faults in different lanes can be worse; the independent correction combines the top two single-lane losses. Width 342 is sharp on the tested actual primes through 30 million, for the finite parity budget only.

For a fixed arbitrary-tape threshold decoder, the obstruction is different: any two underlying words differ on a cut of the comparison graph. A cut of size at most four can cross the threshold and still produce the same report with at most two lies on either word, so each nontrivial lane must be 5-edge-connected. This is the invariant-query version of the [physical hard-pair argument](./physical-query-caps-and-joint-adversarial-faults.md), with an edge cut replacing isolated physical toggles.

Keep apart the three layers: a one-pass guarantee on a *given* noisy tape; correction of an unknown tape from duplicated/extra comparisons; and the unproved integer first-entry statement for actual primes. Capacity in one layer does not reconstruct the others.
