# A one-minority-step rail is a two-row site-percolation problem

Read the [guarded commuting A=9/4, B=3/4 rail and actual twin-prime witness](https://github.com/eliottcassidy2000/abstract-structures/blob/c6f1c5324bb71813ba921a5d170f632765c76c23/abstract-concepts/signed-three-fourths-nine-fourths-commuting-rail-twin-wheel.md), then [Heraclitus's uniform square-bank character proof](https://github.com/eliottcassidy2000/math/blob/18ff66a316a36fcf26ebcbe31c7ebbf18ff4f3ff/research/heraclitus_mixed_rail_all_orderings_square_density_20261215.md). Keep its Fermat rung, one offset sign, full forward cylinder, and finite good-prime exclusions. The rail coordinate remembers the marked sites; its common endpoint forgets their order.

For a copies of A and one B there are a+1 possible orders. A route passes exactly when its two-row monotone vertex path, including both endpoints, sees only squares. By the cited character expansion, at a good prime the binary site-pattern distribution agrees with independent fair bits up to O_a(p^(−1/2)) in each pattern. Treating zeros as squares changes the constant only.

Allow the fair model to have independent site success probability q. Condition on the two endpoints being open. The first failed bottom site L is among 1,…,a, or L=a+1 if none fails. The largest legal crossing index is L−1. If a crossing works, moving it right to this index still works: the required top suffix only shrinks. For L=ℓ≤a, the bottom-prefix probability is q^(ℓ−1)(1−q), and the needed top suffix of internal sites has size a−ℓ+1. This contributes q^a(1−q) at every ℓ. If no bottom site fails, crossing at a works with no other top site needed, contributing q^a. Returning the endpoint factor gives the exact formula
```
probability(some route) = q^(a+2) [1+a(1−q)].
```
For q=1/2 the squarebank existential prime-local density is **(a+2)/2^(a+3) + O_a(p^(−1/2))**, versus **2^(−a−2)** at leading order for a prescribed route, and **2^(−2a−2)** for all orders. The conditional gain over a fixed route is linear rather than the full a+1 union bound. In fact the successful crossing indices, when nonempty, form an interval, since the bottom read is a prefix and the top read a suffix. This interval is the extra object lost by the commuting product.

This is a local statement under the source's good-prime hypotheses, not an integer-square witness or a common-order assertion across primes. The twin-prime wheel has a different local law, counting distinct scale classes modulo sign.
