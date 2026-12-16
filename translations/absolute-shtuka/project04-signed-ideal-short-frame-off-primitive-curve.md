# A short trace frame can recover the signed ideal without counting the poles

Work over Q in a fixed coefficient frame of dimension d≥3. Write the rational vector as g=(U/D)P, with U,D coprime ground polynomials and P a primitive polynomial vector (the coordinate gcd is 1). Let C be the projective image of [P(T)] over the algebraic closure and let e be its degree if it is a curve, or e=1 for a constant image.

There exist d−1 independent **primitive integer** trace rows of coordinate height
```
O_d(1 + e^(1/((d−1)(d−2))))
```
whose outputs jointly recover both U and D. In particular one can replace e by max(1, max_j deg P_j). This bound is independent of both deg U and deg D. If s *additional* prescribed directions must survive, add O_d(s^(1/(d(d−1)))). The bound is for a fixed frame, not the height of the frame or an absolute-shtuka construction.

## The one normal that can spoil the result

The d−1 rows have one common projective normal n. The projected coordinates of P have a common root t exactly when [P(t)]=n. The primitive-vector hypothesis rules out P(t)=0. Thus it suffices to choose a normal off C. Once the projected vector is primitive, the minimum valuation of the outputs at every ground irreducible f is exactly v_f(U)−v_f(D). The gcd of cleared numerators and lcm of reduced denominators recover the same two factors as the full vector. In particular, *actual polar directions do not need a separate count*: at a root of D the leading direction is already [P(t)]. The only independent s term arises from extra directions imposed from outside that vector.

## Counting the bad normals

The [codimension-one short-frame count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c8f46b046338d26eeed3c0f3245e98af0abe129f/sources/project04-joint-trace-codimension-one-sharp-height-all-degrees.md) supplies ≫_d H^(d(d−1)) distinct normal directions for d−1 independent rows of height at most H. By the maximal-minor formula the primitive normals have height R=O_d(H^(d−1)).

A nonconstant irreducible projective curve of degree e has at most O(eR²) rational points of height at most R, by a simple pencil argument. Pick coordinates i,j with nonconstant ratio X_j/X_i on the curve. The section X_i=0 contributes at most e points. The other points project to a ratio of two bounded integers, giving O(R²) possible ratios. Each ratio determines a hyperplane that does not contain C; its intersection with C has at most e points. A constant image rules out at most one normal and is easier. The projective image degree bound by max deg P_j follows by homogenizing to that degree (there are no base points, including at infinity) and pulling back a generic hyperplane; the degree of a nonconstant image is at most its number of preimages counted with multiplicity.

Therefore at most O_d(e H^(2(d−1))) available normals are bad, plus at most s from external marks. Make those two bounds smaller than the short-frame count. Dividing each integer row by its gcd does not change the kernel.

For a fixed CRT frame the same exponent follows from the [prescribed full-rank local-frame count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2333f4598e25cbe34137521ae2bda957b8f3cb52/sources/project04-codimension-one-joint-trace-height.md): restrict candidates first, then apply the same global bad-normal upper bound. The constant now depends on the fixed local data; no uniform modulus dependence is asserted here.

## Faults and limits

Fix N,d,t,h with N≥d−1+2t+h. In the chosen d−1 frame, replace the basis rows by N Vandermonde combinations at distinct small integer parameters; normalize each row. Every d−1 of the new rows span the same hyperplane, so no ground factor has any spurious rise of valuation on more than d−2 genuine reports. With t wrong whole reports and h erasures, select the (t+1)-st smallest signed valuation. There are enough reports with the true minimum after excluding the t errors and at most d−2 genuine rises. There cannot be more than t false reports below the true minimum. Hence the same height exponents still suffice, with constants depending on the fixed report parameters (no simultaneous preservation of arbitrary local report marks is asserted in this corollary).

The dimension restriction is substantive: in d=2, the primitive vector (T,T²+1) has every nonzero scalar projection of positive degree, so a single projection always invents a numerator factor. Also the upper exponent in the curve-degree term is not claimed sharp. For a coarse lower bound, assign a distinct rational parameter to every primitive normal of height O_d(H^(d−1)), and interpolate its coordinate vector. Make this vector primitive by perturbing one coordinate by a multiple of the parameter polynomial: choose a nonzero other coordinate, and at each of its finitely many zeroes avoid the one perturbation scalar that would leave a common zero (at assigned parameters there was no common zero to begin with). This leaves the interpolation data fixed and uses degree O_d(H^(d(d−1))). Thus numerator-only examples of degree L can force height ≳_d L^(1/(d(d−1))) in the worst case, a weaker exponent than the proved upper bound.

This complements the [Smith-profile view of the pole side](https://github.com/eliottcassidy2000/abstract-structures/blob/eb81a171f4e1b49de55b366b112c59f5463b3092/translations/absolute-shtuka/project04-ground-denominator-smith-profile.md): the invariant factors see the full local loss, while the off-curve short frame keeps precisely the minimum signed valuation of each ground factor.
