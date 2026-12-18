# Wild cyclotomic probes: a norm, a Smith staircase, and a root tube are different reads

The [prime-to-step lift theorem](https://github.com/eliottcassidy2000/math/blob/5d5cff8c91ba093df042b496072da5b985a01462/research/prouhet-cyclotomic-norms-exact-witt-lift-depth.md) counts one class per unramified orbit at each visible precision. When the step contains the residue characteristic, the correct replacements are a short Smith staircase on each tame orbit and a thicker root tube for literal radix probes.

## The wild-step Smith staircase

Let the cyclotomic order be m p^s, p∤m, s≥1, d=ord_m(p) (d=1 if m=1), and n=φ(p^s). At each tame Frobenius orbit, the corresponding factor of Z_p[T]/Φ_(m p^s)(T) is the DVR A=W(F_(p^d))[ζ_(p^s)], with uniformizer λ=ζ_(p^s)−1 and p a unit times λ^n. Indeed the primitive roots reduce to the primitive m-th roots. Within one tame orbit, write the chosen primitive root as αζ with ord(α)=m and ord(ζ)=p^s. Recover α=(αζ)^(p^u) by choosing u≥s a multiple of d, and then recover ζ. The unramified factor comes from α and the ramified factor is Eisenstein after ζ=1+λ. This identification is integral, not just over Q_p.

For a polynomial Q whose value at that root is nonzero, set h=v_λ(Q(αζ)) and write h=an+r, 0≤r<n. Multiplication by Q on this factor has exact p-Smith exponents:
```
a     with multiplicity d(n−r),
a+1   with multiplicity d r.
```
Its norm valuation is dh. To prove it, the cokernel is A/λ^h. For j≥1, the F_p-dimension of p^(j−1)(A/λ^h)/p^j(A/λ^h) is d min(n,max(0,h−(j−1)n)). Those layer dimensions determine the Smith profile. Thus the norm and marked tame-orbit split determine the Smith losses here, without treating the primitive wild roots as separate unit-Jacobian charts. If Q vanishes identically on a factor, its full additive rank survives in the cokernel instead.

## The literal cyclotomic root tube in a splitting field

Let K be a finite extension with ramification index e, residue size q, containing the relevant roots. Fix a disk reducing to a primitive m-th root α, and use the normalized coordinate x=b/α there. The other tame disks contribute units. For x in this disk, let j be the maximal valuation v_π(x−ζ) over primitive p^s-roots ζ. Then the exact cyclotomic valuation is
```
F(j)=j+ Σ_(u=1)^(s−1) φ(p^u) min(j,e/φ(p^u))
       +(p−2)p^(s−1) min(j,e/φ(p^s)).
```
Choose a closest ζ. At any other root of distance v_π(ζ−ζ')=D the valuation of x−ζ' is min(j,D). If j=D, the ultrametric lower bound is still an equality by maximality of j. The ratios ζ'/ζ of exact order p^u occur φ(p^u) times for u<s, and (p−2)p^(s−1) times for u=s, because the new exponent of ζ must remain prime to p. The distances are e/φ(p^u) by the cyclotomic uniformizer calculation. Summing gives the formula.

For precision N, take the least integer j_N≥1 such that F(j_N)≥N. Then j_N≤N, and the exact congruence locus Φ_(m p^s)(b)≡0 mod π^N in the disk is the union of balls at level j_N around primitive wild roots. If c_j is their number of distinct classes at level j, the number of radix classes is c_(j_N) q^(N−j_N). This large factor generally cannot be replaced by a count of actual roots. It also explains which extra coverage must be intersected with Q's vanishing for a two-probe test; the norm alone does not do that intersection.

**Example.** In K=Q_3(ζ_9), e=6 and q=3. Here F(j)=j+2 min(j,3)+3 min(j,1). At depths 1,2,3,4 the six primitive roots occupy respectively 1,2,2,6 balls. Thus precisions 1–6 have 3^(N−1) classes, 7–9 have 2·3^(N−2), 10–12 have 2·3^(N−3), and every N≥13 has 6·3^9 classes. The Smith calculation describes a different object: for Q=(T−1)^8 the norm valuation is 8 and the multiplication exponents are (1,1,1,1,2,2). Neither number is the cardinality of the radix tube.

This is local mixed-characteristic arithmetic. It neither identifies the integral charts across different primes nor asserts prime-weighted cancellation.

## A nonsplitting complement: no critical slope, no lift past e

In a tame-root disk over a field that need not contain the wild roots, put j=v_π(b/α−1). The polynomial Φ_(p^s)(1+Y) is Eisenstein of degree n=φ(p^s): modulo p it is Y^n, and its constant coefficient is p. Every intermediate term evaluated at Y has valuation >e. Thus the only possible tie is n j=e. If n does not divide the ramification index e, there is no tie and the valuation is exactly min(e,n j). Consequently for N≤e each visible tame disk contributes q^(N−ceil(N/n)) classes, and for N>e it contributes zero. In particular a tame extension with e prime to p cannot lift a p^s-step with s≥2 past e.

For s=1 the critical slope is also completely explicit. If h=e/(p−1) is integral, set b/α=1+π^h u and divide Φ_p(1+π^h u) by π^e. Its reduction is u^(p−1)+p/π^e, with simple nonzero roots. If this polynomial has no root over the residue field there is no lift past e. Otherwise its p−1 distinct slopes lift by Hensel, and on slope u_* the valuation is e+v_π(u−u_*). This describes the first ramified step in nonsplitting fields too; at s≥2 the critical residual polynomial is inseparable and this simple-slope argument must not be used.
