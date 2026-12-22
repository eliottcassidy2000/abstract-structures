# Third intrinsic depth: exact disjoint seven-cycle prime and root minimum

**Exact within the rank-seven, three-clock, pairwise-coprime, disjoint nonblind ordinary-cycle subclass at polygon size q=2.** This sharpens [the seven-cycle third-depth witness and prime price](https://github.com/eliottcassidy2000/absolute-shtuka/blob/243e9e64974fff1a43f4a20ce9e99a256808d346/research/heraclitus-project03-seven-cycle-sharp-third-depth-and-prime-price.md) and uses [the incidence-polytope determinant bound](https://github.com/eliottcassidy2000/abstract-structures/blob/4c007674b102d46b9c9030ff0535e75019a812be/abstract-concepts/project03-cycle-minor-polytope-and-sharp-disjoint-three-cycle-prime.md).

The exact smallest prime is
```
P = 182059122744415104337
m = 3373232153, n = 3373232157, h = 8
P = 1 + 16mn.
```
The exact smallest physical root count in this subclass is 6,746,464,304 (excluding the two polygon pivots). This is symbolic allocation, not a materialized billion-row matrix.

## Lower bound and finite exclusion

For seven disjoint cycles with half-lengths l_i, B=sum l_i<=m-1, where m is the smaller first-shore count, a cyclic p^3 factor requires p^3<=prod l_i<=((m-1)/7)^7. Residual rank requires h>=8. The previous prime price p>(2h*49)^7 implies h=8 for p<=P, because (2*9*49)^7>P. If p-1 is a multiple of 16mn with multiplier >=2, the identical derivation with effective polygon parameter doubled gives p>(32*49)^7>P. Thus p=1+16mn, m<n odd and coprime (both coprime to h).

For m<=3373232129 the necessary inequality (1+16m(m+2))^3*7^7 <= (m-1)^7 fails: the ratio (m-1)^7/(1+16m(m+2))^3 strictly increases for m>1. Its log derivative is 7/(m-1)-96(m+1)/(1+16m(m+2)); positivity follows by expanding. The finite loop below exhausts all smaller candidate primes and excludes exactly ten pairs by the Fermat base-two test. No unproved primality assumption is made.

## Attainment: *mixed* rather than uniform radix

Take the six chain rows b_i e_i-e_(i+1) with
```
b = (481888605,481892228,481883370,481882392,481890820,481883943)
c = (-1557692,-27861443,-109870241,-4950001,-67494482,-124139140,481910794).
```
The seventh row is c. Its determinant is the mixed-radix expression c_0+b_0(c_1+b_1(...+b_5 c_6))=P^3. The first six rows on the last six columns have determinant 1, hence the Smith form is (1,1,1,1,1,1,P^3). The final positive mass is 481910794 and negative mass 335872999: the seventh half-length is the former. The other six half-lengths are b_i. Their sum is B=3373232152=m-1. This saturates the nonblind smaller shore. It also attains the AM-GM integer ceiling ceil(7 P^(3/7))=B, so no fixture at any larger prime in this subclass needs fewer roots.

The literal signed-row-to-cycle allocation is the previous CRT construction: on disjoint consecutive blocks of the two first shores, use alternately the positive and negative third labels according to the signed counts, fill unused traversals with the blind third label, and read distinct CRT addresses modulo mnh. Each nonblind first/second block has length at least two, so its alternating edges are distinct and no polygon pivot occurs. All first and second shore labels are nonzero. The clocks' strides are (p-1)/m,(p-1)/n,(p-1)/8.

## Exact replay

```js
const P=182059122744415104337n,m=3373232153n,n=3373232157n;
function pow(a,b,M){let x=1n;while(b){if(b&1n)x=x*a%M;a=a*a%M;b>>=1n}return x}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function prime(p){if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true}
const fs=[2n,47791n,70583n,3n,17n,22047269n];
if(47791n*70583n!==m||9n*17n*22047269n!==n||fs.some(f=>!prime(f))||gcd(m,n)!==1n||P!==16n*m*n+1n)throw Error("factorization");
if(pow(11n,P-1n,P)!==1n||fs.some(f=>pow(11n,(P-1n)/f,P)===1n))throw Error("order");
if(P>=882n**7n||P>=1568n**7n)throw Error("price");
let L=3373232129n;
if((16n*L*(L+2n)+1n)**3n*7n**7n<=(L-1n)**7n)throw Error("lower");
let checked=0;
for(let u=L;16n*u*(u+2n)+1n<P;u+=2n){
 for(let v=u+2n;16n*u*v+1n<P;v+=2n){
  let p=16n*u*v+1n;
  if(gcd(u,v)!==1n||p**3n*7n**7n>(u-1n)**7n)continue;
  if(pow(2n,p-1n,p)===1n)throw Error("unexcluded");
  checked++;
 }
}
if(checked!==10)throw Error("census");
let b=[481888605n,481892228n,481883370n,481882392n,481890820n,481883943n];
let c=[-1557692n,-27861443n,-109870241n,-4950001n,-67494482n,-124139140n,481910794n];
let D=c[6];for(let i=5;i>=0;i--)D=D*b[i]+c[i];
let B=b.reduce((x,y)=>x+y,0n)+c[6];
if(D!==P**3n||-c.slice(0,6).reduce((x,y)=>x+y,0n)>c[6]||B!==m-1n||B**7n<P**3n*7n**7n||(B-1n)**7n>=P**3n*7n**7n)throw Error("attainment");
```

## Three historical lenses, concrete transfers

- [June eta powers and Type II matroid support gate](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/eta-powers-type-II-and-matroid-support-gates.md): scalar bounds can be feasible without an actual support object. Here the AM-GM ceiling alone does not realize the signed cycles; the explicit mixed radix and CRT allocation do.
- [August q1 gauge forced bridge](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-endpoint-role-q1-gauge-collapses-the-forced-bridge-codex-20260815.md): one named bridge kills every tree term if quotient labels collapse. The six forced unit pivots here instead certify the exact full-length Smith factor; determinant alone would not distinguish three independent order-p factors.
- [August Russell cubic seed density cocycle](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/jc2-russell-cubic-seed-quotient-density-cocycle-scout-20260823.md): unit graded elimination can hide a remaining determinant debt. In the mixed-radix fixture the terminal row explicitly pays that debt; the determinant is computed before interpreting the quotient. This is a linear model analogy, not a Keller theorem.

This does not settle overlapping-cycle minima, arbitrary clock counts, or global shtuka reconstruction.
