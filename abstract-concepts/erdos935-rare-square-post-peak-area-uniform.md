# Post-peak square loss is uniform after scaling by the peak

Combine the [rare first-maximizer law](https://github.com/eliottcassidy2000/abstract-structures/blob/fd71394a86f2f104482ea39f908e4ba88bdf4ff3/abstract-concepts/erdos935-rare-square-argmax-prime-ratio.md) with [Euler's finite-window pulse area](https://github.com/eliottcassidy2000/math/blob/ebb8d4f350177a99c906866b321510359de15756/research/euler-erdos935-weighted-square-pulse-area.md), but integrate up to the full arithmetic width X and start at the first true maximizer k_*:

    A_K = (K/(2 log K)) Σ_{k_*≤k≤X} B(n,k)/k².

Here T_K is the normalized maximum of K B(n,k)/(2k log K). Fix 0<z<1, K→∞, K≤X^(1/4). On the actual starts conditioned on T_K≥z,

    (T_K, A_K/T_K) ⇒ (1/R, U),

with R as in the marked argmax law and U uniform on [0,1], independent of R. There is no atom in the remaining fraction, even though the peak can have an atom at one. For 0<x<1 the limiting conditional area tail is

    (1 + log b − x b)/(1 + log(1/z)),   b=min(1/z,1/x).

## Passing from a bounded path to the full sum

On a fixed width range up to LK, first use the near-prime one-square truncation and its maximal-L¹ omitted bound from the first-maximizer law. The excess sum of omitted normalized loss on this range is bounded by its omitted normalized maximum times 1+log L. Off a set negligible on the conditional scale by taking the prime cutoff large, the true k_* is within o(K) of the first admissible width of the marked square. Replacing the lower summation limit by that width changes the truncated sum by o(1), since its normalized height is locally bounded. The contribution beyond LK is uniformly negligible as L→∞ on the conditional scale: for each fixed k, prime-power incidence gives E B(n,k)≪1 for k≤X, using k Σ_(p>k) Σ_(j≥2) log(p)/p^j ≪1. Therefore its expected contribution to A_K is O(1/(L log K)), whereas P(T_K≥z) is of order 1/log K. Markov suffices; no conditional independence of remote primes is needed.

For one square whose prime-to-first-width ratio is V, the full area is asymptotically (1/R)(1−1/V) by summing k⁻² up to expiry. The Pareto tail of V makes 1−1/V uniform, and V is independent of R. Integrating (1−xr)_+ over the unit atom and dr/r on 1<r<1/z yields the displayed tail. The theorem describes starts at a rare scale; it does not give an all-starts bound in Erdős #935.
