# Marked blocks give a certified edit floor for all shallower adjacent handoffs

Use the [adjacent weighted decoder](https://github.com/eliottcassidy2000/math/commit/e9ca57768224425146e18ce703a136ab1c88ba2f). For adjacent orders to both have equal edge-driver parity from depth r, the repaired raw word must satisfy D^(r+1)b=0. For any dyadic P≥r+1, this implies the repaired word is P-periodic on its full finite length. This weaker test prices **all** r<P at once and can be certified using only chosen short marked blocks of the actual tape.

In particular if the raw tape contains a consecutive block of L₀ zeros and another of L₁ ones, then every raw repair for any r<P costs at least
```
P min(floor(L₀/P), floor(L₁/P))
```
unit edits, assuming both named blocks lie inside the tape. For each residue chain modulo P there are at least floor(L₀/P) zero marks and floor(L₁/P) one marks, and a periodic edit must pay one of these two prices. More generally pair any two disjoint masked sets of input locations with opposite bits but matching residues modulo P; the maximum number of disjoint such pairs is exactly the minority-count lower bound on those sites. For weights, replace each marked count by its total price and pay the minimum of the two weighted sums within each chain. Unmarked locations only increase the cost.

The same argument lets one certify exactness at r=P−1 if the remaining input sites do not change which choice is cheaper in any residue class (or full costs are known). Conversely, exceeding this lower bound below r=P−1 does not implicate the marked pairs: it can come from additional Pascal constraints inside the same periodic word. This separates a cheap, checkable obstruction certificate from the solver that constructs an optimal repair.

A one-run version does not establish the two-run claim on primes: long runs of identical prime classes mod four give *zero* half-gap parity runs, not one runs. A block of ones would require alternating mod-four classes, and is not supplied by the monocolor-prime theorem. The formula can use arbitrary observed one marks instead, including dispersed ones, with the same exact residue-chain accounting. No distribution of such marks or Gilbreath proof is asserted.
