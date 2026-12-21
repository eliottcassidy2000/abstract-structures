# A directed cycle and one convex register force a full simplex

This sparsifies [the full-simplex Fourier construction](https://github.com/eliottcassidy2000/math/blob/ed3225827d0e0bb761866cd0013c5898a93aa70e/research/weil-arithmetic-tensor-orbit-caps-force-full-simplex.md). For integral mass m and 3 ≤ d ≤ m−1 on (Z/n)^d, odd n ≥ 4m−3, **at most min(3d, d+binom(d,2)) singleton Fourier caps on distinct genuine doubling orbits** force every non-point-mass survivor to be a translate of
`E* = (m−d)δ₀ + Σᵢδₑᵢ`
or its simultaneous inversion. There are exactly 2n^d non-point-mass survivors. The second count also works when n ≥ 4m−5. These are finite formal Fourier constraints, not restrictions proved for prime-gap comparisons.

Set a=m−1 and λ(j)=2−2cos(2πj/n). Write the mass as m unit atoms, with repetition allowed. Use the pair deficit D=Σ_{u<v}λ(r_u−r_v) for the projected residues r. The unnormalized Fourier square is m²−D. Each cap is D≤D(E*) at that form. The target Fourier values are nonzero: at every form below the projected target lies in an arc shorter than a semicircle. In the orbit model retain one good character per specified doubling orbit; make the other orbits entirely bad so they impose no additional constraint.

## Common first step: axes and directed implications

Keep the d axis caps. Each axis is either inactive or, after subtracting its majority value, marks one atom with sign ±1. Indeed, three or more distinct residues cost ≥(2m−3)λ(1), and two residues cost ≥(m−1)λ(1), with equality only for a 1 versus m−1 split at cyclic distance one.

Use the form axᵢ+xⱼ for an arrow i→j. Its target cost is Q=(m−2)(λ(a)+λ(1))+λ(a−1). It forbids:
1. i active and j inactive: the excess is λ(a)−λ(a−1)−(m−2)λ(1)>0, since sin((2a−1)π/n)/sin(π/n)≥(2/π)(2a−1)>m−2.
2. The same atom with the same sign: the cost is (m−1)λ(a+1)>(m−1)λ(a)>Q.
3. Distinct atoms with opposite signs: only the last term changes, to the larger λ(a+1).

It accepts two inactive axes and distinct atoms with equal signs. In particular any directed Hamiltonian cycle of these caps forces all coordinates active together or all inactive.

## Short proof with d+binom(d,2) caps

Orient one arrow per pair, containing a directed Hamiltonian cycle. If both signs occur, every opposite-sign pair must name the same atom, so all axes name one atom. Because d≥3, two axes then have equal signs, contradicting their arrow. With the common sign fixed, every arrow forbids identifying its two atoms. Thus the result holds using one cap per pair, not three. Within this axes-plus-directed-pairs design each pair is indispensable: if a pair is absent, let just those two axes mark the same atom with the common sign, with all other marks distinct. All retained pair caps pass.

## Linear proof with 3d caps

Keep just the d cycle arrows. On a spanning path of d−1 cycle edges add xᵢ−xⱼ caps. Opposite signs on a path edge already had to share an atom; their cost is (m−1)λ(2), which exceeds the cap 2(m−2)λ(1)+λ(2), as λ(2)>2λ(1). Thus all active axes have a common sign. A path alone need not detect collisions between nonadjacent marks.

One more form, Σᵢxᵢ, detects all such collisions. Invert the common sign if needed. The projected positions are nonnegative occupancies c₁,…,cₘ summing to d. Its target has d ones and m−d zeros. Any other occupancy partition is reached from this one by repeatedly merging two positive masses a',b' into a'+b',0. Every merge strictly increases the pair deficit. For the affected pair itself, λ(a'+b')>λ(a'−b'). For any other position c, the old terms λ(a'−c)+λ(b'−c) strictly increase to λ(a'+b'−c)+λ(−c), by strict convexity on [−d,d]; λ''(x)>0 there as n>4d. Therefore the single sum cap accepts exactly distinct marks when all axes are active. The count is d axes + d arrows + (d−1) path differences + one sum.

Powers of 2 preserve coordinate support (n odd). The axis, pair and sum forms cannot share doubling orbits unless they have the same support. On a path edge the coefficient pair (a,1) cannot be a scalar multiple of (1,−1) modulo n, since that would require a≡−1. This establishes genuine doubling, not just inversion. Majority normalization is unique and yields exactly one centered point mass and two centered simplices.

## General lower bound and next test

With ≤d marked forms, their joint homomorphism from (Z/n)^d to (Z/n)^k either has a nonzero kernel or is an isomorphism. A kernel gives an invisible two-site one-outlier. In the isomorphism case, at least one form has a nonconstant target projection. Its deficit is at least (m−1)λ(1); put the one outlier at the preimage of that unit coordinate vector. This passes all caps and uses only two sites. Thus at least d+1 singleton marks are needed even just to exclude two sites. The sharp general minimum between d+1 and 3d is not determined here.

## Three archive connections

- [Rooted tournament size changes](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/rooted-size-change): the orientation of a comparison matters; strong connectivity, not a symmetric matrix, closes the activation implications.
- [Native Gilbreath cut counts](https://github.com/eliottcassidy2000/math/blob/eb5656fde6a075d02d0998270d5c6184b6daef83/research/hardy-gilbreath-native-cut-counts-unimodular-orbit-selectors.md): counting multiplicity rather than mere reachability can separate merged labels. Here one convex sum measures all mergers once the signs agree.
- [Zeckendorf-style staircase addresses and survival](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-staircase-address-survival.md): identifying a busy coordinate is not the same as identifying its originating atom. This argument would transfer to a marked Gilbreath model only after proving it has a common-sign occupancy register with this strict merger law.
