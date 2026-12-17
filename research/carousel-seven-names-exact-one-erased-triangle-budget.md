# The one-erasure seven-name triangle budget is exactly 16

Combine [14 clean reads](https://github.com/eliottcassidy2000/abstract-structures/blob/ebb6f482aa9c127072ddf08d4f9df8c76c757fe7/research/carousel-seven-names-exact-unrestricted-fixed-triangle-bank.md) with [21 one-error reads](https://github.com/eliottcassidy2000/abstract-structures/blob/63ba58decc97f87c146fb0dc8b26fe93ffa01f14/research/carousel-seven-names-exact-one-wrong-triangle-budget.md). The missing distance-two budget is **16**. Thus minimum fixed bank sizes at distances 1 through 5 are **14,16,21,28,35**.

An attaining bank is

    012 013 014 015 016 023 024 056 123 136 145 235 246 256 345 346

Every pair must occur in at least two selected triples, because adjacent swaps change only triple orientations through that pair. This alone gives 14. To exclude 15, branch on a pair still below multiplicity two and choose exactly as many unselected triangles through it as are needed to attain two; if a completion contains more it is covered by at least one branch and can add the other triangles later. Prune when remaining uncovered incidences exceed three times the remaining number of reads. Once all pairs reach two, finish by arbitrary remaining triangles, checking the restricted Hamming distances. The test works with differences of the 720 codes rather than with output orientation words individually. Every bank smaller than 15 can be extended to 15 without lowering its distance. The branch tree may enumerate the same bank several times, so the stated visit counts are not counts of distinct banks.

```js
const T=[], E=[];
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++){
 E.push([a,b]); for(let c=b+1;c<7;c++)T.push([a,b,c]);
}
const es=T.map(t=>E.flatMap(([a,b],e)=>t.includes(a)&&t.includes(b)?[e]:[]));
const lists=E.map((_,e)=>es.flatMap((x,i)=>x.includes(e)?[i]:[]));
const B=T.map((_,i)=>[i<32?1<<i:0,i>=32?1<<(i-32):0]);
const C=[];
function gen(p,left){
 if(left.length){for(const x of left)gen([...p,x],left.filter(y=>y!==x));return;}
 const r=[];p.forEach((v,i)=>r[v]=i);let lo=0,hi=0;
 T.forEach(([a,b,c],i)=>{
  if((+(r[a]<r[b])+ +(r[b]<r[c])+ +(r[c]<r[a]))%2){lo|=B[i][0];hi|=B[i][1];}
 }); C.push([lo,hi]);
}
gen([0],[1,2,3,4,5,6]);
const U=new Map();
for(let j=1;j<C.length;j++)for(let i=0;i<j;i++){
 const l=C[i][0]^C[j][0], h=C[i][1]^C[j][1];
 U.set(l+4294967296*h,[l,h]);
}
function pop(x){let k=0;while(x){x&=x-1;k++;}return k;}
const ds=[...U.values()].sort((a,b)=>pop(a[0])+pop(a[1])-pop(b[0])-pop(b[1]));
const passes=(L,H)=>!ds.some(([l,h])=>pop(l&L)+pop(h&H)<2);
function bank(size){
 let terminal=0, nodes=0;
 function go(L,H,R,s,left){
  nodes++; if(s>3*left)return false;
  const absent=i=>!((L&B[i][0])||(H&B[i][1]));
  if(!s){
   if(!left){terminal++;return passes(L,H);}
   return T.some((_,i)=>absent(i)&&go(L|B[i][0],H|B[i][1],R,0,left-1));
  }
  let list,k,best=99;
  for(let e=0;e<21;e++)if(R[e]){
   const A=lists[e].filter(absent),r=R[e],n=A.length;
   if(n<r)return false;
   const c=r===2?n*(n-1)/2:n;
   if(c<best){best=c;list=A;k=r;}
  }
  function choose(start,j,a,b,r,z){
   if(!j)return go(a,b,r,z,left-k);
   for(let w=start;w<=list.length-j;w++){
    const i=list[w],u=r.slice();let zz=z;
    for(const e of es[i])if(u[e]){u[e]--;zz--;}
    if(zz<=3*(left-k+j-1)&&choose(w+1,j-1,a|B[i][0],b|B[i][1],u,zz))return true;
   }
   return false;
  }
  return choose(0,k,L,H,R,s);
 }
 const hit=go(0,0,Array(21).fill(2),42,size);
 return {size,hit,terminal,nodes};
}
console.log(bank(14),bank(15));
const mark=new Set('012 013 014 015 016 023 024 056 123 136 145 235 246 256 345 346'.split(' '));
let l=0,h=0;T.forEach((t,i)=>{if(mark.has(t.join(''))){l|=B[i][0];h|=B[i][1];}});
console.log(mark.size,passes(l,h));
```

Replay: no size-14 hit (36,361 nodes, 120 terminals), no size-15 hit (2,899,686 nodes, 13,468 terminals), and the shown 16-bank passes. These are unrestricted fixed **physical triangle** probes, not synthetically pooled parities. One erasure means the identity of the missing triangle is given; a wrong answer without such a mark instead needs distance three.
