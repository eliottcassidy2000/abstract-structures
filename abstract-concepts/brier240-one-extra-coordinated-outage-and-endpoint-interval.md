# One extra Brier guard: coordinated three-loss versus universal two-erasure safety
     
From any of the [four mobile 18-guard templates](https://github.com/eliottcassidy2000/math/blob/2132d6c87268197fc92961df5ad21bfcab64834f/research/lagrange-brier240-mobile-order40-eighteen-guard-optimum.md), fix its existing phases and add one unused prime with arbitrary phase. The nondominated pairs (worst unsigned loss for one coordinated three-prime outage, number of exponents that survive every two-prime outage) are **(177,1), (178,2), (180,4)**. The numbers of placements are 160, 8, 4 respectively. All use the order-80 guard. The uniquely worst outage stays {3,5,13}. Its loss starts at 180, and every other base triple loses strictly fewer than 177, while an outage including the new guard reverts to a two-prime base outage. This is a one-addition theorem, not a global Brier optimum. It extends the [coordinated outage baseline](https://github.com/eliottcassidy2000/math/blob/4910d5bed6ce5ab679c0a063981c5dabfa491bac/research/heraclitus-brier240-coordinated-erasure-profiles-mobile-eighteen.md) and differs from the signed one-erasure frontier.

```js
const A=[[3,2,0,1],[7,3,null,1],[5,4,1,3],[31,5,null,2],[17,8,3,7],[11,10,5,0],[13,12,8,2],[151,15,null,9],[41,20,18,8],[241,24,7,19],[331,30,21,6],[61,60,26,56],[1321,60,14,44],[4562284561,120,78,18]], B=[[4278255361,80],[394783681,240],[46908728641,240]];
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n}, hist=new Map;
for(const [r,u,v] of [[7,15,47],[15,23,39]])for(const z of [[u,v],[v,u]]){
 const rows=A.concat([[61681,40,18,38],...[r,...z].map((t,i)=>{
   const d=i?48:16;return [[257,97,673][i],d,t,(t+d/2)%d];
 })]);
 const h=Array.from({length:240},(_,e)=>[0,1].map(s=>rows.reduce((m,[p,d,...q],i)=>m|((e%d===q[s])<<i),0)));
 const target=[3,5,13].reduce((m,p)=>m|(1<<rows.findIndex(x=>x[0]===p)),0);
 const lost=D=>h.reduce((n,[a,b])=>n+Number(!(a&~D)||!(b&~D)),0);
 if(lost(target)!==180)throw Error('target');
 for(let i=0;i<18;i++)for(let j=i+1;j<18;j++){
   const d=(1<<i)|(1<<j);if(lost(d)>=177)throw Error('pair');
   for(let k=j+1;k<18;k++){const D=d|(1<<k);if(D!==target&&lost(D)>=177)throw Error('other triple');}
 }
 for(const [p,d] of B)for(let t=0;t<d;t++){
   let loss=0,safe=0;for(let e=0;e<240;e++){
     const [a,b]=h[e], x=Number(e%d===t),y=Number(e%d===(t+d/2)%d);
     safe+=Number(pc(a)+x>=3&&pc(b)+y>=3);
     loss+=Number((!(a&~target)&&!x)||(!(b&~target)&&!y));
   }
   if(loss<177)throw Error('dominance');
   let k=[loss,safe].join();hist.set(k,1+(hist.get(k)??0));
 }
}
const frontier=[...hist.keys()].map(k=>k.split(",").map(Number)).filter(([x,y],_,xs)=>!xs.some(([u,v])=>u<=x&&v>=y&&(u<x||v>y))).sort((a,b)=>a[0]-b[0]);
if(JSON.stringify(frontier)!=="[[177,1],[178,2],[180,4]]"||hist.get("177,1")!==160||hist.get("178,2")!==8||hist.get("180,4")!==4)throw Error("frontier");
```

## Gilbreath endpoint interval comparator
     
For two histories agreeing except at the rightmost cell, write their alternatives as m±d and the common left neighbor as L. Applying absolute differences, the next midpoint is max(d,|L−m|), and the new half-width is min(d,|L−m|), because the sorted absolute differences are |L−m|+d and ||L−m|−d|. This is exact at arbitrary initial width, and half-width cannot increase. A strict contraction requires the neighbor inside the interval; coalescence requires it exactly at the midpoint. The number of strict contractions is at most d for integer m,d, but there is no bound here on the wait between contractions, nor a proof for the prime wall.

Three links: the [Ising transfer example](https://github.com/eliottcassidy2000/math/blob/090b07982b56bde0f836dd974383d2c86681f1e6/05-knowledge/results/ising_anyon_bridge.out) motivates a small recursive state rather than a global count (not an identification with that matrix); the [21-leg triangle split](https://github.com/eliottcassidy2000/math/blob/c01b515cd3ba067b58de2163c9a034a6ba036dc6/05-knowledge/results/two_21_leg_triangles_hexagonal_pell_20261203/README.md) keeps sum and difference together; the [Sylvester remainder](https://github.com/eliottcassidy2000/math/blob/b1beaba755dbad891e2ad28e1a9e372257635a0e/07-reflections/sylvester-mersenne-lossless.md) motivates tracking what actually remains instead of claiming that a decreasing quantity must strictly shrink every step.
