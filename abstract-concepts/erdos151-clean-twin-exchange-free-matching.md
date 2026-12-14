# Clean twins replace a link endpoint in Erdős #151

**Use when** safe-set extension fails because many exterior sites see the same link edge. Remove one common extender from the chosen neighborhood, keep it in the host, and add the twins. All new cliques still extend by that omitted vertex. An exceptional mate on a free edge can add one more isolated site.

**Exact scope:** if all free edges form a matching and d≥3, a safe (d+1)-set exists for n≥ceil((d+1)(d+2)/3), with no bound on the size of the matching. The extra boundary (18,6) holds. In particular (40,9) allows a perfect free matching, and (37,9) already suffices. The result is not a maximal-neighborhood one-site extension or an unrestricted proof of #151.

[Proof and archive links](https://github.com/eliottcassidy2000/math/blob/82edb4202882b8ceecba7793216b69992118aa56/research/erdos151_free_matching_unbounded_budget_clean_twin_exchange_20261214.md).
## Weighted choices in overlapping exchanges

The [78-edge no-touch proof](https://github.com/eliottcassidy2000/math/blob/961a2fca5d161a490af28da454bd0bad2bf3e15b/research/erdos151_no_touch_seventy_eight_weighted_cycle_blockers_20261214.md) treats each valid four-cycle exchange as one unit, split among all eligible mates. A blocker identifies a pair of inserted sites and need not destroy the entire cycle. This is useful when the pair fixes almost all of the exchange and the shared mate mark has low degree. The weighted bound is stronger than deleting every struck support and retains the same no-contact rule into the old neighborhood.
