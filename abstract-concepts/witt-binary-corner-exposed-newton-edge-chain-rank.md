# Binary Witt corners on exposed Newton edges

The [three-coordinate corner theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89b025038aef7b45ebba044b0343da6f5d318377/sources/witt-binary-three-coordinate-corner-sharp-all-quotients.md) gives an unconditional dimension floor in dimension three. Here is a different argument valid in **any dimension** when the marked monomial lies on an exposed Newton vertex or edge of the lowest homogeneous term. In the edge case it gives an exact rank for the whole trinomial on that edge. This is a restriction on the dual functional, not a general four-coordinate result with arbitrary corrections.

Let B=K[x₁,…,x_d]/(x_i^L) with characteristic 2 and L a power of two. A corner-preserving quotient yields, by duality with the top-coefficient pairing, multiplication by a polynomial g whose coefficient of x₁⋯x_d is one. The quotient dimension is at least the rank of this multiplication: if λ factors through the quotient and λ(v)=top(gv), then every killed ideal element annihilates g, by the nondegenerate pairing. Suppose g's lowest nonzero homogeneous degree is d and u=(1,…,1) is a vertex or belongs to an exposed edge of the support polytope of that degree.

Taking the lowest degree and then the exposed face cannot increase rank. Equivalently rescale the variables by powers of a formal parameter, normalize the common weight of the selected face to zero, and specialize: any surviving minor is a minor before specialization. For a vertex the monomial gives rank (L−1)^d. If u is strictly inside an edge, the primitive integer direction of that edge has entries only −1, 0, 1, and there is just one possible lattice site on each side of u. Indeed any greater step would make one coordinate negative, and the direction has both signs since the total degree is fixed. Its positive and negative supports have the same size s. Put U=product of the positive variables, V=product of the negative ones and W=product of all remaining variables. The face is

    W · (a U² + UV + b V²),     a b ≠ 0.

## Exact reduction to two-dimensional shift rectangles

Assume first that s≥1 and work over an algebraic closure, which does not change rank. Multiplication by U shifts all its s exponents by one. The monomial basis therefore splits into disjoint chains. The number w_i of length-i chains, for 1≤i<L, is

    (L−i+1)^s − 2(L−i)^s + (L−i−1)^s,     w_L=1.

A start has minimum exponent zero and maximum exponent L−i; subtracting the forbidden two faces gives the second difference. The V group gives an independent identical chain decomposition. The W coordinates multiply the resulting rank by (L−1)^(d−2s).

On a length-i by length-j rectangle the rank contribution of aU²+UV+bV² is

    ij − 2 min(i,j) + 1_{i=j and ρ^i≠1},

where ρ is the ratio of the two distinct nonzero roots of the corresponding quadratic (interchanging ρ and its inverse has no effect). To prove the formula suppose i≤j. Modulo the quadratic, the polynomial ring is free on 1,U over K[V]. If ρ^i=1, U^i reduces to a nonzero multiple of V^i, giving quotient length 2i after imposing U^i=V^j=0. Otherwise the remainder is a nonzero multiple of V^(i−1)(U+cV). Use U+cV as the second basis element. Its two values on the roots are both nonzero, since U^i was nonzero at both nonzero roots. Thus the quadratic in this basis has nonzero V² coefficient. Multiplying the new relation by U+cV forces V^(i+1)=0. These generate the full relation module, giving length min(j,i−1)+min(j,i+1), or 2i−1 precisely when i=j. Subtract from ij.

## Why the whole face never beats the corner box

Compare with UV, whose rectangle rank is (i−1)(j−1). The gain is |i−j|−1 off the diagonal and the only losses are −1 on rectangles i=j with ρ^i=1. Such an i is at least 3 in characteristic two; if ρ has infinite order there are no losses. For s≥2, the counts w_i are nonincreasing in i (the displayed second differences prove it, including the last value 1). For each bad i, the two off-diagonal rectangles (1,i) and (i,1) alone gain 2(i−2)w_1w_i, greater than the loss w_i². Other off-diagonal gains are nonnegative. Finally, if s=1, only the L-by-L rectangle occurs and ρ^L≠1 because L is a power of two and ρ≠1. This proves the lower bound (L−1)^d for the selected class.

For s≥2 and L≥4 the face itself is strictly more expensive: besides the compensation, rectangles (1,L) and (L,1) have positive gain and L is not a bad diagonal. For example the genuinely mixed quartic (xy)²+xyzw+(zw)² has exact multiplication rank **97** at L=4, not 81: here the chain multiplicities are (2,2,2,1) and ρ has order three. At L=8 the same rank is 2757, compared to 2401 for the monomial. Small individual blocks can lose rank (a 3×3 block drops from four to three); the global lower bound needs the accounting over all chains. The remaining arbitrary-dimensional case includes u in the interior of a face of dimension at least two, or a lower-degree leading term, which this reduction does not settle.

This is a finite storage calculation for corner survival. It does not give a prescribed coefficient-table read or an absolute Witt/shtuka comparison.
