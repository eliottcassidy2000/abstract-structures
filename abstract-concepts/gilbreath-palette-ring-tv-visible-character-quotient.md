# Which palette rings retain dependence in total variation?

[Lagrange's S₃ calculation](https://github.com/eliottcassidy2000/math/blob/f44fb21e93427d1a4de1ba46e77ef1d0337dcd10/research/lagrange-gilbreath-palette-carousel-common-quotient.md) stays above total variation 1/2 even as the raw moment decays. For a fixed finite group G and the same palette X on every mask, the long-ring answer is governed instead by the **linear characters that can be read exactly from a single count**.

Let Z(g)=#Fix_X(g), and let L be the subgroup of one-dimensional complex characters that are functions of Z. Let Q be the quotient of G by the intersection of their kernels, so |Q|=|L|. If P_m is the joint count law around the product-one ring and P_0 the independent law on m counts, then

    TV(P_m,P_0) = 1−1/|Q| + O(c^m)

for a constant c<1 depending on the action. In particular a nontrivial complete action can keep the counts dependent at every finite m while the distance tends to zero. This is a finite group-palette statement, not a prime adjacency claim.

## Likelihood and the surviving characters

For each irreducible character χ of dimension d put r_χ(z)=E[χ(g)/d | Z(g)=z] for uniform g. Given independent counts, the conditional group-element laws are central. Schur's lemma therefore gives a scalar average r at each site, and expansion of the product-one indicator by the regular character gives the exact likelihood

    dP_m/dP_0 = Σ_χ d² ∏_(i=1)^m r_χ(z_i).

For χ∈L, the terms sum to |Q| times the indicator that the product in Q equals one. That product is uniform under P_0 because Q is a group quotient and each count independently reveals a uniform element of Q. This part alone has total variation 1−1/|Q|.

For every other irreducible, E|r_χ(Z)|<1. For d>1 this follows from E|r_χ|≤E|χ|/d≤1/d by character orthogonality and Cauchy–Schwarz. For dimension one, equality would force all the unit phases at every count fiber to agree, exactly the defining condition for L. The error in TV is at most half the sum of d²(E|r_χ|)^m over the remaining characters, by the triangle inequality under the independent law. This makes the quotient criterion quantitative.

## The next natural palette, S₄

Unlike the three-point S₃ count, the four-point S₄ count does not distinguish parity: double transpositions and 4-cycles both have no fixed point. The conditional sign has magnitude 1 except there, where its mean is −1/3. Since that zero-count cell has probability 9/24, E|r_sign|=3/4. The three higher-dimensional character contributions decay at most (1/2)^m by the general bound. Thus
    
    TV(P_m,P_0) = (1/2)(3/4)^m + O(2^(−m)).

The finite laws are never exactly independent because the maximal-count event forces every return to be identity, but this event has vanishing probability. More generally, in the natural action of S_n for any fixed n≥4, an n-cycle and a disjoint 2-cycle together with an (n−2)-cycle are opposite-parity derangements. Therefore its only potentially nontrivial linear character is not read exactly, and the distance tends exponentially to zero. This contrasts with the persistent 1/2 limit for S₃. The result sharpens the [two-mask full-independence distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/0aae30209c04182ba1135a086d0ecd4eeb39d346/abstract-concepts/gilbreath-shared-cycle-full-palette-independence.md) at a different scale: exact dependence, detectable moments, and asymptotic distance are separate.
