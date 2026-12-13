# What the horned sphere adds to the tournament spectrum: ordered gluing

## The geometric distinction

In [J. W. Alexander's 1924 construction](https://web.math.ku.dk/~moller/f03/algtop/notes/alexander.pdf), successive horns hook around each other at smaller scales. The limit is intrinsically a sphere, but it has a complementary component with nontrivial fundamental group. The ordinary round sphere does not. This is not a change in the topology of the sphere itself. Even the complement's ordinary homology misses the difference: since the embedded set is homeomorphic to S², [Alexander duality](https://pi.math.cornell.edu/~Hatcher/AT/ATch3.pdf#page=71) gives H₁ of its complement equal to zero. In particular the nontrivial complementary fundamental group has trivial abelianization.

In the tournament archive, the [marked Hamilton-spine results](https://github.com/eliottcassidy2000/math/blob/b90d2b12c82379b7b612c1eabcc82c15a3d53a89/05-knowledge/results/tournament-reachability-topology-complement-star-and-refinement-lifts.md) distinguish distance by chord flips, ordered strong-component cuts, reachability opens, and blue/black physical lines. The [spectrum continuation](https://github.com/eliottcassidy2000/math/blob/b90d2b12c82379b7b612c1eabcc82c15a3d53a89/05-knowledge/results/fermat_tournament_spectrum_colored_topology_fibers_and_circle_limit_20261213.md) also distinguishes the component topology from reachability. The horned sphere suggests a different missing datum: **the order in which a loop passes through the ports of the next level**. Ordinary edge counts, homology, and signed traffic totals discard that order.

## Exact tournament-labelled counterexample

At stage n≥1 take 2^n consecutive triples, with forward arrows between triples and one terminal singleton. Inside each triple start with the order 1→2→3 and flip the long chord to make a directed 3-cycle. Order the triples by binary addresses and expand by retaining every old triple as its left child and inserting a new right-child triple immediately after it. This gives nested odd-order boards. At a fixed stage one can perform all triple flips in any chosen order:
- after j flips, distance to transitivity is exactly j, because the j cyclic triples are edge-disjoint, and undoing exactly those flips works;
- there are j directed triangles and 3^j Hamilton paths, because the strong components are arranged in a forward chain;
- the surviving cuts, component topology, reachability topology and the full marked tournament are fixed once the flipped triples are named.

Now mark one based loop per cyclic triple. At each completed stage these form a rose, a bouquet of 2^n circles. A refinement must specify a map from each parent circle into the two named child circles x,y. The following two choices use the **same tournaments and the same flip histories** at every stage. Use the commutator convention [u,v]=uvu⁻¹v⁻¹:
```
A: [x,y] [x²,y²⁷] [x²⁷,y²]
B: [x,y]³⁰
```
Each word is freely reduced and cyclically reduced, has length 120, and uses each of x,y,x⁻¹,y⁻¹ exactly 30 times. Both maps are graph immersions after subdividing the parent loops: the initial oriented direction is x, the inverse of the terminal direction is y, different parents use disjoint child ports, and there is no immediate reversal inside a word. Both are injective on the free fundamental groups; nonzero powers of words on disjoint child alphabets form a free-product normal form. On H₁ both bonding maps are identically zero.

Let each telescope be made by gluing successive mapping cylinders; its initial segments retract to the final rose in the segment. Its fundamental group is the direct limit of these injections, hence nontrivial. It is perfect: every stage generator becomes a product of commutators at the next stage. Every positive-degree homology group of either telescope vanishes. Thus even the entire homology diagrams of the auxiliary systems, not just the stagewise tournament data, fail to distinguish the two.

**A finite test separates them nonetheless.** A admits a surjection to A₅; B admits no nontrivial homomorphism to A₅. In B, every stage generator is a 30th power at the next stage, and every element of A₅ has order dividing 30. In A choose x=(123), y=(345). The powers x²⁷ and y²⁷ are trivial, and the remaining commutator is (143). Every 3-cycle is conjugate to this one in A₅, so for any already chosen parent image one can choose the corresponding conjugated images of its children. Doing this independently at each named pair gives compatible maps at every stage. The two displayed child permutations generate all 60 elements of A₅. A direct finite replay checked the four equal letter counts and all 3,600 pairs of elements in the B test.

For an additional control, killing every loop at the next stage gives a third telescope with the same finite boards, the same auxiliary roses and zero H₁ bonding maps, but with trivial fundamental group. Unlike A and B this control does not have injective stage maps or their length profiles.

## How to use the distinction

For an ambient version of the tournament spectrum, keep the old coordinates, but give the gluing a separate column: a based word for each marked port and the induced map on loop classes. Test it first by abelianization, then by a finite nonabelian permutation group. Here even total signed use per port and immersion do not suffice. This is an exact **tournament-labelled graph/telescope model**, not an embedding in S³, not an identification of either group with Alexander's exterior group, and not a claim that bare tournaments determine ambient knotting. The geometric next step is to realize specified word maps by crossings of explicitly embedded ports, with the ambient side and bonding maps fixed rather than inferred from independent finite pictures.
