# Four-hole octic Gilbreath: bracketing the best quartic capacity constant

The [signed quartic width fence](https://github.com/eliottcassidy2000/math/blob/671e61c0d0c1639c530ec46dd30e640d55bb36ca/research/gilbreath-octic-signed-quartic-uniform-width-fence.md) uses box − lone = full − 2 flips, tested against a quartic q, to charge its signed value on the box against the full-bank sum of |q|. The [finite fractional witnesses](https://github.com/eliottcassidy2000/math/blob/23d5cf61bc5d5b43b56812d9a3f5aa23251ada6f/research/gilbreath-octic-million-width-signed-quartic-capacity.md) show where that convex relaxation fails at the current finite frontier. There is also a quantitative limit on what *any quartic bank* can accomplish in the asymptotic concentrated-box model.

Let R(t) = sup |q(t)| / E|q| over nonzero real polynomials of degree at most 4, where E denotes uniform probability on [−1,1]. For the universal leading constant C = 8 inf R(t) in this continuum test,
    
    424/25 = 16.96 ≤ C ≤ 17.1 = 171/10.

## Lower bound: four explicit quartics

Reflect to t ≥ 0, scale the input by 192, and take monic quartics with the following roots. Center intervals are in units 1/400 of the original unscaled t.

| Center interval numerators | Roots on [−192,192] |
|---|---|
| [0,104] | −166, −94, 156, 188 |
| [104,105] | −166, −93, 160, 190 |
| [105,257] | −186, −154, −82, 165 |
| [257,400] | −191, −163, −91, 8 |

In each interval, log |q| is concave because there are no roots inside it. Its minimum is at an endpoint. Exact integration by splitting at the roots shows the smaller endpoint gives |q(t)| / E|q| ≥ 53/25. Multiply by the positive box mass 8xz.

Consequently a physical frozen four-hole octic realization with b=P/8 and x+z=o(b) obeys b ≥ (16.96−o(1))xz. For the transfer, normalize the chosen quartic to value 1 at the box center. Only four polynomial families occur, with uniformly bounded derivatives; the centered box has vanishing first centered moment, so its error is O(xz·((x+z+1)/b)²). The signed lone correction is O(x+z+1)=o(b), and the absolute-value Riemann error is O(1). The first-moment fence gives xz=O(b). Along subsequences where b/xz is bounded one can divide the o(b) term by xz; along the others the claimed lower bound is automatic. This does not assert a smaller-width exclusion or an actual distinct-flip construction.

## Upper bound: one continuous fractional box witness

At t=21/80, partition [−1,1] into 28 equal slabs. A signed function f, constant on each slab and bounded by 1 in absolute value, has
     
    E[f(s)s^k] = (80/171)(21/80)^k,  k=0,1,2,3,4.

The rational witness uses the listed weights divided by 10^8, except for five pivot slabs numbered 1,4,7,24,26. Replace those weights with the solution to the five remaining linear equations. Integer determinant replay below verifies the denominators and strict bounds for those five values. This implies for *every* quartic q, (80/171)|q(21/80)| = |E[f q]| ≤ E|q|, so C≤17.1. This upper bound is for this particular proof mechanism in the continuum, not an upper width bound or fractional solution for the original finite bank.

## Exact replay

```js

const abs=x=>x<0n?-x:x;
function poly(roots){return roots.reduce((p,r)=>[0n,...p].map((c,i)=>c-r*(p[i]??0n)),[1n])}
function det(M){if(M.length===1)return M[0][0];return M[0].reduce((s,p,i)=>s+(-1n)**BigInt(i)*p*det(M.slice(1).map(r=>r.filter((_,j)=>j!==i))),0n)}
// Lower bound on the best pointwise ratio.
for(const [lo,hi,roots0] of [[0,104,[-166,-94,156,188]],[104,105,[-166,-93,160,190]],[105,257,[-186,-154,-82,165]],[257,400,[-191,-163,-91,8]]]){
 const roots=roots0.map(BigInt),p=poly(roots);
 if(roots.some(r=>r*400n>=192n*BigInt(lo)&&r*400n<=192n*BigInt(hi)))throw Error("root inside chosen center interval");
 const primitive=x=>p.reduce((s,v,k)=>s+60n*v*x**BigInt(k+1)/BigInt(k+1),0n);
 const limits=[-192n,...roots,192n];
 const area=limits.slice(1).reduce((s,r,i)=>s+abs(primitive(r)-primitive(limits[i])),0n);
 for(const j of [lo,hi]){
  const q=roots.reduce((s,r)=>s*(192n*BigInt(j)-400n*r),1n);
  if(25n*384n*60n*abs(q)<53n*area*400n**4n)throw Error("endpoint");
 }
}
// A dual obstruction at center t=21/80.
const N=28n,D=100000000n,U=120n*N**5n,V=171n*80n**4n;
const bins=Array.from({length:Number(N)},(_,i)=>Array.from({length:5},(_,k)=>{
 const r=BigInt(k+1),l=-N+2n*BigInt(i);
 return U*((l+2n)**r-l**r)/(2n*r*N**r);
}));
const I=[1,4,7,24,26];
const A=Array.from({length:5},(_,k)=>I.map(i=>bins[i][k]));
const Y=A.map((_,k)=>U*D*(80n*21n**BigInt(k)*80n**BigInt(4-k))
    -V*bins.reduce((s,b,i)=>s+(I.includes(i)?0n:[99997204n,83368068n,-92019233n,-99538071n,-99762534n,-99277160n,-91608416n,18005710n,97837085n,99975769n,99999751n,99999997n,100000000n,100000000n,100000000n,100000000n,100000000n,100000000n,100000000n,100000000n,100000000n,100000000n,99999997n,99999571n,99918760n,83178900n,-90202483n,-99931392n][i]*b[k]),0n));
const den=V*D*det(A);
if(!den||I.some((_,j)=>abs(det(A.map((r,i)=>r.map((z,k)=>j===k?Y[i]:z))))>=abs(den)))throw Error("fractional dual obstruction");
```
