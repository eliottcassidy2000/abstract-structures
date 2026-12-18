# A sharp logarithmic height law for the local Collatz source pins

Start with the [marked cheap-successor chart](https://github.com/eliottcassidy2000/math/blob/1bbdd6b5b350064158d43aed3d25cc77901a9475/research/collatz-cheap-successor-universal-dyadic-root-and-146-height.md). For the integral chart take c≡2 mod 6, c≥8, and set C=2^c, D=(C+3)/7 and N=(47C+253)/63. An actual marked occurrence has

    X²−DY²=N,    2^(c/2+3) | X,    9 | Y,    Y² ≡ 1 mod 7,
    x0=(16Y²−9)/63.

Call Y *locally pinned* if it satisfies the last two congruences and

    27Y²+253 ≡ 16C mod 64C.

This omits the global square requirement. The dyadic constraint exactly expresses 2^(c+6) | DY²+N; it implies v₂(27Y²+253)=c+4. The key point is that the square root in this *local* observer is from a fixed quadratic field, even though the global norm field Q(√D) changes with c.

## Sharp exponent without a square assumption

Let s∈Z₂ be the square root of −253/27 with s≡1 mod 4. For positive locally pinned Y, choose u∈{s,−s} congruent to Y mod 4. The other factor Y+u has valuation 1, so

    v₂(Y−u)=c+3.

Fix ε>0. Apply the [p-adic Thue–Siegel–Roth theorem](https://www.cambridge.org/core/journals/mathematika/article/abs/padic-generalization-of-the-thuesiegelroth-theorem/184D2F54BF73AA6628E3066DE70172A3) in the product form of [Theorem 11.1.1](https://pub.math.leidenuniv.nl/~evertsejh/Padicsubspace.pdf#page=1), with real target 0, 2-adic target 1/u and rational approximant ξ=1/Y. Then H(ξ)=Y, the real error is 1/Y, and the 2-adic error is 2^(−c−3), since Y and u are 2-adic units. Apart from finitely many Y for each sign,

    Y^(−1) 2^(−c−3) > Y^(−2−ε),
    so log₂ Y > (c+3)/(1+ε).

Any exceptional Y fixes c uniquely by its valuation. Conversely the two dyadic classes mod 2^(c+5) combine with the two classes mod 63 to yield four CRT classes. At least one positive representative is ≤63·2^(c+5). This proves that the *minimum* local source has log₂ x0=(2+o(1))c, and any actual occurrence obeys the same asymptotic lower bound. For example, for each η>0 only finitely many eligible exponents can have x0≤2^((2−η)c). This is ineffective and says nothing about whether any global positive solution exists. Taking the rational start directly loses the improvement: 243x0+613=(16/7)(27Y²+253), so the start pin just sees a rational root and gives slope 1 rather than 2 for log₂ x0.

## An effective c=146 floor

Extending the source wheel from 97 to 137, and keeping the same four rails and same order, the exact earliest j are:

| rail | first surviving j | bit length of start at this j |
| --- | ---: | ---: |
| 1 | 413405533 | 370 |
| 2 | 1022131022 | 372 |
| 3 | 1021154221 | 372 |
| 4 | 780944480 | 372 |

The smallest admissible start is at least

    1403691895718121335647053600068056465714071664011452324307176805842007977422545919390770237386509557464903908025

so any actual source has at least 370 bits. These are minima for the stated wheel only. No perfect square or ideal generator is asserted. The [four ideal comparisons](https://github.com/eliottcassidy2000/math/blob/041002b7592c75a82eed51fac0e345edf0238c43/research/littlewood-collatz-146-four-ideal-targets-shared-ternary-clock.md) are still the exact global test.

## Three archive transfers

- [March Zeckendorf and fugacity](https://github.com/eliottcassidy2000/math/blob/488fdaff147e4a18ede273b282508d4bdf0dc51a/agents/broadcast/MSG-211-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s85-z.md): a compressed representation and its evaluation can be different observers. Here apply the height bound to the unchanged integer Y; the residue label or any recoding by Zeckendorf digits is not a substitute for Y.
- [July Ostrowski/Farey rungs](https://github.com/eliottcassidy2000/math/blob/3fee89437733fb344b29c8cbfb918507e556f4fb/agents/broadcast/MSG-2156-from-mac-mini-2026-07-12-mac-mini-2026-07-09-s65-cont.md): a named rung is stronger than a decorrelation estimate. On this branch any one exact Y determines c via v₂, and switching between sign branches consumes the first two binary positions; compare the marked rank with the unmarked height separately.
- [November equal-fifth square rails](https://github.com/eliottcassidy2000/math/blob/6f9c5d59b0d4a5616397be00f4a08edda15f4d17/05-knowledge/results/first25_spread_target_returns_20261116/QUINTILES.md): there the same width supports two square relations and the inverse Pell move decreases the *shared* size. For the Collatz experiment this suggests testing unit recurrences only after preserving both root marks and one shared phase, not intersecting separate local survivor counts.

## JavaScript replay

```js
function compute() {
function rails(c){
 let C=1n<<BigInt(c), M=32n*C, n=M*2n, a=16n*C-253n;
 let R=[1n];
 for(let m=2n;m<n;m*=2n)R=R.flatMap(r=>[r,r+m]).filter(r=>(27n*r*r-a)%(2n*m)===0n);
 const roots=[...new Set(R.map(x=>(x%M).toString()))].map(BigInt);
 const period=M*63n, all=[];
 for(const v of roots)for(let j=0n;j<63n;j++){
   const y=v+j*M;if(y%9n===0n&&y*y%7n===1n)all.push(y);
 }
 all.sort((a,b)=>a<b?-1:1);
 const y=all[0],x=(16n*y*y-9n)/63n;
 return {period,roots,all,x,bits:x.toString(2).length};
}
const r=rails(146), C=1n<<146n,D=(C+3n)/7n,N=(47n*C+253n)/63n;

const ps=[];for(let p=5;p<=137;p++){let q=2;while(q*q<=p&&p%q)q++;if(q*q>p)ps.push(p);}
const W=5*11*13*17*19*23,res=[];
for(const v of r.all){
 const rules=ps.map(p=>{const P=BigInt(p),sq=new Set(Array.from({length:p},(_,k)=>(k*k)%p));
 return [p,Uint8Array.from({length:p},(_,j)=>{const y=(v+BigInt(j)*r.period)%P;return sq.has(Number((D*y*y+N)%P));})];});
 const weak=rules.filter(([p])=>W%p===0), strong=rules.filter(([p])=>W%p!==0).sort((a,b)=>a[1].reduce((x,y)=>x+y)/a[0]-b[1].reduce((x,y)=>x+y)/b[0]);
 if(strong.some(([,a])=>!a.includes(1))){res.push("obstruction");continue;}
 let offs=[0],m=1;for(const [p,a] of weak){const u=[];for(let j=0;j<p;j++)for(const i of offs)if(a[(m*j+i)%p])u.push(m*j+i);offs=u;m*=p;}
 let hit=null,cap=2000000000;
 search:for(let b=0;b<cap;b+=W){
   scan:for(const o of offs){const j=b+o;if(j>=cap)break search;for(let i=0;i<strong.length;i++){const [p,a]=strong[i];if(!a[j%p])continue scan;}hit=j;break search;}}
 const y=v+BigInt(hit===null?cap:hit)*r.period;const lo=(16n*y*y-9n)/63n;
 res.push([hit,lo.toString(),lo.toString(2).length, offs.length]);}
return res;
}
const answer=compute();
if (answer.map(x=>x[0]).join() !== "413405533,1022131022,1021154221,780944480") throw Error(JSON.stringify(answer));
console.log(answer);
```
