# Lift tests on named pairs

The shared construction is to keep a relation on *marked pairs* before taking a quotient. Three distinct realizations in the [first-42 atlas](https://github.com/eliottcassidy2000/math/blob/3bc410c428cc83b430c8932cc5307997cf09de5a/research/first-42-mechanism-atlas-square-sum-collatz-projective.md):

1. Square-sum graph: subtract the two square equations at a possible common neighbor, factor the difference, then restore positivity and the named endpoints. Counts alone drop the port.
2. Signed shortcut Collatz: the last odd contribution is the only unit on the ternary side, and the actual endpoint class, not the parity count, is the join invariant. This reconstructs all sufficiently large endpoints in each permitted class without a convergence claim.
3. [Projective guarded interpolation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/db90381b4ef1e2184b89aad20bf71c402afad11d/sources/weighted-projective-newton-smith-bracket-guard.md): keep bracket valuations of all pairs irrespective of chart. Growing products of the brackets are Smith pivots, with a row cost for each named guard. Local coordinates do not entitle one to discard the other chart.

Each realizes a separate exact test; none is implied by matching integers. See the atlas's pinned random source branches and the separate precision-cycle atlas.
