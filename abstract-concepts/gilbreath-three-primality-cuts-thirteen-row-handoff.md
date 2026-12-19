# Three primality cuts, a thirteen-row handoff, and binary reset at 83

On the first 8,192 prime half-gaps from 3, use positivity, cap 36, and the source classes mod 8. Carry [the three-cut bank](https://github.com/eliottcassidy2000/math/blob/00a57990d483ad41915e798535bc6f85b86aa1fc/research/fermat-gilbreath-wall-free-three-primality-cuts.md) at {10,19,22} into the sparse-color model:

- **Yes, the row-15 handoff works, and row 13 already suffices for an early handoff.** With either exact primality or testing every odd prime through 23 at those cuts, the seed (1,1,2) and binary left wall through the color cutoff are certified at append 29. Append 28 leaves nine incompatible exact-mark states carrying a bad seed or bad wall. The replay counts states, not nine different prime tapes. The row-15 case composes directly with the [published sparse-tail replay](https://github.com/eliottcassidy2000/math/blob/30a77b7e05eb58edd723924279adbb021de82048/research/gilbreath-wall-free-eleven-wheel-tests-fifteen-colored-rows.md). Row 13 by itself does not supply rows 14–15 required by that tail algorithm.
- **Row 13 also suffices for the entire panel, with a different continuation.** Retain right diagonals through depth 83. Choose upper color bits adaptively only in off-wall rows 1–13, until all shallow survivors agree. No bad-wall flag through append 84 survives; the whole supported binary row at depth 83 then supplies the tail. The maximum supported entry at depth 82 is 2 and at depth 83 is 1. Read counts: 21,150 off-wall bits with exact primality, 21,149 with the bundled wheel. Same-row source classes are supplied separately.
- Independently of the [parallel eight-predicate confirmation](https://github.com/eliottcassidy2000/math/blob/15dc311a5ebd07b4bc7f461fe4be66e0eea3ce17/research/riemann-gilbreath-eight-wheel-thirteen-rows-full-reset.md), the [eight individual divisibility predicates](https://github.com/eliottcassidy2000/math/blob/6748db4c16741b4113446ddaf160da9c78d3d485/research/heraclitus-gilbreath-five-more-cuts-eight-tests-fifteen-rows.md) also give the depth-83 reset with this thirteen-row cap, using 21,141 off-wall bits. The query addresses are chosen from possible states before receiving the queried value, unlike an offline disagreement bank. We do not claim these bit counts optimal.

Comparison: [the fifteen-row depth-83 reset](https://github.com/eliottcassidy2000/math/blob/c298b6bec1bcb25a708d7f1fb6636bb94e2c77fb/research/gilbreath-ten-wheel-predicates-fifteen-rows-binary-reset.md) and [the depth-64 reset with ten deeper color reads](https://github.com/eliottcassidy2000/abstract-structures/blob/db0df68b7b53aa0a2338a2ad39abeb949459ba78/abstract-concepts/gilbreath-wall-free-adaptive-strip-ten-deep-colors.md) price different cutoffs. Here no measured colors of any kind are used beyond depth 13. The reset makes later integer updates exactly staggered Rule 90; it is a finite theorem under the stated supplies, not a proof of Gilbreath or a Rule 30 prize.

## Standalone replay

```js
function prefix(L, kind){
 const nmax=65,p=[],a=new Uint8Array(5000);
 for(let x=2;p.length<nmax+2;x++)if(!a[x]){p.push(x);for(let y=x*x;y<a.length;y+=x)a[y]=1;}
 const cut=new Set([10,19,22]), P=[3,5,7,11,13,17,19,23];
 function step(D,u){const a=[u];for(let i=0;i<Math.min(L,D.length);i++)a.push(Math.abs(a[i]-D[i]));return a;}
 let states=[{d:[],mark:3,fail:false,seed:''}], data=[],peak=0,handoff=null,at28=null;
 for(let n=1;n<=nmax;n++){
  data=step(data,(p[n+1]-p[n])/2);
  const next=new Map();
  for(const {d,mark,fail,seed} of states)for(let u=(data[0]&7)||8;u<=36;u+=8){
   const q=mark+2*u;
   if(cut.has(n)&&(kind==='exact'?!!a[q]:P.some(v=>v!==q&&q%v===0)))continue;
   const f=step(d,u);
   if(f.some((v,j)=>j&&j!==n-1&&((v-data[j])&7)))continue;
   const bad=fail||(n<=L+1&&f.at(-1)>1),ss=n<=3?seed+u+',':seed;
   const r=n>=22?0:q;
   next.set(f.join(',')+'|'+r+'|'+Number(bad)+'|'+ss,{d:f,mark:r,fail:bad,seed:ss});
  }
  states=[...next.values()];if(!states.length)throw Error('empty prefix');
  peak=Math.max(peak,states.length);
  let wrong=states.filter(s=>s.fail||s.seed!=='1,1,2,').length;
  if(!wrong&&handoff===null)handoff=n;
  if(n===28)at28=wrong;
 }
 return {kind,L,handoff,at28,peak,bad:states.filter(s=>s.fail||s.seed!=='1,1,2,').length};
}

function replay(N=8192,R=64,cut=[[1,[3]],[2,[3,5]],[3,[3]],[4,[3,7]],[5,[3,7]],[8,[3,5,7]]],lim=64){
const p=[],c=new Uint8Array(90000);for(let v=2;p.length<N+2;v++)if(!c[v]){p.push(v);for(let j=v*v;j<c.length;j+=v)c[j]=1;}
const bank=new Map(cut),last=Math.max(0,...bank.keys());let live=[{d:[],p:3,bad:false}],a=[],q=0,qearly=0,qLateDepth=0,ml=0,w=0,b64=0,deep=0,z=0,masksMax=0,cells=0,byDepth=Array(R+1).fill(0),test=0,addresses=[],hi=Array(R+1).fill(0);
function dstep(d,u){const e=[u];for(let j=0;j<Math.min(d.length,R);j++)e.push(Math.abs(e[j]-d[j]));return e;}
for(let n=1;n<=N;n++){
 const u0=(p[n+1]-p[n])/2;a=dstep(a,u0);const all=new Map();
 const off=Math.min(n-2,R,lim);cells+=Math.max(off,0);
 for(const s of live)for(let u=u0%8||8;u<=36;u+=8){
  const pp=s.p+2*u;if(bank.has(n)&&(bank.get(n).length===0?c[pp]:bank.get(n).some(k=>pp!==k&&pp%k===0)))continue;
  const d=dstep(s.d,u);const prime=n>=last?0:pp;
  const bad=s.bad||(n<=R+1&&d.at(-1)>1); const key=String.fromCharCode(...d)+'|'+prime+'|'+Number(bad);if(all.has(key))continue;
  all.set(key,{d,p:prime,bad});
 }
 
 live=[...all.values()];
 function select(lo,hi,target){
  let jbest=null,score=0;
  for(let j=lo;j<=hi;j++)for(let b=1;b<=(lo===1?2:1);b++){
   let A=[0,0,0,0,0,0,0,0],B=A.slice(),nb=0;
   for(const x of live){const v=(x.d[j]>>b)&1;A[v]++;if(target(x)){B[v]++;nb++;}}
   let s=0;for(let r=0;r<8;r++)s+=B[r]*(live.length-A[r]);
   if(s>score){score=s;jbest=[j,b];}
  }
  return jbest;
 }
 for(let jb;(jb=select(1,off,()=>true));){const [j,b]=jb,v=(a[j]>>b)&1;live=live.filter(x=>((x.d[j]>>b)&1)===v);q++;byDepth[j]++;deep=Math.max(deep,j);if(n<=65)qearly++;}
 if(n===R+1&&live.some(x=>x.bad))throw Error('wall');
 if(!live.some(s=>s.d.every((x,i)=>x===a[i])))throw Error('lost data');
 ml=Math.max(ml,live.length);
 for(const {d} of live){if(n<=R+1)w=Math.max(w,d.at(-1));for(let j=0;j<d.length;j++)hi[j]=Math.max(hi[j],d[j]);}
}
return {q,qearly,qLateDepth,ml,w,b64,deep,z,masksMax,cells,byDepth,test,addresses,hi,bad:live.filter(x=>x.bad).length,end:p.at(-1)};
}

for(const L of [13,15]) for(const mode of ['exact','wheel']){
 const v=prefix(L,mode);
 if(v.handoff!==29||v.at28!==9||v.bad!==0)throw Error(JSON.stringify(v));
 console.log(v);
}
const W=[3,5,7,11,13,17,19,23];
for(const [b,expected] of [
 [[10,19,22].map(i=>[i,[]]),21150],
 [[10,19,22].map(i=>[i,W]),21149],
 [[[5,[3]],[7,[3]],[8,[5,7]],[10,[3]],[12,[3,5]],[13,[3]]],21141]
]){
 const v=replay(8192,83,b,13);
 if(v.q!==expected || v.bad!==0 || v.hi[82]!==2 || v.hi[83]!==1)
   throw Error(JSON.stringify(v));
 console.log({bits:v.q, row82:v.hi[82], row83:v.hi[83]});
}
```
