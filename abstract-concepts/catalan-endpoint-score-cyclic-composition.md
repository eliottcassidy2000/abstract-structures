# Catalan endpoint-marked score predictor

Carrier: an ordered Hamilton spine of a tournament. Mark: the score of its terminal vertex. Move: append one new site with the last arc fixed. Read: sorted score histogram plus endpoint score. Transfer weights multiply binomial coefficients over the ordinary score bins. Extreme append outcomes recover both old registers; the predictive state is minimal for the marked successor law.

The first tight Landau prefix is precisely the final SCC, so any distinct score in that prefix is a legal terminal mark. Removing one occurrence of the marked score gives a cyclic weak composition of n-1 on n sites. Conversely the modular total fixes the removed mark, and the cyclic minimum of the centered score deviations, chosen to put that mark in the first tight block, reconstructs the state. Thus the number of states is exactly Catalan C_(n-1), with 58,786 at n=12 and all orbits replayed collision-free. [Proof](https://github.com/eliottcassidy2000/each-problem/commit/8b1d555d9897f1326e439bf250e411ff4ba3adba).

This is a literal binary-tree combinatorial carrier from a marked score quotient, not Catalan enumeration of tournament classes, nor a Hamilton-count or Collatz proof. Compare the separate [guarded root peeling](https://github.com/eliottcassidy2000/each-problem/commit/ad6c394e037adc85dd298cca20e6ed388d868360).
