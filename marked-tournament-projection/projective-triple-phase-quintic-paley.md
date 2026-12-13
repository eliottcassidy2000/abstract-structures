# Six quintic packets and eight Paley states use the same projective triple invariant

For odd prime power q, represent each point of P¹(F_q) by any nonzero column v. On distinct points define

    phase(a,b,c) = χ(det(v_a,v_b) det(v_b,v_c) det(v_c,v_a)),

where χ is the quadratic character. Changing point representatives multiplies the product by a square, and a Mobius transformation with matrix M multiplies phase by χ(det M). PGL₂ acts sharply transitively on ordered triples by the usual coordinate normalization to (∞,0,1); its two determinant classes show that PSL₂ has exactly two free ordered-triple orbits. In both cases below this is an exact statement about what triple data the quotient has forgotten.

- q=5: −1 is a square, so phase is a coloring of *unordered* triples. Each four-point subset has an even number of triples of each sign: multiplying their four phases squares each pairwise determinant, up to signs of no effect. The two colors are exchanged by a nonsquare determinant. The six unordered pentagon-pair packets are the six Sylow 5-subgroups: each cyclic subgroup generates a 5-cycle and its complementary pentagon. The S5 action on those subgroups is PGL₂(5), and A5 acts as PSL₂(5), by the classical exceptional isomorphisms compatible with these degree-six permutation actions. In particular the colored triples are a geometric version of the third factorial moment separating the A5 and S5 packet actions.
- q=7: −1 is a nonsquare, so phase is alternating and gives each triple a cyclic orientation. With standard columns (x,1) and (1,0) for infinity, phase(∞,a,b)=χ(b−a). Taking the link at infinity therefore gives exactly Paley(7). The group PSL₂(7) acts transitively on anchors; the anchor stabilizer is the order-21 affine group with square multipliers. This recovers the eight-state family as the eight links of one three-point relation on P¹(F₇) (with the anchor retained). Here forgetting the cyclic orientation would lose the phase completely.

## The 24-state refinement as a mark on one actual link

For each anchor α, the translation subgroup C7 of its stabilizer acts regularly on the other seven points. On the unordered pairs of these seven points it has three orbits, one for each nonzero difference up to sign in the coordinate α=∞. Each orbit is a Hamilton cycle in the undirected link. The multiplier of order three acts freely on the three difference classes. Thus a 24-state mark is precisely (anchor, one undirected link cycle). Its stabilizer is C7, and forgetting the cycle sends three states to one. This gives a geometry for G/C7→G/(C7⋊C3), not a general rule multiplying path counts.

Sources: [golden sextic packet moments](https://github.com/eliottcassidy2000/math/commit/a28be70892c977f8eff719eefa7a591f6435bfd3), [optimal Paley carriers](https://github.com/eliottcassidy2000/math/commit/488829aec2a6abf773867651e4c7e9ae16af8fd7), and [Bonisoli on projective sharply three-transitive actions](https://www.sciencedirect.com/science/article/pii/S0167506008702279).
