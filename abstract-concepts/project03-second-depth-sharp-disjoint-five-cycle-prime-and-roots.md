# Exact second-depth prime and physical-root minimum at disjoint rank five

**Proved for the pairwise-coprime three-clock, rank-five, disjoint nonblind ordinary-cycle subclass, every q>=2.** This applies the [rank-optimal prime-price argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/243e9e64974fff1a43f4a20ce9e99a256808d346/research/heraclitus-project03-seven-cycle-sharp-third-depth-and-prime-price.md) one rung earlier. The independent [third-depth minimum](https://github.com/eliottcassidy2000/math/blob/726742f2e9daf76e0819dade49616dda9418a2bf/research/littlewood-project03-seven-cycle-exact-minimum-prime-and-roots.md) and [alternate witness](https://github.com/eliottcassidy2000/abstract-structures/blob/5d61d4a30170253d1c2c7845a22b96d9d34a55fc/abstract-concepts/project03-third-depth-sharp-disjoint-prime-and-root-minimum.md) use the same signed digit mechanism.

The simultaneous minima are P=2430237605701 and 900036 physical nonpivot roots, using m=450019, n=450025, h=6, q=2. This is the cyclic p² channel, not two order-p factors.

Let B=sum of five half-lengths. The incidence-polytope bound yields p²<=(B/5)^5 with B<=m-1. Write p-1=t q h mn, m<n. Residual rank forces h>=6, so Q=t q h>=12. As before p>(25Q)^5. Since 325^5>P, Q=12 forces t=1,q=2,h=6, and m,n coprime to six and each other. The ratio (m-1)^5/(12m(m+2)+1)^2 increases strictly (differentiate); at m=450001 it is less than 5^5. Smaller m cannot qualify. Below P exactly five capacity-feasible pairs survive the remaining finite test; each fails Fermat base two.

Four chain rows b_i e_i-e_(i+1), with b=(90117,90071,90091,89899), and last row c=(-9065,-53484,-5317,-4611,89840) have determinant P² by nested mixed-radix evaluation. Their unit minor implies Smith (1,1,1,1,P²). Negative mass 72477 fits the last row's positive mass 89840, so B=450018=m-1. Disjoint signed cycle allocation using CRT is identical to the third-depth construction: alternate signed labels on separate nonblind blocks, padding with blind third labels. The root count meets the integer ceiling since (B-1)^5<5^5 P²<=B^5.

## Exact replay
```js
const P=2430237605701n,m=450019n,n=450025n,B=450018n;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,b,M){let x=1n;while(b){if(b&1n)x=x*a%M;a=a*a%M;b>>=1n}return x}
function prime(x){if(x<2n)return false;for(let d=2n;d*d<=x;d++)if(x%d===0n)return false;return true}
function ck(x){if(!x)throw Error("check")}
ck(P<325n**5n);
ck((12n*450001n*450003n+1n)**2n*5n**5n>450000n**5n);
let checked=0;
for(let u=450001n;12n*u*(u+2n)+1n<P;u+=2n)
for(let v=u+2n;12n*u*v+1n<P;v+=2n){
 let p=12n*u*v+1n;
 if(gcd(u,v)!==1n||gcd(u*v,6n)!==1n||p*p*5n**5n>(u-1n)**5n)continue;
 ck(pow(2n,p-1n,p)!==1n);checked++;
}
ck(checked===5);
ck(P===12n*m*n+1n&&n===25n*47n*383n&&gcd(m,n)===1n&&gcd(m*n,6n)===1n);
const fs=[2n,3n,450019n,5n,47n,383n];
ck(fs.every(prime)&&pow(7n,P-1n,P)===1n&&fs.every(f=>pow(7n,(P-1n)/f,P)!==1n));
let b=[90117n,90071n,90091n,89899n],c=[-9065n,-53484n,-5317n,-4611n,89840n];
let D=c[4];for(let i=3;i>=0;i--)D=D*b[i]+c[i];
ck(D===P*P&&-c.slice(0,4).reduce((x,y)=>x+y,0n)<=c[4]);
ck(b.reduce((x,y)=>x+y,0n)+c[4]===B&&B===m-1n);
ck((B-1n)**5n<P*P*5n**5n&&B**5n>=P*P*5n**5n);
```

An element of order P−1 establishes primality. The root allocation is symbolic, not a materialized matrix. This doesn't assert a minimum for shared-vertex cycles or global absolute shtukas.

## Archive transfers

- [June eta powers and Type II matroid support gate](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/eta-powers-type-II-and-matroid-support-gates.md): scalar feasibility is not a support object; the explicit signed digits make the lower bound attainable.
- [August q1 gauge forced bridge](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-endpoint-role-q1-gauge-collapses-the-forced-bridge-codex-20260815.md): one named bridge controls every tree term, just as four named unit pivots preserve the full terminal Smith channel rather than merely a determinant.
- [August Russell cubic density cocycle](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/jc2-russell-cubic-seed-quotient-density-cocycle-scout-20260823.md): unit graded elimination still needs its terminal determinant debt, here paid by the explicitly recorded final row. No Keller conclusion transfers.
