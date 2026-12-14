# In characteristic zero a fold overlap is an equality of marked multisets

Extend the [minimal integral two-branch fold repair](https://github.com/eliottcassidy2000/math/blob/a924ab4b8f6fd68f1ec9b352b41ade694c60d8ea/research/rule90_fold_minimal_lambda_seam_and_order_generator_20261214.md). Fix any two comparison chambers of a finite absolute-difference circuit, so the outputs are linear forms F,G in the same named input coordinates. Work over Q and keep coordinate-power lifts ψ_p(x_i)=x_i^p. Write F−G=Σ_i c_i x_i with integral c_i. Form two multisets U,V of coordinate variables, using c_i copies on the positive side or −c_i copies on the negative side, and pad the smaller multiset with zero to a common size m.

The least simultaneous ψ_p-stable ideal containing F−G is exactly
```
  ( e_j(U)−e_j(V) : 1≤j≤m ),
```
where e_j are the elementary symmetric polynomials. Over Q, stability under the corresponding divided differences δ_p is the same condition, since dividing by p is allowed and f^p remains in the ideal if f is in it. This is the full schematic ideal, not just its radical.

Proof: every stable ideal containing the linear difference contains every power-sum difference p_n(U)−p_n(V), since each positive exponent is a product of primes and the lifts compose. The ideal of all power-sum differences is itself stable: ψ_p multiplies the index by p. Newton's identities over Q express the first m elementary differences in that ideal. Conversely the two monic polynomials ∏(T−u) and ∏(T−v) agree modulo the elementary differences. The Newton recurrence then gives equality of every power sum, not just the first m. Thus the two ideals coincide.

Over an algebraic closure the resulting locus says precisely that the two multisets agree, with multiplicities, so its reduced support is a union of coordinate-identification loci obtained by matching the two multisets. These loci can carry nonreduced structure in the actual comparison. For instance the monotone depth-two sign comparison gives U={x,w}, V={y,y}; in s=x−y,t=w−y the ideal is (s+t,st)=(s+t,s²), the doubled diagonal obtained before by a separate computation. For the third signed Pascal row U={x, three copies of z}, V={three copies of y,w}. Its reduced support is x=w and y=z: away from total coincidence the multiplicity-three value must match the multiplicity-three value. The ideal is not reduced at the total coincidence point: its linear part at the origin has only one equation, whereas the reduced support has two independent linear equations. Thus even in characteristic zero one cannot replace the compatible overlap by the reduced coincidence locus without discarding information.

This is an arbitrary-depth theorem **for each specified pair of chambers over Q**. It does not give simultaneous integral multi-chart gluing or the saturation at bad primes (where Newton denominators and the distinction between ψ_p and δ_p matter). Nor does it predict the actual chamber of the prime-gap triangle or construct an absolute shtuka.

## Coordinate-power stability over a localization

The same Newton proof identifies the least coordinate-power-stable ideal containing F−G over Z[1/m!]. The elementary-difference ideal is preserved by each coordinate-power operator even over Z, since elementary functions of pth powers are symmetric polynomials with integral coefficients. Coordinate-power stability does not by itself prove stability under the divided operators at a prime that is not inverted: dividing an ideal element by p requires a separate argument. No integral saturation or good-prime torsion claim is made here.
