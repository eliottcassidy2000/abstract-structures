# Common-parent capacity after retaining neighbors

**Carrier.** A center's open neighborhood, partitioned into retained isolated sites and t active sites. Admissible outsiders avoid all the retained isolates.

**Move.** Fix a sponsor a among the active sites. Retain the sponsor's link neighbors and replace every other active site with one more than that number of usable outsiders all meeting a. The removed sponsor extends every clique involving an inserted outsider: it sees those outsiders and every retained active site. A clique containing an inserted outsider cannot meet a retained isolate.

**Capacity.** If the exchange fails everywhere, the sponsor has at most t minus its link degree usable exterior neighbors. The host cap contributes independently, so the valid total is min(t,d−1) minus the link degree at ambient maximum degree d. Subtract a simple mate again when counting exact-two contacts. This discounts both ends of a link edge in the sum, rather than charging a flat t slots to each site.

**Defect and composition.** If a retained isolate can contact even one chosen outsider, the common extender may fail. A partial retained shadow can instead place other isolated sites in the active side; they acquire zero link degree, but the same argument applies once the selected isolates are avoided. The certificate counts contacts, not arbitrary free edges or all safe sets.

**Source.** [Retained-neighbor swap, exact shadow replay and the leaf case](https://github.com/eliottcassidy2000/math/blob/2415eed5d0c42f791b017326337573dccbc59ed7/research/erdos151_retained_parent_link_degree_shadow13_and_leaf_20261214.md). [Common-parent predecessor](https://github.com/eliottcassidy2000/math/blob/eacc76a4761216cbd48dce852521c6e962eed195/research/erdos151_common_parent_shadow_improvement_20261214.md).
