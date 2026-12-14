# Signed pair constraints split into integer layers at exactly the parity barrier

[Cauchy's weighted pair multicover](https://github.com/eliottcassidy2000/math/blob/657c645efdfe495ac6d9b413a0337b46818d4d07/research/gilbreath_weighted_pair_multicover_parity_and_vertex_cover_algebra_20261214.md) has a stronger version for signed constraints. Allow any finite system of inequalities ±x_i±x_j≥m b, with each b integral; zero coordinates, unary bounds, and equalities are allowed. These are [octagonal constraints](https://arxiv.org/abs/cs/0703084) in the sense of their signed coefficients. Fix any integer feasible x at scale m>0.

**Exact universal layer rule.** A split into integer solutions at scales d and m−d, for 0≤d≤m, is always possible if m is odd or d is even. No uniform theorem for even m and odd d is possible, even with only three nonnegative variables.

## Odd rounding maps give both pieces

On the m unit steps of Z/m choose d steps in a subset invariant under j→−j−1. Such a subset exists for any d when m is odd (one fixed step, all others paired), and exactly for even d when m is even (all steps paired). Let F(0)=0 and let each increment F(j+1)−F(j) be the indicator of a chosen step, extended m-periodically in j. Then F is odd, nondecreasing, and F(j+m)=F(j)+d. The complement G(j)=j−F(j) is also odd and nondecreasing, with G(j+m)=G(j)+m−d.

For u+v≥m b, write u≥m b−v. Monotonicity, oddness and the translation rule give F(u)≥d b−F(v), and likewise G(u)≥(m−d)b−G(v). Apply this to signed inputs u=±x_i and v=±x_j, using oddness to recover the original signs. Thus F(x) and G(x) are feasible and sum exactly to x. Choosing d=2 recovers the two-layer split; for odd m one can alternatively peel a single layer. For even m and odd d take x_i+x_j=m on all three edges of a triangle: the scale-m system has the integral solution (m/2,m/2,m/2), whereas the scale-d system has no integral solution. The obstruction is to the universal split, not just this particular rounding choice.

## Consequence for costs and boundary marks

With linear costs and finite minima, the same exact law holds: even m costs m times the fractional scale-one optimum, and odd m costs (m−1) times that fractional optimum plus the integer scale-one optimum. Every optimum splits into optimal pieces. To see the scale-two identity, a fractional optimum can be taken half-integral: after adding an integer box containing an optimum if needed, propagate the tight signed edge equations in each connected component. A pinned coordinate propagates integral values. Otherwise a signed cycle determines a half-integral initial value, or the component admits a nonzero signed translation, contradicting extremality. A unary constraint of form ±2x≥b is itself a half-integral pin. If no integral scale-one solution exists then there is no odd-scale integral solution, by the one-layer split. Upper and lower seam bounds of the signed pair form are covered as well as the usual nonnegative lower-sum constraints.

This is an integer layer theorem, not a cost statement for signed noisy XOR cancellation or primes. A genuine multi-vertex quota lies outside the two-coordinate argument; retaining such a mark is essential in the physical Catalan decoder.
