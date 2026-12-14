# A marked divisor run has two different exit clocks

Extend the [marked-divisor deadline envelope](https://github.com/eliottcassidy2000/math/blob/98e0924f08198ffe891d22a460dc2f0844e256c0/research/gilbreath_marked_divisor_plateau_deadline_envelope_20261214.md) and the [first-failure terminal collar](gilbreath-first-failure-terminal-collar.md). A length-only deadline can admit a second plateau that cannot be reached from the first one. Keeping one endpoint per exit prevents this mismatch without enumerating turning paths.

At row t, suppose a height-h plateau can start only at positions in a marked set E, every one of actual height h. In a maximal h-divisible run [a,b], retain just the first and last eligible marks m_- and m_+ from E∩[a,b]. At a putative exit row t+j, for 1≤j≤b−a+1:

- Left exit lands at column a−1. It is possible only if j≥m_-−a+1; its sibling has residue ±A_t(a−1) mod h.
- Right exit lands at column b−j+1. It is possible only if j≥b−m_++1; its sibling has residue ±A_t(b+1) mod h.

Ignore a side when the exterior cell is absent. The corresponding row-t support intervals are [a−1,a+j−1] and [b−j+1,b+1]. Just before the exit the old support is their intersection with [a,b], and it must contain the original marked position. This gives exactly the two lower bounds on j, while maximality bounds j above. The support with a sole new exterior residue proves the stated residue test by extreme-endpoint dependence. Sibling heights may still require an integer check. At each candidate exit one can test the actual landing cell at the specified column and depth, and only then set its eligibility for a smaller height. No inferred entry at another location is licensed by that deadline.

For wall arrival with no more payment, the original run must start at a=0 and j≥m_-, where the wall depth is t+j and j≤b. For a first-failure candidate one may instead test whether the required rightmost cell of the last-black-row cone is within a descendant support of such an eligible mark. The clocks are affine in j and can be joined as two segments in (row,left-index) coordinates. Primarily this is a positional refinement of the earlier 87-row certificate, not a claim to improve its reported numerical limit or prove an unbounded deadline.
