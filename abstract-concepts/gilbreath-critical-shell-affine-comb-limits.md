# Critical wheel shells: exactly when one surviving character hides from both histograms

The [bounded-frequency limit theorem](https://github.com/eliottcassidy2000/math/blob/af8598fb83cc1fd3cd9e77a767b8a06488f27fb1/research/gilbreath-shell-critical-dual-slice-limit.md) supplies a slice measure in the projected simplex times the depth interval. The [simultaneous near-return construction](https://github.com/eliottcassidy2000/math/blob/936f66fdd49b7a4edf4b01930722795545a20cd9/research/littlewood-gilbreath-multiprime-critical-shell-slice-law.md) shows how integer vertex drifts can hide a rank-one dependence. Here is an exact test for arbitrary distinct vertex drifts in the integral-depth rank-one case, plus an obstruction to hiding higher rank. This is a wheel-phase result, not an estimate for prime runs.

## Two or more constraints cannot hide from the full share histogram

Let the limiting dual group have rank r, and let its first r independent constraints be Bx+bz=theta+j, j in Z^r, with x the share coordinates and z scalar depth. On the bounded shell there are finitely many relevant j. If r>=2, take a nonzero real vector c annihilating b. Independence of the rows implies c^t B is nonzero. Each projected slice lies in c^t Bx=c^t(theta+j). Thus the share marginal is supported on finitely many proper hyperplanes and is singular relative to uniform simplex measure, even if all the individual scalar coordinate histograms are uniform. The same argument applies at rank one if b=0. The obstruction is already finite: a simplex box away from those hyperplanes is empty along the convergent subsequence.

## One integral depth character: exact cancellation rule

Let X be uniform on a d-simplex S (d>=1) and consider the rank-one limiting comb
```
b z + L(x) = theta+j,    j in Z,    0 <= z < 1,
```
where b is a positive integer and L is an affine real drift with distinct vertex values t_0,...,t_d. The limiting mass is exactly vol(S), since writing the ambient comb as the distribution sum_j delta(bz+L(x)-theta-j) dx dz gives b branches of weight 1/b over almost every x. This agrees with the Euclidean-normalized slice measure (the factor from the graph Jacobian cancels the normal spacing). Thus X is uniform. Given X, the b depth branches form an equally spaced grid. The m-th depth Fourier coefficient is zero if b does not divide m. For m=bn it is exp(2 pi i n theta) E[exp(-2 pi i n L(X))]. Consequently the depth marginal is uniform if and only if the following finite test passes:
```
for each distinct phase u in { exp(2 pi i t_i) }:
    sum_{i: exp(2 pi i t_i)=u} 1 / prod_{j != i}(t_i-t_j) = 0.
```

**Proof of the test.** For complex s != 0, the simplex average of exp(s L) equals d! s^{-d} sum_i exp(s t_i)/prod_{j != i}(t_i-t_j). To see this by induction, use barycentric coordinates, fix the coordinates 1 through d-1, and integrate the remaining coordinate lambda_d from 0 to 1-sum_{i=1}^{d-1} lambda_i. This gives the difference of the two unnormalized (d-1)-simplex integrals with endpoint knot t_d or t_0, divided by s(t_d-t_0). The displayed denominators obey exactly that recurrence; the start d=0 is exp(s t_0). Specialize to s=2 pi i n, group common phases and use the invertibility of the Vandermonde matrix of the distinct nonzero phases (use n=1,...,number of phases). This proves necessity as well as sufficiency. In particular any phase occurring only once forces failure. When the test passes, the joint law is nonetheless singular with total variation distance one from independent uniform shares and depth: the union of the comb slices is a null set for the independent law. The mixed character with frequency (L,b) is constant on the comb.

**A noninteger example and a family.** In dimension three take knots -1,-1/2,1/2,1. The two opposite pairs have phases 1 and -1, respectively. Their reciprocal denominators cancel separately (values ±2/3 and ±4/3). More generally in odd dimension take any distinct knots in opposite pairs ±t with 2t integral; the two reciprocals in each pair are opposite and its phases agree. A common translation of all knots changes neither the test nor its outcome.

**Exact wheel model realizing the example.** Use the simultaneous near-return construction linked above with three coordinates, q going through integers >=2, T=q^2, P=(q+1,q+2,q+3), eta=(1/2,3/2,2), and alpha=(P+eta/T)/q. Then gcd(P_1,P_2,P_3,q)=1, q/T tends to zero, alpha tends to (1,1,1), and T(q alpha-P)=eta exactly. Take H=b=1 there. The limiting simplex has vertex drifts (0,1/2,3/2,2), the translated four knots. No whole slice lies on an endpoint. Both observed marginal laws and the total count match uniform volume, but the mixed character has modulus one. These weights are deliberately varied; this construction does not realize the drift direction for a fixed prime support.

## Archive bridges

- [Toothpick chirality](https://github.com/eliottcassidy2000/math/blob/e4a5f86d363681e49bbc0bcec921c9142142003b/07-reflections/chirality-toothpicks-and-why-tournament-counts-are-even-one-lefschetz-parity-boxeph-S213.md): involution pairs cancel in the parity read. Here reflection pairs cancel only *within the same phase*, so retaining the phase partitions the cancellation.
- [Zeckendorf permutohedron](https://github.com/eliottcassidy2000/math/blob/3b25d804b0185228df3ad104b83ac7c35c57e5d9/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md): the cubical-address bijection need not respect cycle deletion. Likewise matching the full share histogram does not preserve the depth conditional.
- [Variable-speed circular coloring](https://github.com/eliottcassidy2000/math/blob/73daec099cef3fda09d5f14e4be0aa60c1239c90/01-canon/theorems/THM-658-chi-c-GW-below-14-linearization-fails.md): the three-step color increment is fixed while the one-step increments differ. The analogue is to retain a mixed read rather than treating a projected period as a model of every transition.
