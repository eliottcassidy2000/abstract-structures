# Exact local leakage curve below the tetrahedral clock threshold

The [four-port endpoint certificate](https://github.com/eliottcassidy2000/math/blob/00bca58ffeca18970c9963b83415e24ffe8aba8d/research/hardy-artin-tetrahedral-all-cut-exact-threshold.md) persists for a whole interval of subthreshold horizons, not just to first order. For every T< T*=9.365135155886… sufficiently close to T*, the smallest worst proper-cut modulus is exactly
```
η(T)=h(T)/(4√(1+a(T)^2)+3|c(T)|),
```
where h(T) and the two normal coefficients are given by the following two-by-two system, evaluated at the actual T. In particular η(T*−ε)=0.0767658429… ε+O(ε²). Exactly eleven states are necessary and sufficient throughout a sufficiently small interval.

For M=(Re q,Im q,p) use Hardy's first and rotated middle elementary symmetric coefficients. Let A,B,D be his three orbit columns at the variable T, including b=(T−2π)/4 in the wrapped orbit. Solve
```
n(T)=(a(T),1,c(T)),      n·(A−D)=n·(B−D)=0,     h(T)=n·D.
```
The minor in the first and third coordinates is approximately −21.3858 at T* and stays nonzero, using the endpoint box. All quantities are exact analytic functions near T*. By permutation averaging it suffices to optimize over symmetric port laws. Their objective is exactly
```
ρ(M)=max(hypot(M_1,M_2)/4, |M_3|/3),
```
since the two-element cuts are the pair coefficient divided by six before removing the common phase, and p uses half the coefficient. The dual norm of n is therefore the denominator of η.

## The same exposed triangle survives

In the endpoint proof, all strict comparisons persist by continuity: the local coefficient charts, the nonzero zero-face gradient, the two-zero slope, monotonicity on the unwrapped pair curve, and strict concavity and strict endpoint imbalance on the wrapped pair curve. On the zero-and-double curve the factorization of G−G(A) is unchanged; its last real factor still vanishes at the B endpoint because G(A)=G(B)=h(T) by the moving normal equations. Its required strict derivative and signs persist. Thus the same four-curve proof shows n(T)·m ≥ h(T) globally, with equality exactly on the same three orbit types. The three minima need not have score zero; only equality of their scores is used.

Differentiate h at T*: average its three derivative expressions with the positive endpoint masses u,v,1−u−v. The normal derivative against their mean is zero. Thus
```
h'(T*)=n(T*)·[u A'(T*)+v B'(T*)+(1−u−v)D'(T*)]
      ≈ −0.5309932824.
```
It is negative by direct differentiation in the certified parameter box, so h(T)>0 on the short subthreshold interval. Duality of ρ gives the lower bound for every law, including nonsymmetric laws by averaging.

For the upper bound, take the minimum-ρ point on the plane n·M=h, aligning the complex block with (a,1) and the real block with the sign of c. It lies in conv(A,B,D) for all nearby T: it is continuous, at T* is zero with strictly positive barycentric coordinates, and the three columns remain affinely independent. It therefore attains the lower bound with positive orbit masses. The four wrapped points have equal complex characters on every proper cut for *all* nearby T, so collapse their full mass onto any one wrapped address. The other two orbits use four and six states. Every optimizer has the same orbit weights on the four A and six B addresses, and can distribute the wrapped weight arbitrarily. Indeed equality in the lower bound first forces support on the contact face. Since both dual blocks of n are nonzero, all four named singleton reports must attain the same complex value: their average has modulus η while each lies in the disk of radius η. Similarly all six rotated pair reports must have the same real value, since the saturated block is their real mean. Hence all named cut outputs coincide with those of the symmetrized optimizer. Subtract that optimizer and apply Hardy's weight argument with the current T: the singleton equations separate the A weight at each port from the B incidence degree, and pair equations pin the six B weights; the non-collinearity and β≠1 conditions persist. The three positive orbit totals are fixed by the unique minimum-norm point of the plane (both norm blocks saturated in the prescribed directions) and affine independence. Thus the same three-dimensional simplex of minimizers persists, with exactly eleven states at each extreme.

This is a finite continuous timing/readout theorem. The physical wrapped address is retained even though the proper cuts cannot see which coordinate carries the extra period.
