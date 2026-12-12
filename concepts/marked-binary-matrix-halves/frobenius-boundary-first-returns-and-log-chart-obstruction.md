# Finite-depth Frobenius boundary counts from first returns

The [one-path escape chart](https://github.com/eliottcassidy2000/math/blob/23eb08d63ae5d53a77040721358caf376eeb0d2b/research/absolute_one_path_frobenius_escape_laurent_chart.md) can be finite type when its marked path weight U is allowed to vanish. This note separates an ordinary algebraic endomorphism retaining a boundary as **data** from an endomorphism of a chart with a **fixed divisorial log boundary**. It also counts exact finite-depth boundary points for arbitrary one-variable root sets, extending the [single-prime binomial budget](https://github.com/eliottcassidy2000/math/blob/6fb6a619b4d6b4016ba19434f20adef862998f47/05-knowledge/results/hardy_frobenius_binomial_denominator_depth_20261212.md). Everything here is unconditional.

## First-return formula for a single prime

Take a one-variable Laurent remainder s over an algebraically closed field of characteristic zero. Let R be its finite set of nonzero roots, ignoring multiplicities, and put f(z)=z^p. Define t(a) to be the first positive time with f^(t(a))(a) in R; it can be infinite, and a return to a itself counts. For P_h=1+p+...+p^h and P_h=0 when h<0, the exact number of excluded geometric points when **all** depths 0,...,H must stay on the unit open is
    |R|P_H − Σ_(a∈R, t(a)≤H) P_(H−t(a)).

At level h there are |R|p^h points mapping into R. An old point among them has a uniquely defined *last* prior hit a in R at some depth j<h. Its next hit is at depth h, so h−j=t(a). Conversely every one of the p^(h−t(a)) points mapping to a at depth h−t(a) has exactly this last-prior-hit label. These sets are disjoint. Subtracting them counts the newly excluded points; summing proves the formula. In particular the asymptotic leading factor depends on forward returns inside the original root set, not just its cardinality. This recovers Hardy's nesting and disjointness examples with one root immediately.

## A mixed-prime budget with every coordinate depth allowed

For a rational Laurent polynomial whose nonzero roots are all torsion, their orders form a finite set K, and each occurring order contributes its whole primitive Galois orbit. Let M=Π_p p^{H_p}. Require the unit condition for every power-map index m dividing M, not merely the successive prefixes of one ordering. A primitive root of order n is excluded exactly when n/gcd(n,m)∈K for some m|M. In prime-valuation coordinates, each k∈K gives a box: coordinates over p|M independently range from v_p(k) to v_p(k)+H_p, and all others are fixed at v_p(k). Count the union of those boxes with weight φ(n). This is a finite formula including all overlaps; inclusion-exclusion works over the finitely many root orders. It is a different budget from [selecting one mixed-prime order](https://github.com/eliottcassidy2000/math/blob/8edf8e12dba2924e07e02605ac1b9c668a111155/research/mixed_prime_cyclotomic_denominator_schedule_20261212.md).

For s=(1+z)(1+z+z²) and M=2^a3^b, the exact count is 4·2^a3^b−1. Indeed s has primitive orders 2 and 3; the weighted box counts are (2^{a+1}−1)3^b and 2^a(3^{b+1}−1), and their overlap is (2^a−1)(3^b−1). This mixed-degree example is a model remainder, not asserted to come from a particular tournament.

## A fixed finite log boundary does not repair the generic chart

In the affine escape chart U=−S/M with M a Laurent monomial, an ordinary integral Frobenius lift acts on the torus by X→X^p and is well defined with U allowed to vanish. But on the generic fiber this is not an endomorphism of the torus with the divisorial log structure from {U=0} when S is nonmonomial. A log morphism of divisorial log schemes must send the complement into the complement, so its boundary must contain the pullback support. Stability of any finitely many additional boundary divisors would therefore require that they cover the entire union of the inverse images of S=0.

This union is Zariski dense in the generic torus. Otherwise pick a nonzero Laurent polynomial vanishing on the alleged closed set, and specialize along X_i=z^{b_i} so neither that polynomial nor the nonmonomial remainder loses its distinct terms. This choice avoids finitely many hyperplanes on the integer b's. One nonzero root of the specialized remainder has p^h distinct preimages at depth h. All would be zeros of the fixed nonzero specialized polynomial, impossible. Thus the vanishing boundary can be retained as marked data on one finite type chart, but its fixed divisorial log structure cannot be preserved by this generic power map, even at a single prime. A proper birational replacement with a finite boundary and the same dense torus comparison does not remove this necessary condition on its dense comparison open. No claim is made against correspondences with different source and target boundaries, or against other definitions of shtuka.

In characteristic p the reduced boundary really is invariant: S(X^p)=S(X)^p after reduction of integer coefficients. The prime-local completion with S inverted can therefore use the geometric-series inverse for S(X^p), as in the one-path chart. This is a concrete distinction between retaining a divisor, preserving a log chart, and keeping a formal prime-local lift.

## Replay

```js
const text=console.log;

const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b,phi=n=>{let s=0;for(let a=1;a<=n;a++)s+=gcd(a,n)===1;return s;};
const div=n=>Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
function direct(K,M){return div(K.reduce(lcm,1)*M).filter(n=>div(M).some(m=>K.includes(n/gcd(n,m)))).reduce((s,n)=>s+phi(n),0);}
function one(K,p,H){let z=K.reduce((s,k)=>s+phi(k),0)*(p**(H+1)-1)/(p-1);for(let k of K){for(let h=1,m=p;h<=H;h++,m*=p)if(K.includes(k/gcd(k,m))){z-=phi(k)*(p**(H-h+1)-1)/(p-1);break;}}return z;}
let checks=0;for(const K of [[2],[1],[2,3],[3,5],[1,2,3],[5,9,12]])for(const p of [2,3,5,7])for(let h=0;h<=3;h++){if(direct(K,p**h)!==one(K,p,h))throw Error("one prime");checks++;}
for(let a=0;a<=4;a++)for(let b=0;b<=3;b++){const M=2**a*3**b;if(direct([2,3],M)!==4*M-1)throw Error("order box");checks++;}
text(checks);

```
