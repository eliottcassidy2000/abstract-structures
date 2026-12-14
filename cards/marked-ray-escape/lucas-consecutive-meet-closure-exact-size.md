# Exact number of missing Lucas time coordinates on a consecutive interval

Use the [time-meet closure price](https://github.com/eliottcassidy2000/math/blob/6432c85b2af8cd0d39ceb7bbe8035dc07655fd56/research/gilbreath_lucas_time_meet_closure_exact_price_20261214.md) to turn the three-block [presence classification](gilbreath-three-block-lucas-phase-types.md) into a count at any block length. For a contiguous interval A=[a,b] of nonnegative integers with a<b, remove the common high prefix and split at the highest differing bit L=2^k. The lower part is the suffix [L−u,L−1] of its half, and the upper part has low-address prefix [0,v−1], with the marker L present. Put U=2^ceil(log₂ u). The closure under nonempty bitwise AND is exactly:
    
- high half: the same v original labels;
- low half: [L−U,L−1] ∪ [0,v−1].

Proof: complements in the low k bits turn the suffix into [0,u−1] and AND into OR. The OR closure of that prefix is [0,U−1], since it contains every single-bit address below U and no higher bit. The upper low-address prefix is already AND closed. Every cross-half meet returns a low address at most v−1, and every such address is attained by meeting the upper label with the low label L−1. No further meet extends either interval.

Thus the exact number of unobserved word coordinates in the time inversion, relative to the original K=u+v time blocks, is

    U − u + min(v,L−U).

In particular there are at most K−1 extra coordinates; the exact full bank has at most 2K−1 nonzero profiles. For K≥2 equality holds precisely if u=1 and K≤L: start just before the split and run K−1 steps into the upper half without reaching its final address. To see necessity, use U≤2u−1 with strict inequality for u>1, and min(v,L−U)≤v. The single-block case needs no extras.

The bank need not be found by scanning all upper masks: enumerate the two low intervals and the original upper interval, then test bitwise inclusion against each measured label. This reduces the number of candidate columns to O(K), independently of the largest address or the borrow depth. For an exact metric solve over the missing coordinates, or apply the [short-range Newton transfer](https://github.com/eliottcassidy2000/math/commit/e5cacd21ce684babd1ec500eb7ee42317bae6caa) when it is cheaper to sweep spatial degree. Individual additions remain XOR with the same marked phase word, not independent costs on marginal truth tables. This is an exact profile and gluing budget, not a height estimate for a growing Gilbreath collar.

Finite replay: for 0≤a<192 and a≤b<256, insert each i in [a,b] into a set and add j&i for each previously generated j. Compare its cardinality against U+v+min(v,L−U) (or 1 at a=b). All 30,816 checks match.
