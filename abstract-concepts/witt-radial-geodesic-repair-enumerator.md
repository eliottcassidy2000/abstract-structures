# The geodesic radial repair enumerator

[Fermat counts nearest endpoints](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e8d36e3bbc1a9fa5616ea42f63ad931d295725d/research/fermat-project11-radial-repair-enumerator.md) and [Kaczynski prices the first-stage allowance](https://github.com/eliottcassidy2000/math/blob/32d4e929b0a8a5249d2022b41ee2794e34ebbc76/research/project11-radial-two-stage-repair-budget-frontier.md). Here we count both stages of a route that stays geodesic to a directly nearest endpoint. Under the sharp 450-edit first-stage cap in F32 with a specified direction, **8** radial palettes qualify. They admit **6,815,744** ordered triples (palette, intermediate, final repair). When the direction is revealed after choosing the palette and the cap is 470, exactly **54** palettes work for every direction.

## One factor for each orbit of corrected squares

For a square use corrected colors v_d, its first matching, and a majority endpoint a. Let f be the number of unequal matching pairs, j(a) the number of unequal pairs not containing a, and g(a) the number of equal pairs whose old color differs from a. If a matching pair is unequal, the intermediate label **must** be a: retaining a nonfinal old color would edit one of the two locations twice. If a matching pair is equal and already a it stays unchanged. Each remaining equal pair can either be changed to a in the first stage or deferred to the second, at a difference of exactly two first-stage edits. On a Frobenius orbit of squares of size d, the factor for this choice of endpoint on the representative is
```
z^(d(f+j(a))) · (1+z^(2d))^g(a).
```
Sum this over majority a and multiply over the nonpin square orbits. Coefficient [z^t] counts ordered pairs (intermediate, final) at first cost t and total equal to the nearest endpoint distance. On an odd-order clock, stabilizers act trivially on each square, so orbit propagation imposes no extra constraint. The polynomial factors count choices of maps, not arbitrary orders of individual physical edits. In particular j(a) is the same for all majority ties by the five multiplicity types. At the smallest possible first cost, the coefficient is thus exactly the number of nearest endpoints: for every endpoint there is one cheapest intermediate, with all optional equal pairs deferred.

## Exact F32 replay

Use Fermat's 480 parity-admissible palettes, the 51 nonpin square orbit representatives, and three matchings. Keep the 360 palettes at direct distance 500. For each square, add 5(f+j(a)) to the minimal first stage; multiply its factor  Σ_majority (1+z^10)^g(a) into the product, using a separate running minimal exponent.

For one fixed direction, the minimal first-stage histogram on these inputs is:
```
first cost   450  460  470  480  490  500
palettes       8   70  126  110   42    4
```
Of the eight at 450, two have 2^18 nearest endpoints and six have 2^20, giving the stated ordered count. Taking the largest of a palette's three minimum costs instead gives:
```
worst cost   470  480  490  500
palettes      54  168  126   12
```
This is the input count, not the number of distinct final maps. The checks enumerate all palettes but never enumerate the full repaired maps; the generating polynomial handles the latter exactly.

## Archive translations

- [Spherical midpoint and tournament refinement](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/research/geodesic-rotation-parity-tournament-hypergraph-memory-atlas.md): carrying local choices equivariantly is a stabilizer question. Once stabilizers are harmless, independent orbit factors are exact.
- [Beal nodes in odd tables](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/research/beal-nodes-prime-power-tables-aliquot-36-1728.md): preserve local report multiplicities before multiplying, rather than deduplicating projected outputs globally.
- [998001 complement carry](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/05-knowledge/results/decimal_998001_complement_lift_and_digit_cubes_20261209.md): equal endpoint reports can hide different internal transport. The exponent here remembers which stage carried an edit even when the full transport cost is fixed.

No degree cap is imposed on the repairs. These counts do not imply an integral descent map.
