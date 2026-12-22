# A linear-size physical Clifford cycle without orthogonalization

This extends [Euler's orthogonalized cycle](https://app.slack.com/archives/C0CR5PHT4LR/p1797953534147739). It gives one physical determinant on at most 2r vertices for r=d−1≥3 odd, adaptive after a trusted rank-d Clifford-scalar Gram. The trade is known, potentially small log-determinant precision when the selected nonorthogonal frame is nearly dependent.

Normalize the reference transport to I. From the trusted Gram choose r named paths whose centered vectors form a basis; write X_i=(V_i−a_i I)/s_i with a_i=<V_i,I> and s_i=(1−a_i²)^{1/2}. Each s_i is positive and X_i is a skew unitary Clifford vector of norm one. Put X_i on oriented hub edge i via direct amplitude V_i/s_i and, when needed, a single private two-edge path carrying −a_i I/s_i (choose one identity edge sign to fit the Schur convention). Compensate each known hub shift. Put the unit volume phase on any edge. The physical network uses r hubs and at most r private vertices with private diagonal one, so their determinant multiplier is one. It is not necessary to install the reference transport again after the normalization.

Write W for the ordered phased product of the X_i. It is unitary. Let v>0 be the square root of the determinant of their centered normalized Gram, or the absolute exterior volume. Orient the reference Clifford coordinates by the selected order. Then
`Re tr(W)=v(D_+−D_-)`.
Indeed in the expansion in an orthonormal Clifford basis all terms have odd grade, and every grade below r has zero trace: conjugate by a generator outside its support. The top coefficient is the frame determinant; multiplying its Clifford word by the volume phase gives the central involution. The orientation convention fixes the sign of v, and D_+,D_- are the dimensions of its two eigenspaces.

With post-Schur hub mass A>2, move all hub gauges to the closing edge. The connection determinant is exactly
`det(C I−W−W*)`, `C=2T_r(A/2)`.
Diagonalize W and use the scalar phase-cycle determinant `2T_r(A/2)−2cos θ` in each lane. Set C≥2+8D/v, D=D_++D_-, and take A=2 cosh(arcosh(C/2)/r). With B=W+W*, the convergent log series gives
`| C(D log C−log det(CI−B)) − tr B | ≤ 2D/(C−2)`.
Indeed sum the power terms beyond degree one using ||B||≤2 and 1/j≤1/2 for j≥2. The measured quantity divided by 2v is within 1/8 of the integer D_+−D_-. Absolute log-determinant error ≤v/(4C) adds at most 1/8. Round and recover the multiplicities. This does not assume isolated eigenphases of W or a favorable eigenbasis.

**Alternative size/precision point.** If precision is scarce, retain Euler's orthogonalization but restrict Gram–Schmidt to I and the same r chosen named pivots. Edge j is a combination of at most j+1 terms; use one as a direct edge and at most j private vertices for the others. At most r+r(r+1)/2 vertices, independent of the total number of paths. The closing holonomy is now the actual involution. Take A=2 cosh(log(2)/r); the two scalar lane determinants are 1/2 and 9/2. Adjacent possible integer dimensions D_+ give a fixed log separation log 9, independent of r and v. This bound concerns read precision and presumes an accurate Gram and calibrated edge coefficients; it is not numerical stability of Gram–Schmidt.

Archive lenses:
- [Chebyshev–Pell Berggren return staircase](https://github.com/eliottcassidy2000/math/blob/41b88bd18ee1ad4db5c8064b93a425d3496a7f3e/01-canon/theorems/THM-3819-chebyshev-pell-berggren-return-conductor-staircase.md): choose the transfer parameter in the hyperbolic coordinate, not by a fixed raw mass.
- [Antiperiodic fixed-prime tournament clock](https://github.com/eliottcassidy2000/math/blob/41b88bd18ee1ad4db5c8064b93a425d3496a7f3e/research/gauss-circle-fixed-prime-antiperiodic-switch-orbits.md): the boundary sign is a true retained mark and distinguishes two scalar sectors.
- [Koizumi affine cycle height splits](https://github.com/eliottcassidy2000/math/blob/41b88bd18ee1ad4db5c8064b93a425d3496a7f3e/research/koizumi-height-transfer-path-splits-into-affine-cycles.md): preserve marked cycle transfer through Chebyshev propagation rather than expand path words.
