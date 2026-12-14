# Certify a Gilbreath winner mask over a whole selection language

Companion to [actual-prime interval tags](gilbreath-prime-tags-and-all-subset-obstruction.md) and the [position-by-position obstruction](https://github.com/eliottcassidy2000/math/commit/8666861efb2896176180489fe90dcf709011d31f). The obstruction concerns arbitrary selections. To work with guarded selections instead, test the actual language rather than enlarging it to all subsets.

## Compile once, then find the worst accepted selection

Let p_1<...<p_P be an ordered pool. A layered acyclic graph scans slots in order, with skip and take edges, accepting a nonempty family of m-slot selections. Record the number of takes so far in its state (or take the product with a counter 0,...,m). Fix a proposed triangle of signs R, L, T. Let e_j be coordinate j on the selected list, and initialize each gap with e_(j+1)-e_j.

At each comparison compile d_C = right-parent row minus left-parent row. Store d_C as the child's row for R, -d_C for L, and 0 for T. The marks are correct for every accepted selection if and only if, over accepted paths:

- every R cell has min d_C·p_selected > 0;
- every L cell has max d_C·p_selected < 0;
- every T cell has both min and max equal to 0.

For a given cell, a take at slot s into selection rank j costs (d_C)_j p_s; a skip costs zero. Shortest and longest paths compute the extrema exactly, with a witnessing selection on failure. The equivalence follows by induction over depth. In particular a witness obtained on a branch with false earlier marks cannot create a false rejection: replay it and report its first actual mismatch. A T cell is a genuinely separate constraint: forcing its row to zero for later comparisons is valid only on selections passing its two extrema tests.

This costs O(m² E) arithmetic operations once the graph contains the rank counter and has E edges, plus O(m³) to compile the explicit rows. It does not enumerate accepted subsets. A fixed-size selection language may include a frozen prefix, a marked seam, required or forbidden residue tags, or bounds on selected counts on either side. The automatic proof uses exact arithmetic for rational p_s. A DAG for an arbitrary constraint need not be small.

## Keep the real margin as well as the sign

When there are no ties, write a_C=d_C for R and a_C=-d_C for L. The smallest normalized slack across all accepted selections and cells is

    min_C (min_accepted a_C · p_selected) / ||a_C||_1.

This is the exact distance in independent coordinate sup norm to failure if the slot order is held fixed as an indexing convention; for perturbations of actual pool locations it applies up to half the smallest original gap, within which every strict ordering survives. The lower bound is Hölder's inequality. At an attaining cell and selection, move its selected positions in the opposite coefficient signs to make its compiled inequality zero; either it ties or a previous cell already fails. Thus the same paths supply adversarial perturbations, not merely a sufficient error estimate.

This gives a transferable division of labor: residue tags identify a selected patch, the DAG provides the allowed gluing of selections, and signed linear rows certify all comparison branches with their integral slack. It does not establish that a prime-existence theorem places its output in the chosen selection language, nor settle the prime-3 wall.
