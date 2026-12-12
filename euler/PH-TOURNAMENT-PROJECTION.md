# Polynomial hierarchy: hide variables as relations without losing the oracle boundary

**Target.** Unrelativized noncollapse. The theorem here transfers explicit constant-depth depth separation to a legal tournament promise; it is a guide to the quantifiers, not a separation of PH.

## Exact lift, with a shared anchor

For m logical variables choose l at least 3 with binom(l,2)≥m+1, and put a root 0 above l leaves as a gauge. Assign a spare reference leaf pair e*. For a leaf pair ij define t_ij as the product of standardized edge signs on the rooted triangle 0,i,j (with any fixed traversal convention). It is invariant under switching and changes sign under global reversal. Therefore x_ij=t_ij t_e* is a physical gauge-invariant bit. An arbitrary collection of m such x values occurs in a legal tournament on l+1=O(sqrt(m)) vertices.

More precisely, start with x, choose a free reference phase, choose all unused leaf x bits independently, and choose the l star signs independently. Recover the t values and then the leaf arcs. This is a bijection from that collection of independent bits to all edge-orientation boards. A uniform logical input plus independent padding gives exact uniform tournaments, not just matching marginals. Directly, one fixed choice of padding and star makes the lift of each arc either a logical literal or a constant. Each x has a constant-size Boolean readout from physical arcs.

Thus a circuit approximating f(x) on the uniform tournament distribution also approximates f under some fixed legal padding: average over the independent padding first, then fix one successful choice. The resulting circuit has no depth or size increase from the lift. This preserves same-depth lower bounds for the original Boolean tests. It also preserves the joint random-projection completion step, because the inverse multiplies by fresh independent gauge bits after logical coordinates are chosen. It does not manufacture a lower bound against deeper polynomial-time verifiers.

## What the external proof actually buys

[Rossman–Servedio–Tan](https://arxiv.org/pdf/1504.03398), §§4, 8–10, use one coupled family of projections for three properties: simplify the candidate shallower approximator via a switching lemma; preserve an alternating Sipser formula; complete the correlated projected data to the uniform original input distribution. Their PH consequence is relative to a random oracle. [Baker–Gill–Solovay](https://epubs.siam.org/doi/abs/10.1137/0204037) explains why a proof insensitive to the oracle is not enough: oracle worlds can even disagree on the first equality P=NP.

## The next mathematical test

Use the triangle gauge to build projections of *succinctly represented* boards, with a reuse rule for global checks. Specify the target quantifier block, which verifier classes genuinely simplify, and how the same succinct board distribution supports the target and the adversary. The raw orbit proof above is deliberately transparent about its weakness: an efficient code for an explicit truth table would need to preserve information the truth table carries at exponentially many addresses. Counting states or compactifying them, as in the Alice/Dodgson story, does not give the uniform selector or the required circuit simplification. An unconditional PH argument needs an ingredient that uses more than black-box queries.
