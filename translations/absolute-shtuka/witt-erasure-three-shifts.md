# Three fixed shifts detect the weighted maximal-arity Witt interaction

This is an exact observation budget for the [weighted erasure test](https://github.com/eliottcassidy2000/math/blob/569ae775eb6df8e46761d7396395b2817dcfc7e8/research/ramanujan_project11_weighted_witt_erasure_quadratic_cone.md), not a change to the source's intact membership. Add c to one of the integer inputs X_i (for each Boolean input separately use the same shift), and alter Z coherently by p c so that the linear relation remains true before erasure. All fixed representatives 0<=c<p preserve the same limiting strict height margins and the source relation in that fixture. Keep c as a mark, not as a change of the erased coordinate.

For q=p-2, the full mixed coefficient divided by the nonzero label product P is
```
F(c) = (3(2c+S)^2+Q)/24.
```
For q=p-3 it is `(2c+S)((2c+S)^2+Q)/48`. Indeed the shift multiplies the generating series of the unshifted carry by the truncated exp(c t): the constant coordinate contributes the extra exponent with denominator its factorial. Only terms through degree two or three affect these two statements.

At q=p-2, **any three distinct predetermined shifts work for all unit labelings, and no particular pair can do so**. The upper bound is the quadratic root bound. For any two distinct shifts c,d, prescribe S=-(c+d), Q=-3(c-d)^2; both then fail. These two moments can be attained by q nonzero labels. At q=p-3 the cubic roots, if distinct, are an affine three-term progression, so any non-progression triple of shifts suffices there too.

## Why both moments can be prescribed with nonzero labels

Five unit labels suffice for every target (S,Q) over F_p for p>=7; append fixed units and subtract their moments to handle q>=5. In five variables with prescribed sum S, translate by (S/5,...,S/5). The squared sum becomes a nondegenerate quadratic form on the four-dimensional zero-sum subspace plus a constant: the orthogonal complement is the line spanned by the all-ones vector and the latter has norm five. With any one coordinate fixed to zero the same argument in four variables has rank three.

For completeness, the usual character count gives at least p^3-p^2 solutions in the rank-four affine slice and at most p^2+p when one coordinate is zero. Diagonalize and expand the level constraint by additive characters. For rank four each nonzero Fourier term is a constant of modulus p^2 times the additive character of the level; after division by p the error is at most p(p-1). For rank three the sign of the term is the quadratic character of the Fourier parameter. Its sum against a nonzero level has modulus sqrt(p), or zero at level zero, so the error is at most p. The one-variable quadratic Gauss sum used here has modulus sqrt(p), by squaring and substituting x-y,x+y.

Deleting the five zero-coordinate slices therefore leaves at least p^3-6p^2-5p>0, including p=7. A direct reachable-packet convolution from (0,0) with increments (a,a²), a≠0, repeated five times reaches all p² moments for p=7,11,13,17,19,23.

**Transfer dictionary:** labels → first and second moments; marked translation → one field argument of the surviving polynomial; lost labels → a finite blind set. This is not the same as [one height](../../concepts/shared-height/README.md): marking several shifts tests distinguishability, whereas a common height bounds the cost of comparing representatives.
