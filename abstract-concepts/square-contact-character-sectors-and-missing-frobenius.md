# All three-contact Frobenius reads can miss the fourth-contact sector

**Atlas intake.** [Three signed square contacts and residue locks](three-square-contacts-residue-coset-placement.md) has the genus-one curve; the [fourth-contact genus card](square-sum-third-contact-rank-and-fourth-contact-genus.md) separates the genus-five full cover from a genus-two quotient. The [spatial-seam card](../matrix-tournament/periodic-seams-coupled-cycle-obstruction.md) asks which sector a proper-register probe loses. Here the missing sector is literally one elliptic factor, and it can change while every proper-contact count is fixed.

## Exact factorization of the finite read

Over a field of characteristic different from two, take distinct parent marks a_1,…,a_m. Normalize and compactify the signed-root curve X: r_i²=x+a_i. The squareclasses are independent by their valuations at the distinct finite roots. Thus the sign group is G=(C₂)^m and the branch points are those m roots and infinity, each of inertia two. Riemann–Hurwitz gives g(X)=1+2^(m−2)(m−3).

For nonempty S let X_S be the double cover y²=∏_{i∈S}(x+a_i), with y=∏_{i∈S}r_i. The relevant sign character is ε↦∏_{i∈S}ε_i and X_S is the quotient by its kernel. For ℓ odd, different from the ground characteristic, the pullback on H¹ with Q_ℓ coefficients identifies H¹(X_S) with the S-character sector of H¹(X). Indeed averaging over the kernel gives its invariants; the full sign-invariant part comes from the rational x-line and is zero in H¹. The distinct sign sectors span. This is the usual [group-idempotent mechanism for Jacobian factors](https://arxiv.org/abs/1702.00484), with explicit involutions here. Over a finite field both sides and every quotient are defined over that field, so the Frobenius numerator factors as the product of those of X_S.

With four parents, the four triple sectors are elliptic and so is the full four-parent sector. All others are genus zero. The genus-five signed-root curve therefore has **five elliptic factors**, not four. Over F_q a direct count makes the loss visible without comparing any Jacobians: letting χ(0)=0, the affine signed count is ∑_x∏_i(1+χ(x+a_i)). Expanding yields the sign sectors. At infinity the full cover has 2^(m−1) rational points, corresponding to the signs of the ratios of roots; the double quotient has 1 or 2 points there according to odd or even degree. Hence the corrected projective point-count deviations from q+1 add exactly. The same holds over every extension field for each *specified* register.

## A fixed-prime witness

Use F₁₉ and the two ordered parent tuples (0,1,3,10) and (0,1,7,2). The zero mark can be lifted to the positive integer 19 without changing the finite-field test. Delete one named parent at a time; the four resulting triple-sector point counts in both cases are (16,24,20,24). Every smaller projective signed read is also the same because it has genus zero. Yet the full four-factor elliptic quotient has 28 points versus 20, and the full signed curves have **32 versus 24** projective points. On the affine x-line, the first has x=6,16 for the joint square predicate, the second only x=4, allowing zero as a square. This is not a rational-point assertion over Q.

For reproducibility:
     
```js
const q=19, mod=x=>(x%q+q)%q, S=new Set(Array.from({length:q},(_,i)=>i*i%q));
const chi=x=>x===0?0:S.has(x)?1:-1;
const X=Array.from({length:q},(_,x)=>x);
function double(a){return 1+(a.length%2===0?1:0)+X.reduce((s,x)=>s+1+chi(a.reduce((t,i)=>mod(t*(x+i)),1)),0)}
function signed(a){return 2**(a.length-1)+X.reduce((s,x)=>s+a.reduce((t,i)=>t*(1+chi(mod(x+i))),1),0)}
const P=[[0,1,3,10],[0,1,7,2]];
const R=P.map(a=>[a.map((_,i)=>double(a.filter((_,j)=>j!==i))),double(a),signed(a)]);
if(JSON.stringify(R)!=='[[[16,24,20,24],28,32],[[16,24,20,24],20,24]]')throw Error('bad example');
```

**Register and limit.** The four triple elliptic reads are not enough even to determine the joint one-prime point count. Add the top sign character, not another repetition of an existing projection. This observes the arithmetic action on a concrete finite-level family; it does not identify it with the Frobenius of an absolute shtuka or decide any rational rank. The next check is whether larger ordered contact families can hide precisely the top factor while agreeing on *full* proper L-polynomials, not just one-prime traces.
