# The original depth-three Witt tests at different exponents share one polynomial register

Extends the [one-sector, one-exponent normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md). This computes an exact simultaneous intersection of the original w530030 tests at **one fixed sector and several exponents** 2≤e<p. It is not the intersection of all three sector charts in w516496. The [actual test](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37) and [actual sector matrices](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L15-L37) are used through the cited valuation identification and expansion.

Fix a sector, the common adapted Witt probe coordinates (U_0,U_1,U_2;V_0,V_1,V_2), depth m=2, and characteristic p. Write
```
A=U_0^(p²) U_2,   B=U_1^(2p),   X=A/B,
c_e=binom(e,2)/e²=(e−1)/(2e).
```
Localization at B is only notation; all resultant basis elements below are polynomials. For a U-monomial U_0^a U_1^b U_2^d define two integer keys
```
k=b+2pd,           l=a+pb+p²d.
```
Keep also the vector α of V exponents. A block with these three keys consists of d from d_min to d_max, where
```
d_min=max(0,ceil((pk−l)/p²)),    d_max=floor(k/(2p)),
b=k−2pd,                           a=l−pk+p²d.
```
Ignore empty blocks. With M the monomial at d_min, including its V factors, each block is uniquely M Q(X) for Q a univariate polynomial of degree at most D=d_max−d_min. Its U weight (source degree scaled by p²) is precisely a+pb+p²d=l, constant across a block. The V contribution is Σ p^j α_j. Thus total source weight and adapted-slot weights can be imposed before solving the block, whenever the desired caps are in these adapted coordinates (in particular the original two coordinate caps for the identity and swap sectors). For a different coordinate cap one must still intersect its subspace.

## One-dimensional local vanishing, exactly several exponents

Let w_e be the raw t-order valuation from the cited source crosswalk. Each M has
```
w_e(M)=e l−p k,        w_e(X−c_e)=p².
```
The first equation comes directly from the leading coordinate orders e,(e−1)p,(e−2)p² and zero for V. The second uses the exact valuation (2e−1)p² for A−c_e B and (2e−2)p² for B. Let Z_e be the nonzero residue of t^(−p²)(X−c_e); it is transcendental over the leading variables z,u and the V-residues, since the numerator's first new coefficient is affine with nonzero slope in the independent Witt coordinate u'. Therefore
```
w_e(M Q(X)) = e l−p k + p² ord_(X=c_e) Q.
```
Moreover distinct blocks cannot cancel at their leading order, for this fixed e. The residue for a nonzero block is a nonzero K-scalar times z^l u^k V^α Z_e^j, with j=ord_(X=c_e)Q. Different keys and orders produce distinct monomials in independent variables (rescaling coordinates by nonzero K constants does not alter this). This extends the single-exponent no-cancellation argument without choosing a different expansion of the ambient polynomial for each e.

For raw gates w_e≥G_e (in Lean G_e=p²g_e), set
```
h_e=max(0,ceil((G_e−e l+p k)/p²)).
```
On this block all the gates hold iff Q is divisible by
```
Q_0(X)=product_e (X−c_e)^h_e.
```
Indeed the c_e are distinct (e is nonzero mod p and 1/e distinguishes them). This is an exact common polynomial, not an additivity assumption on ranks of separate filters. The surviving block dimension is max(0,D+1−Σ_e h_e), with basis M Q_0(X)X^j for 0≤j≤D−Σ h_e. Thus summing over admissible k,l,α gives the exact dimension within any compatible degree cut. Written in polynomial coordinates, a factor X−c_e just replaces one B by A−c_e B; the allowed degree D guarantees all original monomials in the block are polynomial.

Example p=5, k=20, l=100, V exponent zero. The three basis monomials are B², AB, A². Gates w_2≥125 and w_3≥225 leave precisely the line spanned by (A−c_2 B)(A−c_3 B); also demanding w_4≥325 kills it. This is an actual common same-sector intersection at three nondegenerate source exponents, not a model with unrelated copies of U.

The [Fano numerator factor budget](https://github.com/eliottcassidy2000/math/commit/812ef5d62cf5d02d6c7a44618af9325d074f1f44) suggested expressing simultaneous named tests as prescribed polynomial factors. The [Gilbreath skyline](https://github.com/eliottcassidy2000/abstract-structures/blob/58adb9b78ab1ce8547322527645b1fb56875bc86/abstract-concepts/gilbreath-all-terminal-caps-last-hole-exact-skyline.md) suggests storing only the repeated breakpoints: here a capacity D and a multiplicity at each c_e. The [marked chart overlap](https://github.com/eliottcassidy2000/abstract-structures/blob/8a33fd70f2780c27e4195e0297bac41efaacd43d/abstract-concepts/witt-carry-generic-inseparable-descent-degree.md) warns that our fixed adapted chart is essential. The omitted e=1 or e≥p and the interaction of different matrices are not settled by this count.

## Addendum: the original e=1 gate belongs to the same register

At e=1 the center is simply the Witt product z_1 z_2. Its zeroth probe value starts at order 1 with residue z. Modulo t the first two higher coordinates are those of V(u,u',...)·z_2=V((u,u',...)·F(z_2)). Their residues are u z^p and a polynomial M_1 affine in u' with coefficient z^(p²). The positive-weight probes cannot change these residues (Witt addition commutes with reduction mod t). Hence w_1(U_1)=w_1(U_2)=0 and the earlier formula w_1(U_2)=(1−2)p² is deliberately not used.

Nevertheless X has order p². The residue Z_1 of X/t^(p²) is M_1 z^(p²)/(u z^p)^(2p), transcendental over the same leading field. The leading coefficient of a base monomial in the block is a nonzero scalar times z^l u^k V^α Z_1^d_min (since M_1=Z_1 (u z^p)^(2p)/z^(p²)). The same independence of the different keys continues to prove no cross-block cancellation. Thus the e=1 condition simply adds the point c_1=0 and exponent
```
h_1=max(0,ceil((G_1−(l−p k+p²d_min))/p²)).
```
The dimension formula with the product Q_0 remains unchanged. In the actual w516496 parameterization, g_1=−Ts, so if T,s≥0 this gate is automatic; the formula is still exact for a standalone positive raw gate G_1. This leaves p-divisible e, repeated residues above p, and the crossing between different sector matrices outside the scope.
