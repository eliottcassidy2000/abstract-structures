# The depth-three cap-nine extremizer has to switch recurrent components

In the 1155-wheel there are exactly **two** admissible 28-cell paths of positive multiples of three in the third half-gap difference row (counting initial half-coordinate residues modulo 1155). They are reversals. Their prime span is exactly **330**. In the 105-wheel projection both pass, in the same order, through both 29-state recurrent components and neither 61-state component. Limiting the walk to at most one recurrent component reduces the ceiling to **27**. This extends the [28-cell cap](https://github.com/eliottcassidy2000/abstract-structures/blob/c7498d876d22b8edb768f9b46cc3ed1e6b052e29/abstract-concepts/gilbreath-depth-three-positive-cap-nine-wheel-cutoff.md) and the [mod-11 recurrent-mask analysis](https://github.com/eliottcassidy2000/abstract-structures/blob/403f41cead226956705e19b9518fe850bb37c2b3/abstract-concepts/gilbreath-depth-three-cap-nine-mod11-recurrent-masks.md).

## Exact replay recipe

Use the preceding cap card's graph: start at all legal triples of half-gaps of sizes at most nine with second difference D divisible by three, and append one gap at a time preserving the residue but changing D. The other second-difference classes stop at nine and six. For each vertex initialize an integer count of one; obtain the next count vector by adding the source count along every arc. After 28 updates there are exactly two nonzero counts, both one. Keep the unique incoming occupied vertex at each step of their backtracks. The starting half-coordinates and half-gap words are:
```
1142: 9,8,4,8,7,8,1,5,1,8,1,5,1,8,7,6,2,6,7,8,4,8,7,8,4,8,1,2,3,7,3
1003: 3,7,3,2,1,8,4,8,7,8,4,8,7,6,2,6,7,8,1,5,1,8,1,5,1,8,7,8,4,8,9
```
The actual starting prime must be a positive integer congruent to 1129 or 851 modulo 2310 respectively. The independent full admissibility check in the first card gives conditional realization under Dickson, not an observed 28-cell prime run.

For the component test, compute the strongly connected components on the projected 105-wheel. Only four components contain cycles, of sizes 61,61,29,29. Attach a register to remember the first such component the path has visited (start it with the projected initial state's component, or blank). Veto entry into any different cyclic component once the register is nonblank. The count-vector replay or a Boolean support replay on these registered states extinguishes after 27 appends. The register difference matters: an end state outside all four components does not show whether the route used one or two.

With only three of {3,5,7,11}, residue zero still has a directed cycle in every triple subwheel. Keeping 105 and substituting 13,17,19 for 11 gives ceilings 52,46,174 respectively in residue zero. Prove this by the same support recurrence until extinction; in the triple subwheels, use a reachable SCC with an internal cycle. These are separate wheels, not a monotone comparison; the result shows what is lost by discarding the prime-11 mark.

## Archive connections

* [Cayley domino voltage](https://github.com/eliottcassidy2000/math/blob/e5c0bf3040fa490b47dd842a532e975c28bf892c/05-knowledge/results/shannon_cayley_domino_exact_affine_voltage_law_20261210.md): attach the displacement to the same path as its state, not to the unmarked set of reachable vertices.
* [Dedekind far-coherence](https://github.com/eliottcassidy2000/math/blob/e5c0bf3040fa490b47dd842a532e975c28bf892c/07-reflections/lrc-the-dedekind-ladder-of-far-coherence.md): two individually viable phases need a joint compatibility check; for the two recurrent components, remember which phase can actually pass the connecting path.
* [Sandpile sink versus cycle space](https://github.com/eliottcassidy2000/math/blob/e5c0bf3040fa490b47dd842a532e975c28bf892c/04-computation/lrc_three_avenues_evengraph_sandpile_zeta_opus_20260630.py): a terminal state and the recurrent part it came from are different observables; the counterexample here is that the terminal state lies in neither cyclic component.
