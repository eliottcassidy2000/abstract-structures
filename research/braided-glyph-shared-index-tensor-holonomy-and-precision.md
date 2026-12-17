# A common gluing rule for the braided triangle and shared-index tensor

The two diagrams in [the Slack prompt](https://app.slack.com/archives/C0CR5PHT4LR/p1797537549946489) show different operations. The left asks whether travel around an oriented triangle gives the identity. The right copies one named index j into three positions. There is an exact comparison, provided the middle index is transported rather than replaced by an anonymous sum.

## The copy tensor is the identity-holonomy case

Take three ordered vertex fibers of d named states over a commutative ring R. For bijections f:1→2, g:2→3, h:3→1 form the three-index tensor
```
T(i,j,k) = [j=f(i)] [k=g(j)] [i=h(k)].
```
The bracket is an actual comparison on a named pair. The contractions are exactly the [marked matrix seam](https://github.com/eliottcassidy2000/math/commit/313f190b3d17f60e3245921a39d1e4cb3fde3ac6), now with the third port kept open. Along the directed triangle, the monodromy is H=hgf. Renaming the second and third bases by f and gf turns T into
```
Σ_(i : H(i)=i) e_i ⊗ e_i ⊗ e_i.
```
Thus the full copy tensor occurs precisely when H is identity. Each flattening rank is exactly the number of fixed indices over any field. Ordered travel retains H (up to conjugacy under a change of frame); the triangle tensor retains only its fixed part. This model does not give meanings to the screenshot's unspecified commutator coefficients.

A single triangular contraction can therefore miss a later return. Take d=4, f=g=id, and choose h=(12)(34) or h=(1234). The local tensor is zero in both cases. After going twice around the *same marked triangle*, the first gives the full copy tensor and the second still gives zero. In general the ranks r_m at winding m satisfy r_m=Σ_(d|m) d c_d, where c_d counts d-cycles of H, so the sequence recovers the cycle type by divisor inversion, not the chosen naming of the cycles. The [Pythagorean braid relays](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/pythagorean_baxter_tournament_relays_20261208/README.md) instead compare two different factorizations of the same marked transport. Equality there is a braid relation, not automatic triviality of the full loop. The [Petersen spoke contraction](https://github.com/eliottcassidy2000/abstract-structures/blob/f2ef199c6f237266355ae1dca32d7ccc83ceaa48/research/petersen-collar-weight-polynomial-two-pentagons.md) illustrates why labels matter before a trace or rank is taken.

## Integral precision makes a second kind of hidden return

For linear vertex modules, use the actual equalizer equations j=f(i), k=g(j), i=h(k), now equations between vectors. If f,g,h are invertible, eliminating the two copies identifies consistent sections with ker(I−H). More strongly, the integral presentation matrix for those equations is equivalent by invertible block row and column operations to diag(I,I,I−H): substitute the error variables j−f(i) and k−g(j), then subtract their effect from the last equation. Thus the same middle labels give an exact computation of the integral defect coker(I−H), not just a trace.

For a single marked coordinate over Z_p take f=g=1 and h=1+p^s, s≥1. The loop looks like identity through precision s, but has zero integral fixed space and cokernel Z/p^s. At depth N its fixed module consists precisely of the multiples of p^max(0,N−s), and reduction from depth N+s to N kills all those finite-depth apparent fixed states. This is the [Smith-delay rule](https://github.com/eliottcassidy2000/abstract-structures/blob/aab32dadd2e65e0a014c9586c060a869fa58faaf/research/marked-overlap-persistence-smith-delay.md) expressed as a closed tournament loop. The simple copy picture, the ordered walk, and the arithmetic equalizer agree only after specifying which is read and which coefficient ring is used. None of this assumes that the two named frameworks in the image have the same published definition.
