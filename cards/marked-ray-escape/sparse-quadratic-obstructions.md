# The translated descent count is sharp down to three four-cycles

The [translated-class counting bound](quadratic-descent-obstruction.md) and the [uniform logarithmic-range asymptotic](https://github.com/eliottcassidy2000/math/blob/1e148e517445c0c8a3e35299156b98a119b848c3/research/pgl2_even_field_frobenius_descent_obstruction_uniform_and_asymptotic_20261214.md) can be combined with a smaller witness bank. For q tending to infinity through powers of two, write N=q²/4. Uniformly for 3≤m≤N−3 and ε∈{0,1}, the number of obstructed classes of size 4m+ε is

    (1+o(1)) binom(N,m)/q.

This includes the fixed sizes 12 and 13. The final sections below close m=1 and m=2 as well.

## Replace extra projectivities by involution witnesses

On the line over F_(q²) use τ(x)=x^q+a with a+a^q=1, so τ²=t:x↦x+1. A bank is chosen as m of its N finite four-cycles, with infinity included iff ε=1. Let G be the ambient projective group. If an extra projectivity g stabilizes the bank, either it centralizes t or it does not. The centralizer of t consists of translations (fix infinity, then commute with x↦x+1), so in the first case there is an extra translation. In the second there is a new involution v=gtg⁻¹ stabilizing the bank. Thus there is always an extra involution v other than t. There are fewer than q² extra translations.

In the standard determinant-one representation in characteristic two, write a new involution not fixing infinity as [[b,d],[c,b]], c≠0 and b²+cd=1. The trace of tv is c, so tv has distinct eigenvalues and is semisimple. If a bank of size s>2 is invariant under tv, it contains at least one orbit of length ord(tv) (away from its at most two eigenpoints), hence ord(tv)≤s. The trace c is the sum of a root of unity of order at most s and its inverse, and squaring the eigenvalue does not change its odd order. Therefore there are O(s²) possible traces c, even when including nonsplit eigenvalues. Each permits exactly q² matrices (choose b and d is forced). In total the relevant witness bank has O(m²q²) involutions, not O(q⁶) projectivities.

## Count at the actual sparse layer

For any extra v, join τ-cycles when v sends a site from one to the other. As in the [full-field argument](https://github.com/eliottcassidy2000/math/blob/1e148e517445c0c8a3e35299156b98a119b848c3/research/pgl2_even_field_frobenius_descent_obstruction_uniform_and_asymptotic_20261214.md), at most 2q+6 sites have their image in their own cycle: compare v to each of the four powers of τ, using at most two fixed sites for an ordinary nonidentity projectivity and at most q+1 for a semilinear one. Thus at most (2q+6)/4 finite cycle bits are isolated. Every component away from infinity of size k≥2 must be taken whole or left out, with polynomial factor (1+z^k); the component containing infinity is forced. For positive z≤1 the fixed-bank polynomial is bounded at z by exp(O(q)z+Nz²/2). The coefficient of z^m is at most that evaluation divided by z^m.

Use z=sqrt(m/N) and divide by binom(N,m)≥(N/m)^m. The failure probability for an extra v is at most

    (m/N)^(m/2) exp(m/2+O(sqrt(m))).

After multiplying by O(m²q²), this tends uniformly to zero for 3≤m≤7 log q. At fixed m the bound is O_m(q^(2−m)); uniformity follows, for example, since the per-cycle base is O(sqrt(log q)/q) on the entire range. For larger m up to N/2 use the logarithmic-range estimate in the cited result (take δ=1); complement gives the other half.

Consequently a typical translated chart at each of these sizes has only its forced linear involution. The two possible lifts are τ and τ³, both order four, so such a chart is obstructed. Counting pairs as in the translated-only criterion gives the claimed number of classes. The bridge is to keep the forced involution as a mark and use its conjugate as the witness; throwing it away costs four powers of q in the union bound.

## The one-cycle edge always descends

In fact m=1 never obstructs, with or without infinity. A finite τ-orbit on x has the form x+{0,1,b,b+1} with b=x^q+a−x. Since a+a^q=1, b+b^q=1. Translation by b preserves the orbit (and infinity), and its composition with τ is a semilinear involution: its square translates by 1+b+b^q=0. An involutive lift is conjugate to pure Frobenius by the coset index, giving a descended chart. Complement gives the same conclusion when just one finite cycle is omitted. Thus size eight or nine, realized already over F₁₆, is the first possible nontrivial obstruction size; m=2 is the only remaining sparse layer for the asymptotic.

## The last sparse layer: two cycles suffice asymptotically

For m=2 and s=8 or 9 the extra-translation event has probability O(1/q). In detail, write the two disjoint affine planes as x+V_x and y+V_y, with V_x={0,1,b_x,b_x+1} and b_x=x^q+a−x. A translation swapping the planes must have V_x=V_y; if it preserves the two planes separately it belongs to their intersection, which is {0,1} when they differ. For fixed x, equality V_y=V_x requires y^q−y to equal one of two values, giving at most 2q possible y among q² addresses. Infinity, if chosen, does not affect the argument.

For an extra involution v not fixing infinity, use the O(q²) possible witnesses from the bounded order of tv. Put d=ord(tv), an odd number ≥3, and consider the dihedral group generated by t and v. Outside at most d+2 exceptional sites its orbits have length 2d: nontrivial rotations share the two eigenpoints, and each of the d reflections is a characteristic-two involution with just one fixed site. This leaves **at most one free orbit** in a bank of size 8 or 9, since two free orbits would cost at least 12 sites. With no free orbit there are only O(1) choices. With one free orbit C, at least some x∈C has τ(x)∈C, since τ preserves the bank and |C|=2d>d+2. Then τ(x)=h(x) for one of the 2d dihedral elements h. Each equation has at most q+1 solutions by the three-site normalization argument. Thus there are only O(q) choices of the free orbit and then O(1) choices on the exceptional sites. This bounds the number of bad charts for all such v together by O(q³), out of binom(N,2)=Θ(q⁴) charts.

Therefore the same asymptotic holds uniformly for 2≤m≤N−2, and its lower endpoint is sharp because m=1 always descends. At the first obstructed sizes, 8 and 9, the precise leading count is q³/32, with relative error O(1/q). The critical compression is not a sharper generic union bound: it is that the two-involution group has room for only one free orbit, so the original semilinear lift must revisit that orbit.

**Exact two-cycle count in every even field.** The two affine four-planes have the same trace-one direction modulo ⟨1⟩ exactly when their union descends. Excluding nonaffine stabilizers reduces the count to pairs of different directions, giving q²(q−2)/32 at each of sizes eight and nine. [Proof and direct replay](https://github.com/eliottcassidy2000/math/blob/fc1ac87b56724fac232d3fb576fc71248a8869b3/research/pgl2_binary_two_cycle_obstruction_exact_direction_count_20261214.md).
