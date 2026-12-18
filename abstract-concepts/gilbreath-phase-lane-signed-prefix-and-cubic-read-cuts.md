# Erased phase lanes: signed-prefix extrema and error-correcting cuts

Carrier: terminal Rule-90/Gilbreath strip modulo independent complements of L dyadic lanes. Operation: invariant pair XOR, or integrate adjacent XORs into a signed prefix walk. Invariant: minority sum B=(q−Σ|S_j|)/2. With at most one wrong adjacent XOR, the exact worst reserve is B−max_j[(max_k|2P_{j,k}−S_j|−|S_j|)/2]. A suffix flip can cost more than one despite one erroneous local read.

For any nonconstant threshold of B, fixed named within-lane pair queries tolerate one lie iff each lane has edge connectivity ≥3. Even n≥4 uses a cycle plus antipodal matching, odd n≥5 contracts one edge of the next even construction. Exact budget ceil(3n/2); degree/physical-touch boundary 3 (even), 4 (odd). With n=2,3 distinct queries cannot suffice; repeats cost 3 and 5. The first simple host is K4. One erased read needs connectivity 2; one cycle suffices for n≥3. This explicitly connects triangular versus tetrahedral sensors, the fixed-bank comparison model, Heraclitus's physical-edge read discussion, and the restricted six-perfect-matching clock of Berge–Fulkerson (not a proof of the latter).

Actual primes ≤30 million: with L16, full adaptive address cut reduces 336 to sharp 322. The sole limiting prime is 26,312,717; B321=103, B322=104. At 322, exact one-lie recovery costs 484 reads, adjacent tree costs306, one-erasure cycles322. At 41, nine triples and seven pairs cost66 repeated queries for one lie, no distinct-query solution. No conclusion on integer heights or indefinite prime reserve.

[Proof, replay and historical sources](https://github.com/eliottcassidy2000/math/blob/85817b3d14cfa4f296e442d996ada07d5208c20c/research/fermat-gilbreath-exact-322-cut-one-lie-signed-run-and-cubic-comparison-graph.md).
