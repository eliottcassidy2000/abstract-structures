# From the 27-cycle to the 125-phase Petersen cover

The [Pythagorean 27-clock](https://github.com/eliottcassidy2000/math/blob/8605cb13f9dc25b5ea5984e33aa29d996a0e7e3f/05-knowledge/results/littlewood_27_moore_cycles_pythagorean_rotation_elliptic_table_20261212.md) uses the rotation $(1+3i)/(1-3i)$ modulo 81 to give $C_{27}$, genuinely degree-two Moore at diameter 13. The formula applies at five as well: $(1+5i)/(1-5i)=(-12+5i)/13$ gives a rational 5–12–13 rotation of order 125 modulo 625. Indeed the first nonzero digit is at valuation 1, and raising to the $p$th power raises it by exactly one for odd $p$ (the linear binomial term uniquely has lowest valuation). Going from 27 addresses to 125 by itself therefore does **not** make degree three. What changes the graph is a second, pentagram rail and a matching between the two rails.

## The Pollock alphabet gives the exact class of pentagram slopes

Use the centered tetrahedral polynomial $T(x)=(x^3-x)/6$ and octahedral polynomial $O(x)=(2x^3+x)/3$. For both, the image mod 5 is $\{0,1,-1\}$. For every value in this set there is a simple preimage at $x=0,1,-1$, respectively (both derivatives are units there). Lifting on that branch proves that for every $a\ge1$ their images mod $5^a$ are **exactly** the three residue classes $0,\pm1$ mod 5, not just subsets. In particular the 50 missing residues at 125 are precisely the slopes $s\equiv\pm2\pmod5$.

For $n=125$, put vertices $O_j,I_j$ at the positions $j\in\mathbb Z/n$. Join the outer rail at steps $\pm1$, the inner rail at $\pm s$, and join $O_j$ to $I_j$. For every missing slope the graph is connected, cubic, and reduction of the position mod 5 is a 25-sheet graph cover of the Petersen graph: the two rail steps project to the pentagon and the pentagram. Each radius-two ball has exactly ten vertices, bijective over its base ball, but the graph has 250 vertices. Thus this is a locally Moore cover, not another cubic diameter-two Moore graph.

## Girth and pentagon winding at 125

An unmixed cycle has length 125. A simple cycle with at least four spokes has length at least eight, since between successive spokes it must use a rail edge. A shorter mixed cycle must have two spokes with positive rail lengths $r,v$, total length $2+r+v$ and $r\equiv\pm vs\pmod{125}$. This gives girth 5 at the four signed slopes $\pm2,\pm2^{-1}$, girth 6 at $\pm3,\pm3^{-1}$, and no length-7 possibility: the three ratios at $r+v=5$ and their inverses are all $\pm1\bmod5$ up to sign. All other 42 slopes have girth 8, attained by commuting an outer step and an inner step with four spokes. These are slope counts, not counts of graph isomorphism classes.

For the winding test identify $s$ with $-s$ and take $s\equiv2\pmod5$. The two pure base pentagons have displacements $5$ and $5s$ around the lifted address ring. The ten mixed base pentagons split into two five-element families, each using two spokes, with displacements $A=2-s$ and $B=1+2s$. The integer identity $2A+B=5$ gives a sharp mutual exclusion: both mixed families cannot gain an extra factor 5. Among the 25 unsigned slopes:

* 15 give winding order 25 in both mixed families;
* 8 give order 5 in one family and 25 in the other;
* 2 close one family in one traversal and give order 25 in the other.

Indeed the two special mod-25 addresses are $s\equiv2,12$, each with five lifts; only one lift in each class is a zero displacement mod 125. Thus at most **five of Petersen's twelve pentagons** close in one circuit upstairs, and only the four signed girth-five slopes achieve it. Breadth-first searches on all 50 cubic graphs checked the girth counts.

## Archive connections and limits

* [Berggren, Collatz, and the planar 27 record](https://github.com/eliottcassidy2000/math/blob/8605cb13f9dc25b5ea5984e33aa29d996a0e7e3f/05-knowledge/results/planar_five_direction_27_records_20261208.md): ternary addresses and planar direction tests mark different objects. For the pure cycle, reduction $C_{27}\to C_3$ gives a nine-sheet cover whose sole base cycle winds through all nine sheets, with no second rail.
* [Fermat polygons, five cubes, and Petersen](https://github.com/eliottcassidy2000/math/blob/8605cb13f9dc25b5ea5984e33aa29d996a0e7e3f/05-knowledge/results/five_cubes_fermat_moore_defect_cover_20261201/README.md): the Fermat prime 5 sets the pentagon register; the five inscribed cubes give a second model of the same base graph. Neither counts all Fermat primes.
* [The signed Pollock obstruction mod 125](https://github.com/eliottcassidy2000/math/blob/8605cb13f9dc25b5ea5984e33aa29d996a0e7e3f/05-knowledge/results/heraclitus_pollock_signed_rail_local_selector_obstruction_mod_125_20261211.md) requires correlations beyond the one-summand image classified here. Neither Pollock conjecture is settled.
* [Conditional Moore-57 radial gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/c76d965b7a106b3191bcaa7a1a3d9b65d1000511/concepts/marked-path-jet-comparison/moore-radial-five-adic-three-level-gluing.md) produces a cyclic 125 invariant by integral eigenlattice gluing. The present 125 positions are a chosen deck-coordinate ring, not a construction of that hypothetical graph or a proof of an identification.
