# Height five: three marked starting triples survive the wall filter

Use the [ordered residue-rise budget](gilbreath-boundary-residue-rise-budget.md) and the [odd-support exclusion at the prime-3 wall](gilbreath-height-three-no-wall.md). On the odd-prime half-gap tape, any wall cell of depth ≥2 with orange ancestry from a seed of height five must grow its first three gaps, up to reflection, as one of

    (2,1,5), (1,5,4), (1,5,6).

In particular the route pays exactly 1,1 on its first two comparisons. It then has height three and can either pay only zeros all the way to the wall (wall height three), or pay exactly one further 1 and otherwise zeros (wall height two). This restricts height-five ancestry, not the conjecture in full.

Proof. All top half-gaps are positive. An orange path can spend at most three. The first sibling cannot be two: the two successive half-gaps 5 and 2 are equal nonzero mod 3, so their three prime endpoints exhaust the residues mod 3. The sole exceptional prime 3 cannot occur in such a pair because the two half-gaps at its start are 1,1. If the first sibling is three, the route is already height two; the two starting gaps are odd and every further sibling zero forces another odd gap by the endpoint coefficient one in the binary Pascal chart. The exact wall prefix (1,1,2) excludes that case.

The first sibling is therefore one. A zero second sibling would require the newly added gap to equal the facing old gap, either one or five. Both possibilities contain consecutive equal nonzero residues mod 3 and are excluded as above. If the second sibling is two, the new gap is an odd number, since it differs by two from a facing gap of one or five. Height is then two and the remaining zero comparisons again make the entire support odd, impossible at the wall. The second sibling must therefore be one. On the side of the first sibling the new gap is two (zero is forbidden); on the other side it is four or six. These are the three listed patterns, with physical orientation retained.

The comparison tables at every further step can be restricted to a single unspent binary unit; however, the variable location of that unit and the orientation of each extension are still coupled to the actual prime gaps. No claim is made that a modular wheel alone excludes the three triples, or that all their long routes are cold. The three candidates give a concrete next target for the fixed wall rather than a uniform prohibition on orange islands elsewhere.
