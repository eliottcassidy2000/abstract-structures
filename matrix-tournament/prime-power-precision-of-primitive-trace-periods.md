# Prime-power precision of primitive tournament traces

**Objects.** A marked Boolean tournament adjacency matrix A, the rooted trace F_t, and primitive directed closed-walk orbits P_j, counted up to rotation. Walks may revisit vertices.

**Maps.** Rooting and repeating gives F_t=∑_{j|t}jP_j. Over integers the inverse is divisor Möbius inversion followed by exact division by j. Modulo p^r, a primitive packet of period j is invisible to every raw trace if p^r divides j. At exponent t=p^a u with p∤u, the largest visible divisor is d=u·p^min(a,r−1), and F_t reduces to F_d. The full-p-valuation layer is instead visible in (F_t−F_(t/p))/p^a over the integers, with ordinary inversion in the p-free variable u.

**Proof move.** Rotation counts the rooted multiplicity exactly. The two orientations of a simple cycle give the even top-degree coefficient 2d up to sign and cancel at the odd top degree. A path on d vertices gives an adjacent-layer coefficient d up to sign, since the only closing edge is forced. This determines the exact surviving Boolean degree for d≤n.

**What is lost.** A coarsely rounded trace can lose all periods beyond a stable boundary along its prime-power ray, while traces at other p-free exponents can retain large degree. This does not assert that weighted entries, averaged matrix contractions, or an unmarked Hamilton total share the same reduction. The stable ray concerns iteration count, not a re-registration of the edge labels.

Sources: [proof and exact replay](https://github.com/eliottcassidy2000/math/commit/ca7c0576a8e0e663501767a8a4c999aeb12459f0); [older primitive cycle-zeta dictionary](https://github.com/eliottcassidy2000/math/blob/2a4b11b61dba05c06cafcca571c9f536b30a6555/05-knowledge/results/prime_cycles_gauss_chanpak_20261129/README.md#which-walks-give-the-euler-factors).
