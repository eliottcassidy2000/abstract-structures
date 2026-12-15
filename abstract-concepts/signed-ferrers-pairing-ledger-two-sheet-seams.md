# The signed Ferrers pairing ledger has exactly two binary seams

[Construction and coordinate pairings](https://github.com/eliottcassidy2000/math/blob/1baf657fbf34209a066b1600f9437bd6a3e57096/research/eight-plane-signed-ferrers-splitting-line-pairing-image.md). Retain the counts c_0,c_1,c_2,c_3 of the four named cross-node types, the three plus-sheet intersection counts p_i, and the degree d (intersection with the pulled-back line). Take the integer span of the resulting *reports* of all split test lines and both lifts.

The exact image is
```
sum c_i = 12d,
p_1+c_1 = p_2+c_2 = p_3+c_3 (mod 2).
```
It has index four in the integral hyperplane defined by the first relation. This is a reported pairing ledger, not a claim to prescribe each exceptional curve individually, or to solve the Hodge-residue target.

Proof: on the canonical lift, p_i=1 if c_i is even and 0 otherwise. A deck switch reverses all three bits, so the displayed seams are necessary. Start with the no-move report (d=1,p=(1,1,1),c=(12,0,0,0)). A single move of type i changes p by −e_i and transfers one count from c_0 to c_i. These differences allow arbitrary differences in the three named counts. Two moves of the same type transfer twice that count but do not change p. Subtract twice the single-move difference to get the pure vector 2e_i in p. The complementary no-move lift adds the pure vector (−1,−1,−1). Together these span exactly the allowed pure p vectors, proving sufficiency. The equality of summed counts is a grading, the two parity constraints are marked seam data; the unsigned norm does not see either seam.

For the guarded Zeckendorf encoding of an individual type use a0b0. The two marginal counts of a and b need a joint read ab to distinguish [10,01] from [11,00]. With absolute sheet choice fixed these have opposite signs at every endpoint. After quotienting global sheet reversal the difference is intentionally invisible: the two relative seams are the exact quotient. See the linked proof for advances from reflected Ferrers closure, frieze square classes and marked shear returns.
