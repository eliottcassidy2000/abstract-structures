# Floating the wheel changes one rectangle obstruction to two

[Euclid’s floating-wheel result](https://github.com/eliottcassidy2000/math/blob/7e0c4d8a1d5cdae5a86c6f4156b42adbec52ec0f/research/euclid-gilbreath-crown-floating-wheel-guard-ceiling.md) gives 98/99 guard coverage through 23, not 99/99. Its large mask comparison can be replaced by **two scalar identities on a 3×2 strip**. One identity never suffices: even imposing all six prime identities on any single rectangle admits a fully covering completion when other equations are ignored.

For each corner let its domain consist of the safe root tuples modulo (7,11,13,17,19,23) that cover all eleven holes after the forced (2,3,5) wheel. The nine exact domain sizes are (4,3,5,1,4,6,1,21,33). Write r_ij[p] for a root residue, using one-based indexing.

1. Modulo 17, the top-left 2×2 rectangle with rows **1,3** and columns **1,2** forces r_32[17]=5, since r_11[17]=9, r_12[17]=5 and r_31[17]=9. In its local full-coverage domain this restricts r_32[13] to {2,3}.
2. Modulo 13, the rectangle with rows **2,3** and the same columns forces r_32[13]=r_22[13]−3, as r_21[13]=4 and r_31[13]=1. Since r_22[13] is 2 or 4, the result is 12 or 1. This contradicts the first restriction.

The strip uses six corners, the minimum possible support for two distinct rectangles. There are exactly three two-equation certificates among all 54 scalar equations: use (rows 2,3; cols 1,2; mod 13) together with one of (rows 1,3; cols 1,2; mod 11), (rows 1,3; cols 1,2; mod 17), or (rows 1,3; cols 2,3; mod 17). For the mod-11 alternative, r_11[11]∈{4,7}, while r_12[11]=r_31[11]=7; hence r_32[11]∈{10,7}. Its domain excludes 10 and then forces r_32[13]∈{2,3} again. The published 98-site witness satisfies both checks, so the two-check relaxation is sharp.

The shared corner carries a joint six-prime residue tuple; projecting it separately into the two equations loses the contradiction. Compare the [June transfer atlas](https://github.com/eliottcassidy2000/math/blob/7506846fccecda5c0d9fc19d8c24b85fd3110ba3/05-knowledge/results/tournament_gap_transfer_exponent_s615.out) retaining forbidden completion channels, the [September quadratic braid](https://github.com/eliottcassidy2000/math/blob/43199d0d6381f9add1305ccd36431b05997fa863/05-knowledge/results/arithmetic_braids_20260917_geometry.md) retaining the chosen cycle trace, and the [October boundary stack](https://github.com/eliottcassidy2000/math/blob/6f34cc9e5c627d3128a1b98e39e46fbccaa7df53/05-knowledge/results/normseven_boundary_20261025/STACK_GLUE.md) retaining the gluing isomorphism. These are comparisons of what a projection forgets, not assertions that the objects are equivalent. Guard coverage does not establish simultaneous consecutive-prime realizations or Gilbreath.

## Exact replay

```js
const A=[[0,6,10,22,28],[0,6,10,18,28],[0,6,18,22,28]],
B=[[28,36,46,52,60,66,78],[28,40,42,52,60,66,78],[28,40,46,52,60,66,78]];
const T=A.flatMap(a=>B.map(b=>[...new Set([...a,...b])]));
const E=T.map(t=>Array.from({length:40},(_,j)=>2*j).filter(o=>!t.includes(o)&&[3,5].every(p=>(1+o)%p)));
const P=[7,11,13,17,19,23],all=(1n<<99n)-1n;
const pop=x=>{let n=0;while(x){x&=x-1n;n++;}return n;};
const D=T.map((t,k)=>{let run=[];
const V=P.map(p=>Array.from({length:p},(_,r)=>r).filter(r=>t.every(o=>(r+o)%p)).map(r=>[r,E[k].reduce((m,x,i)=>(x+r)%p?m:m|(1<<i),0)]));
const go=(j,rs,m)=>{if(j===6){if(m===2047)run.push(rs);return}for(const [r,x] of V[j])go(j+1,[...rs,r],m|x);};go(0,[],0);return run;});
const rect=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)rect.push([3*i+a,3*i+b,3*j+a,3*j+b]);
const proj=D.map(d=>P.map((_,j)=>[...new Set(d.map(v=>v[j]))]));
const unary=[];for(const x of rect)P.forEach((p,j)=>{const [a,b,c,d]=x.map(k=>proj[k][j]);const L=new Set(a.flatMap(i=>d.map(y=>(i+y)%p))),R=new Set(b.flatMap(i=>c.map(y=>(i+y)%p)));if(![...L].some(r=>R.has(r)))unary.push([x,p,[...L],[...R],[a,b,c,d]]);});
const full=[];for(const [a,b,c,d] of rect){let left=new Set(D[a].flatMap(x=>D[d].map(y=>P.map((p,j)=>(x[j]+y[j])%p).join())));if(!D[b].some(x=>D[c].some(y=>left.has(P.map((p,j)=>(x[j]+y[j])%p).join()))))full.push([a,b,c,d]);}
const R=rect;
function search(spec){const tests=spec.map(([i,j])=>[R[i],j]),counts=Array(9).fill(0);tests.forEach(([r])=>r.forEach(k=>counts[k]++));const order=counts.map((_,i)=>i).filter(i=>counts[i]).sort((i,j)=>D[i].length-D[j].length || counts[j]-counts[i]);
const a=Array(9),last=order.map((k,i)=>tests.filter(([r])=>Math.max(...r.map(x=>order.indexOf(x)))===i));
function rec(i){if(i===order.length)return a.slice();let k=order[i];for(const x of D[k]){a[k]=x;if(last[i].every(([[u,v,w,y],q])=>(q===-1?P.map((_,j)=>j):[q]).every(j=>(a[u][j]-a[v][j]-a[w][j]+a[y][j])%P[j]===0))){const t=rec(i+1);if(t)return t;}}return null;}
return rec(0);}
const pairs=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(!search([[i,-1],[j,-1]]))pairs.push([i,j]);
const single=[];if(pairs.length)for(const [i,j] of pairs)for(let p=0;p<6;p++)for(let q=0;q<6;q++)if(!search([[i,p],[j,q]]))single.push([i,j,P[p],P[q]]);

if (unary.length || full.length || JSON.stringify(single)!=="[[3,6,11,13],[3,6,17,13],[5,6,17,13]]") throw Error("certificate census");
console.log(D.map(d=>d.length), pairs, single);
```
