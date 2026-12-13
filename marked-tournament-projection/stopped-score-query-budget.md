# Stopped-score budgets for adaptive tournament reads

**Reusable split:** distinguish vertices that ever hit a threshold from the queries joining two currently high vertices. Stop each score once for a second-moment bound on the high set, then charge exceptional edges only once. The unrestricted square potential cannot do this because it charges both endpoints even when one is fresh.

**Dual lower construction:** switch the active hub to the latest fresh leaf at a zero crossing. The absolute active score becomes a reflected simple walk; its boundary return count adds a k^(3/2) premium. This is consistent with the leading fixed-star value k²/2. The proven premium is between a positive k^(3/2) lower and O(k^(9/5)) upper.

The [proof and replay](https://github.com/eliottcassidy2000/math/tree/856869a4168f5293630d2c76447c82185604bf0b/research/adaptive_wedge_query_sharp_asymptotic_20261213) also transfer the leading term to the exact Hamilton count in the sparse-read regime k=o(n^(2/3)).
