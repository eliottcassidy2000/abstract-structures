# Joint mate and representative budgets are a score transport

Start from [the wedge grammar and separate Hall tests](wedge-square-spins-and-capacitated-hall.md). Square spins cost the same slots at both kinds of vertices. After subtracting them, each parent has a graph of bare wedges on its neighbors. Choosing the representative of an arm gives that arm one outgoing score; the other arm pays one mate slot. Represent each local profile by the product over bare wedges of its two arm variables, so coefficients count distinct choices.

Both directions of a support edge must stay named. The representative budget caps their sum; a mate has an independent budget on incoming score deficits. At a tree separator keep the two scores individually and convolve the child deficits. On bounded-treewidth support this is a finite-domain transfer with one variable per directed half-edge, and counts exact choices, not merely whether one exists. Square spins contribute their independent factor afterward.

**Small failure:** on a five-site path, representative caps (1,1,0,1) allow one assignment; unit mate caps allow six; none are joint. The obstruction uses one zero allowance. The [proof](https://github.com/eliottcassidy2000/math/commit/893b9ab58e8bee3bca34a39117acdcb8ed98e6eb) includes 1,000 direct tree replays. No implication about embedding such a chart or solving marked Erdős #151 is made.
