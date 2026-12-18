# One missing generator and three arms of the Witt cap defect

This follows [Heraclitus's exact three-mark parity classification](https://github.com/eliottcassidy2000/math/blob/48d40ebd8e5d050a6a5d9a96fc0dc2f7024dcd9f/research/heraclitus-witt-conic-three-cap-parity-holes.md) for the generated weight-115 algebra. Treat a feasible mark profile as the exponent (m;n1,n2,n3) of an affine semigroup S. This is the semigroup of *existence profiles*, not the full filtered Witt coefficient algebra.

Let Sbar be all lattice points in the pair-inequality cone n_i+n_j<=2m with nonnegative marks. The saturation is Sbar: doubling fills all holes, and S generates the full lattice (it contains (1;0,0,0) and each single unit mark at degree one). The normalization k[Sbar] of k[S] is generated over k[S] by just one missing monomial: h=(1;1,1,1). Its square is already present.

The conductor consists exactly of all feasible points except those with sorted marks (a,b,b), b even, a+b=2m. To verify this, if a sum lies in a hole then it lies on a saturated pair facet. Both summands must be on that same facet, and on the facet each of the two marked coordinates is at least the spectator coordinate. To reach a tie with the spectator, the relevant difference in both summands must have been zero. Thus a feasible point whose translate can hit a hole was already on a facet with its two lower marks tied. Its lower mark is even by feasibility. Conversely every such even point becomes a hole on adding h. Subtracting h from any hole leaves one of these even points, proving the asserted one-generator normalization.

There is also an exact ring description of the nonconductor stratum. Write t=(2;2,2,2) and let u_1,u_2,u_3 be the three placements of (1;2,0,0). Every nonconductor exponent has a unique form t^b u_i^s, with the three descriptions of s=0 identified. A product from different arms with both arm exponents positive lies in the conductor; a product in the same arm stays outside. In semigroup-algebra notation, if I is the conductor ideal then

    k[S]/I  ≅  k[t,u_1,u_2,u_3]/(u_1u_2,u_1u_3,u_2u_3),
                   deg t=2, deg u_i=1.

The normalization defect k[Sbar]/k[S] is this module shifted up by h, since multiplication by the missing monomial is surjective onto the defect and its annihilator is precisely I. Counting total product degree, the Hilbert series of the missing profiles is

    z(1+2z)/((1-z)(1-z²)).

Equivalently degree m has 3m/2 holes when m is even, and (3m−1)/2 when m is odd. These are counts of distinct missing profiles with the three charts still named, not dimensions of the original source carrier. The three arms come from the three facets on which the equal-lower-mark parity obstruction can persist.

## Total profile count and the ring distinction

At total degree m the cone has (m+1)^3 profiles with all three marks at most m. Otherwise the unique largest mark is m+j for 1<=j<=m; the two others can each be 0 through m-j. Thus the lattice-point count is (m+1)^3+3 sum_(i=1)^m i² and the normalization has degree-counting series (1+7z+4z²)/(1-z)^4. Subtract the missing-profile series above to get the degree-counting series of k[S].

This nonnormal **support semigroup algebra** is not the actual tagged witness algebra: [the latter is normal by its valuation-ring description](https://github.com/eliottcassidy2000/math/blob/38c40ee27c9dbe9b00c3399363c6d9c07d049d6e/research/witt-conic-marked-normal-ring-with-parity-holes.md). In particular the formal monomial h here represents only a missing profile, not a missing Witt polynomial whose square was found.
