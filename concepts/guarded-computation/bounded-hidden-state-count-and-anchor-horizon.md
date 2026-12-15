# Bounded hidden-state count and anchor horizon

**Use when:** a fixed window can miss a persistence rate, but the observer knows a bound on the dimension of the hidden process.

**Retain.** Keep the exact count-generating polynomials for lengths 1 through 2d−1 for a stationary d-state model. Include the empty polynomial 1. The transfer matrix for each count variable has dimension d. The difference of two candidates has dimension at most 2d, and its first 2d zero readings imply it is identically zero.

**Reuse.** A preceding-1 anchor is the divided difference (P_(k+1)−P_k)/(z−1), by stationarity. It therefore adds no information to the entire count profile. The inferred anchor laws include every erasure budget and the single-window tilted spectral curvature.

**Check the loss.** An exact horizon is not a finite-data stability claim. One less length can miss a threshold even among positive reset models. Even all count histograms cannot see time direction: reverse a positive six-state generator with underlying cycle word 001011. All single anchors still agree, while the ordered word law changes. Joint-anchor arguments and actual prime gaps still need their own hypotheses.

**Sources:** [sharp hidden-state horizon](https://github.com/eliottcassidy2000/math/blob/ac8ac04f8e4371d9008f53407bc2ed8f86c0b53d/research/gilbreath-cap-three-hidden-state-exact-run-horizon.md); [count and anchor transfer, including reversal](https://github.com/eliottcassidy2000/math/blob/47956251dca0eda42a577a8ca3597b84b92aaafb/research/gilbreath-markov-count-horizon-anchoring-direction.md); [curried Pascal response](../../abstract-concepts/curried-pascal-zero-defect-horizon.md), which also distinguishes storing a scalar from storing enough of a response family.
