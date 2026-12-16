# Same quarter-turn, different inertia

The [Beal–Paley group card](beal-fourfold-cover-kummer-monodromy-paley-nine.md) gives the marked affine group `F9 ⋊ <i>`. A second *geometric* witness for this group uses the CM curve y²=x³−x: on its 3-torsion the square root i of −1 acts irreducibly over F3, and the torsion translates. The map is the degree-nine tripling isogeny followed by the quotient by i. Its branch orders are (4,4,2), versus Beal's (4,4,3). This comparison preserves the marked quarter-turn, but not inertia or genus (1 versus 4).

**Reusable check.** When two constructions share an explicit acting group, compare the marked inertia tuple before asking for a map between the underlying covers. When two local charts share a scalar invariant, check named permutations before gluing. The four equally spaced offsets give a clean counterexample mod 35: j=1728 in both local charts, while the extra cross-ratio transpositions at 5 and 7 are different. Scalar agreement survives without a named lift.

[Proof and the aliquot partial-sum comparison](https://github.com/eliottcassidy2000/math/blob/5960c5b527990d448b2486a01ac6039f898b4438/research/beal-four-offsets-aliquot-and-cm-quarter-turn.md).
