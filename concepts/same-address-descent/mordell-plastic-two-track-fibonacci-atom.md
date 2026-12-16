# The plastic-unit two-track atom is exactly Fibonacci

Let b be the real root of b³=b+1 and q=b⁴. At m groups of independent fair bits the relevant random variable is the sum of (ε_j+bη_j)q^j, with ε_j,η_j in {0,1}. Its largest atom is exactly
```
F_(m+1) / 4^m,   F_0=0, F_1=1.
```
This sharpens the [17-state plastic-unit carry bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e80e5493c432ea17252d53d703c60eb4e30331c1/sources/mordell-plastic-unit-exact-carry-atom-bound.md) from a seven-step norm inequality to an exact all-depth count. One track alone has atom 2^(-m), versus exponential scale (φ/4)^m for the two-track block. This is one non-CM branch; it is not a claim about all algebraic units or a rebuilt Mordell height argument.

## Lower witness: only two return states

Use a constant reference digit 1. In the 17-state carry graph restricted to that reference, the only states on walks returning from zero to zero are 0 and 1−b. The edges are 0→0, 0→1−b, and 1−b→0. A return walk decomposes into singleton stays and two-step excursions. Their count is exactly F_(m+1). Constant digit b gives a reflected witness.

## Upper certificate: a fixed frontier of linear shapes

A vector gives, from each carry state, the number of words returning to zero for a named reference word. Starting at the zero-state indicator, prepend a digit by the corresponding nonnegative transition matrix. Componentwise dominated vectors may be discarded forever. Compute the Pareto frontiers at lengths 12 and 13. There are 74 vectors at each length. The replay constructs their common description as 74 vector-valued forms
```
A F_n + B F_(n−1).
```
It pairs the two finite frontiers lexicographically; the pairing is just a way to generate a proposed certificate, not an assumption about future frontiers.

After a transition, coefficients (A,B) become (B,A−B) in the next Fibonacci basis, after applying the indicated matrix. Check that every such image is dominated by a proposed shape for all ratios in the closed interval [21/13,13/8]. For componentwise linear inequalities it suffices to check both rational endpoints. All ratios F_n/F_(n−1) for n≥7 lie between these endpoints: r→1+1/r exchanges the bounding convergents and then enters their interval. The same interval check bounds the zero-state coordinate of every shape by F_n+F_(n−1). Together with the finite base this proves the upper bound at every length; the constant-digit witness attains it. In fact every shape is an exact symbolic image of some shape, which the replay also checks, though only domination is needed for the upper bound.

## Exact replay

The state set and real/complex carry bounds are as in the pinned source. The code regenerates the transition matrices using multiplication by b⁴ in the basis (1,b,b²).

```js
const V=[[0,0,0],[-1,0,0],[1,0,0],[1,-1,0],[-1,1,0],[1,0,-1],[-1,0,1],[-2,1,0],[2,-1,0],[2,-1,-1],[2,0,-1],[-2,1,1],[-2,0,1],[-1,-1,1],[0,-1,1],[1,1,-1],[0,1,-1]];
const digits=[[0,0,0],[1,0,0],[0,1,0],[1,1,0]];
const index=new Map(V.map((v,i)=>[v.join(),i]));
const G=digits.map(u=>V.map(([a,c,d])=>digits.flatMap(v=>{
 const z=[c+d,a+c+2*d,a+c+d].map((x,i)=>x+u[i]-v[i]);
 const j=index.get(z.join());return j===undefined?[]:[j];
})));
const start=V.map((_,i)=>+(i===0));
const apply=(g,v)=>g.map(row=>row.reduce((a,j)=>a+v[j],0));
const lex=(a,b)=>{for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];return 0;};
function prune(x) {
 const v=[...new Map(x.map(q=>[q.join(),q])).values()].sort((a,b)=>b.reduce((s,x)=>s+x,0)-a.reduce((s,x)=>s+x,0));
 const keep=[];
 for(const q of v)if(!keep.some(p=>p.every((x,i)=>x>=q[i])))keep.push(q);
 return keep;
}
const F=[0,1];for(let i=2;i<=14;i++)F[i]=F[i-1]+F[i-2];
let X=[start],U,Z;
for(let n=0;n<=13;n++) {
 if(Math.max(...X.map(v=>v[0]))!==F[n+1])throw Error("finite check");
 if(n===12)U=X.slice().sort(lex);
 if(n===13)Z=X.slice().sort(lex);
 X=prune(X.flatMap(v=>G.map(g=>apply(g,v))));
}
if(U.length!==74||Z.length!==74)throw Error("certificate size");
const n=12, det=F[n]**2-F[n+1]*F[n-1];
if(Math.abs(det)!==1)throw Error("basis");
const S=U.map((v,j)=>v.map((x,i)=>[
 (x*F[n]-Z[j][i]*F[n-1])/det,
 (F[n]*Z[j][i]-x*F[n+1])/det
]));
const dominates=(a,b)=>a.every(([x,y],i)=>{
 x-=b[i][0];y-=b[i][1];return 21*x+13*y>=0&&13*x+8*y>=0;
});
const images=S.flatMap(v=>G.map(g=>g.map(row=>{
 const [a,b]=row.reduce(([A,B],j)=>[A+v[j][0],B+v[j][1]],[0,0]);
 return [b,a-b];
})));
const k=v=>v.flat().join();
const im=new Set(images.map(k));
if(im.size!==251||images.some(v=>!S.some(w=>dominates(w,v))))throw Error("not invariant");
if(S.some(v=>!im.has(k(v))||!dominates([[1,1]],[v[0]])))throw Error("shape or ceiling");
const reach=(g)=>{const q=[0];for(let i=0;i<q.length;i++)for(const j of g[q[i]])if(!q.includes(j))q.push(j);return q;};
const g=G[1], back=V.map((_,i)=>g.flatMap((r,j)=>r.includes(i)?[j]:[]));
const both=reach(g).filter(j=>reach(back).includes(j));
if(both.join()!=="0,3"||g[0].filter(j=>both.includes(j)).sort().join()!=="0,3"||
   g[3].filter(j=>both.includes(j)).join()!=="0")throw Error("lower witness");
```
