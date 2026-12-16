# Adjacent-depth erasures are a pinned-path problem

- **Object:** Two adjacent Pascal/Rule 90 rows over F₂, with both raw endpoints known.
- **Move:** Regard a shallower mark as a vertex pin and a deeper mark as the XOR along an adjacent edge.
- **Observation:** A target is determined precisely when every unpinned surviving edge component contains an even number of target vertices, subject to any known endpoint relation. A fixed bank for one erasure pays for marked runs, not only for total popcount. Feedback can instead recover the two endpoints of the unique erased matching edge.
- **Lost information:** Higher rows alone discard the constant bit in each unpinned component. At a dyadic scale the known raw endpoints supply one relation between three deep edges; at nonpowers there is no such relation and a single endpoint-coordinate change defeats even the full bank against two erasures.
- **Repair:** Pin both ends of each contiguous terminal block. With feedback, read the forced disjoint edges then query the two shallower endpoints of the erased edge. This is not a repair of an unknown integer comparison sign.
- **Next test:** If a third positive depth is allowed, determine the smallest physical bank that fixes the endpoint-coordinate obstruction and then distinguish a lone corrupted bit from a real comparison disagreement.
- **Proved scope and replay:** [Exact fixed and adaptive budgets](https://github.com/eliottcassidy2000/math/blob/bc9e4880d9635e438d530a57a1298653cde6acee/research/gilbreath-rule90-adjacent-depth-one-erasure-exact-budget.md). Arbitrary certified binary tapes; no theorem about consecutive prime gaps.
