# Four more phase changes cannot repair the six touch-maximal cap-647 assignments

Retain any of the six four-outside-phase assignments from the [exact cap-647 shell](https://github.com/eliottcassidy2000/math/blob/54d7d55d14261def177ddc70d97d11ea8bbe8330/research/weil-gilbreath-row238-cap647-fifth-outside-phase-forced.md). Even four more distinct outside phases leave at least nine holes, hence at least five after the four singleton guards.

Use the [six exact residual certificates](https://github.com/eliottcassidy2000/math/blob/74b8fe51c0d7250f0ebd3e9bf92f1d5f592a318b/research/lagrange-gilbreath-row238-cap647-touch-optimal-four-phase-backfire.md), each containing dead sites and disjoint unsatisfiable groups in the remaining old-phase menus. Treat each dead site as a singleton group. A group untouched by all new phases still needs an extra singleton: deleting more old options cannot make its old clause system satisfiable. Thus it suffices to count the greatest number of the groups that can be touched.

For each allowed prime not among the four fixed ones, group the residual certificate sites by residue. Exclude residues containing a marked site or already in the original old menu. Record the binary group mask for each residue. In this generous bound forget the prime names, so even mutually incompatible phases can be used together. Remove duplicates and masks strictly contained in another. Enumerate unions of up to four surviving masks (nondecreasing order and repetitions allowed). In the six source rows respectively:

| Groups | Maximal masks | Most groups hit by 1 / 2 / 3 / 4 | Holes left by 4, at least |
|---:|---:|---|---:|
| 27 | 166 | 4 / 7 / 10 / 13 | 14 |
| 27 | 165 | 4 / 8 / 11 / 14 | 13 |
| 25 | 128 | 5 / 9 / 13 / 16 | 9 |
| 26 | 135 | 5 / 9 / 12 / 14 | 12 |
| 26 | 140 | 4 / 8 / 11 / 14 | 12 |
| 24 | 119 | 5 / 8 / 11 / 14 | 10 |

This covers changes that allocate a singleton to 3796 as well as changes that cover it with a small prime. The numbers are lower bounds for the true named-prime problem, not existence witnesses. It does not rule out an assignment at cap 647 that contains none of these six four-phase subsets, or one assigning five or more extra phases; it says nothing about proving the marked positions prime.
