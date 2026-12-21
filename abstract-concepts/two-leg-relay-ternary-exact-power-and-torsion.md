# The cost-one two-leg relay has an exact ternary torsion exception

This is a power calculation in [Hadamard's two-leg positive cycle](https://github.com/eliottcassidy2000/math/blob/ce72daaab5b1cfa4598df5809d28fa2fc876ddd0/research/hadamard-two-leg-cyclic-relay-lower-central-series.md), not a first-complete-rung claim. Take p=3, heights b+1 and b. The shear group consists exactly of mixed reductions of determinant-one matrices
```
g = [[1+3z, 3u], [v, (1+3uv)/(1+3z)]]
```
with z,u,v mod 3^b, the first row read mod 3^(b+1), the second mod 3^b. Indeed, the triangular factors are free and the diagonal range is 1 mod 3 by the reciprocal-unit elimination. The determinant-one lift is well defined for the trace mod 3^(b+1), since changing the lift of v changes the numerator by a multiple of 3^(b+1).

Let L be the base-3 logarithm of the additive order of X=g−I, and t=trace(g)−2 on the determinant-one lift. With valuation of zero interpreted as infinity (or capped at b+1), every nonidentity element has order
```
|g| = 3^[1+max(0,L−v₃(t+3))].
```
The exponent of the group is 3^b, attained by a pure shear. But at b>=2 the number of elements killed by cubing, **including identity**, is
```
27 + 2·3^(2b).
```
Exactly 27 are killed additively by 3; all others killed by cubing have full additive order 3^b. For b=1 all 27 group elements are killed by cubing.

## Proof of the power law

Cayley–Hamilton yields X²=tX+tI, so
```
g³−I = (t+3)((1+t)X+tI).
```
The last matrix Y has exactly the same additive order as X in the mixed endomorphism ring. To see this, write alpha=X11 and x=X12. The determinant condition gives X22=(xv−alpha)/(1+alpha), and t=(alpha²+xv)/(1+alpha). The additive orders of X22 and tI are bounded by the largest additive order among alpha,x,v (indeed that of tI is bounded by the large-row orders of alpha and x). Off-diagonal orders are unchanged in Y. If alpha is strictly dominant, both terms in t have strictly higher valuation than alpha, so that alpha's order in Y is unchanged as well. This proves the equality of additive orders, including ties.

Now the formula for g³ gives additive length max(0,L−v₃(t+3)). Since t is divisible by 3, taking the first cube scales all entries of Y by 3: the new diagonal in the large row and the upper entry have valuations at least 2, and the new lower entry has valuation at least 1. On the determinant-one lift the new trace minus 2 therefore has valuation at least 3, via (alpha²+xv)/(1+alpha). Every later cube has valuation exactly 1 on its scalar multiplier and lowers additive length by one, until zero. This proves the claimed order.

## Count of elements of order dividing three

Write t+3=3(1+3z+3z²+uv)/(1+3z). For L≤1, all three normalized coordinates z,u,v are multiples of 3^(b−1), giving 27 elements that qualify. For L>1, the order test forces uv≡−1 mod 3. Thus u,v are units and L=b. Conversely once u,v are units, the exact requirement is
```
uv ≡ −1−3z−3z² mod 3^(b−1).
```
Each z and unit u determines one residue class of v modulo 3^(b−1), with three lifts modulo 3^b. The count is 3^b·(2·3^(b−1))·3=2·3^(2b). For example at b=2, 189 of 729 elements are killed by cubing. The product of upper entry −3 and lower entry 1 gives a concrete trace −1 example of order 3 and additive order 3^b at every b.

Archive comparisons: [opposite-shear Heisenberg depth](https://github.com/eliottcassidy2000/math/blob/fb39c8d6057d028b839dacd51ca444613fe1878a/research/euler-split-center-higher-exponent-heisenberg.md) keeps the mixed product that single shears can miss; [Berggren tetrahedron](https://github.com/eliottcassidy2000/math/blob/04c5cd934c8ca8ad7bcfe27aadf7c09a2f69d6b0/research/berggren-tetrahedron-child-minors-recover-parent-pythagorean-triangle.md) retains the signed determinant comparison rather than just its Boolean stencil; [recursive four-slot operations](https://github.com/eliottcassidy2000/math/blob/533125be4e/05-knowledge/results/fermat_recursive_operation_tetrahedron_precision_20261211.md) distinguishes exact cancellations from coarse register agreement. Here the new cancellation is arithmetic trace −1 to high precision, not a generic power property of the additive register.
