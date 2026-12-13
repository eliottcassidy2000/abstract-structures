# Renewal packing of signed cut banks

**Definition.** For a marked Hamilton spine, retain the unresolved length-s cut requests as signed ORs supported on intervals of s consecutive raw chord variables. At s=3 the active-cut field is iid fair, since adjacent differences of independent fair bits are independent.

**Preserved data.** Ordered cut statuses at each shell; the prior shell supplies the signs. **Lost data.** Bits not needed to decide the requests; no descent through a forgotten spine.

**Proof move.** Charge a maximum disjoint set of fixed-width requests to obtain a decision-tree lower bound. Leftmost-first packing is optimal for serial equal-length supports. In the fair length-three field the wait between selected starts is 2+Geom(1/2), so an exact density replaces the coarse incidence bound. Small components can replace their packing charge by their exact adaptive-tree cost. The numerical lower bound and replay are [pinned here](https://github.com/eliottcassidy2000/math/blob/f291fa7215eb644b946e9f3daa63f9ad8b44b270/05-knowledge/results/ramanujan_tournament_cut_history_renewal_packing_20261213.md).

**Limit.** Overlapping requests do not add: adjacent same-sign three-bit ORs cost 2 on average, not 7/2. The packing controls a lower bound rather than recovering the optimum.
