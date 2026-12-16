# Exact prefix repair by disjoint swaps on both prime-13 low-wall tapes

This tests the [same-wall adjacent-swap mechanism](https://github.com/eliottcassidy2000/math/blob/462e623bcabba720c99a9111a6cd624dbd8f2fd6/research/gilbreath-wheel-independent-gap-swaps-exact-wall-alias-family.md) at the earlier prime obstructions of the two [shortest dyadic cap-22 tapes](https://github.com/eliottcassidy2000/abstract-structures/blob/77bed6d7d8458035997eca839ac610cc508f4ab9/concepts/guarded-computation/gilbreath-prime13-shortest-dyadic-cold-wheel.md).

Count admissible tail gaps **after** the initial raw 4, with the initial 4 still included in the tuple test. A move swaps two consecutive unequal letters inside the 2048-gap block; preserve gap 0 (=6) and allow only pairwise disjoint moves whose middle endpoints still pass the wheel through 13.

| Added letters | Unedited admissible prefix | Maximum after disjoint swaps | Attaining zero-based starts | First failure |
|---|---:|---:|---|---|
| 14,18,22 | 34 | **57** | 17,37 | tail gap 58, mod 17 |
| 18,20,22 | 32 | **58** | 24,29,53 | tail gap 59, mod 17 |

The first optimizer leaves the entire seam driver unchanged and its cyclic interior agrees from row 16. The second optimizer changes the seam tap at row 24, still preserves *every wall value*, and its cyclic interior and seam/wall state agree from row 2046. The initial reset is identical, so it suffices to verify the wall started at 1. All comparisons are of exact integer differences. Neither statement says that arbitrary swaps preserve the wall or that the cyclic seams survive arbitrary independent concatenations.

If instead each pair may be changed to *any same-sum ordered pair in the same alphabet*, the exact admissibility maxima rise to 85 and 60, respectively, **without a wall constraint**. The returned optimizing examples change the wall. This does not decide the maxima when more general replacements are required to preserve the wall.

## Complete finite upper bound

The unedited endpoint at each pair boundary is fixed. Single-tile moves leave their right endpoint unchanged; two-tile moves are legal exactly when their changed middle endpoint and unchanged right endpoint pass the restrictions. A prefix can end at the changed middle endpoint of a two-tile move. For any prescribed set of missing residue classes, feasibility is therefore a forward dynamic program on boundary index. A surviving representative may be chosen by fewest edits since the future only depends on the index; all prescribed moduli have already been checked on its prefix.

If the representative covers all residues modulo a prime p, every admissible solution must choose one of the p possible missing classes, so branch over those. The test is exact because a checked prime never recurs in a branch, and a prime larger than the number of endpoints cannot be exhausted. The upper bounds do not impose the wall constraint: once the maximizing witness is replayed at the wall, the same upper bound also proves the wall-preserving optimum.

## Replay

```js
function make(lo,raw,L,s,maxseed) {
 const M=15015,P=[3,5,7,11,13],A=raw.map(x=>x/2),ok=x=>P.every(p=>x%p!==0);
 const U=Uint8Array.from({length:M+1},(_,x)=>ok(s+2*x)?1:0);
 const Q=Array.from({length:L+1},()=>new Uint8Array(M+1));Q[0][M]=1;
 for(let j=1;j<L;j++)for(let x=Math.max(0,M-j*A.at(-1));x<=M-j*A[0];x++)if(U[x])
   for(let a of A)if(Q[j-1][x+a]){Q[j][x]=1;break;}
 if(!ok(s-4)||!U[3]||!Q[L-1][3])return null;
 for(let seed=1;seed<=maxseed;seed++) {
   let R=seed,x=3,W=[3];
   for(let j=2;j<=L;j++) {
     const C=A.filter(a=>Q[L-j][x+a]);
     R=(Math.imul(R,1664525)+1013904223)>>>0;
     const a=C[Math.floor(R/4294967296*C.length)];W.push(a);x+=a;
   }
   let h=W.slice(),a=4,w=[1,3,5,7],hot=[],t=0;
   for(;t<L;t++){
     w=w.map(y=>Math.abs(y-a));a=Math.abs(a-2*h[0]);
     if(t>=1&&w.some(y=>y>lo))break;
     if(t>=1&&w[0]===3)hot.push(t+1);
     const z=h[0];
     for(let i=0;i<L-1;i++)h[i]=Math.abs(h[i+1]-h[i]);
     h[L-1]=Math.abs(h[L-1]-z);
   }
   if(t===L&&w.every(y=>y===1)&&a<=2&&!h.some(Boolean))return {s,seed,a,w,hot,W};
 }
 return null;
}
function exact(W,A,H,swapsOnly=false) {
 const pos=[23];for(let x of W)pos.push(pos.at(-1)+2*x);
 const wheel=x=>[3,5,7,11,13].every(p=>x%p);
 const primes=Array.from({length:H+1},(_,i)=>i+2).filter(p=>p>=17&&!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0));
 const edit=Array.from({length:H},(_,j)=>j?A.filter(x=>x!==W[j]&&A.includes(W[j]+W[j+1]-x)&&(!swapsOnly||x===W[j+1])&&wheel(pos[j]+2*x)).map(x=>[j,x,W[j]+W[j+1]-x]):[]);
 let nodes=0;
 const visit=(rules)=>{
   nodes++;
   const pass=x=>rules.every(([p,b])=>x%p!==b);
   if(!pass(19)||!pass(23))return null;
   const D=Array(H+2).fill(null);D[0]=[];
   const set=(i,L)=>{if(!D[i]||L.length<D[i].length)D[i]=L;};
   for(let j=0;j<H;j++){if(!D[j])continue;
    if(pass(pos[j+1]))set(j+1,D[j]);
    for(const e of edit[j])if(pass(pos[j]+2*e[1])){
     if(j+1===H)set(H,[...D[j],e]);
     else if(pass(pos[j+2]))set(j+2,[...D[j],e]);
    }
   }
   if(!D[H])return null;
   let x=[19,...pos.slice(0,H+1)];for(const [j,k]of D[H])x[j+2]=pos[j]+2*k;
   const p=primes.find(p=>new Set(x.map(y=>y%p)).size===p);
   if(!p)return D[H];
   for(let b=0;b<p;b++){const r=visit([...rules,[p,b]]);if(r)return r;}
   return null;
 };
 const E=visit([]);return {E,nodes,H,swapsOnly};
}
function swapscan(W,A,H=75) {
 const P=[3,5,7,11,13],L=W.length,ok=x=>P.every(p=>x%p!==0),pos=[23];
 for(const x of W)pos.push(pos.at(-1)+2*x);
 const row=h=>h.map((x,i)=>Math.abs(x-h[(i+1)%L]));
 const B=[W];for(let t=0;t<L;t++)B.push(row(B[t]));
 let phase=[],a=4,w=1;
 for(let t=0;t<L;t++){w=Math.abs(w-a);a=Math.abs(a-2*B[t][0]);phase.push([w,a]);}
 function run(edits) {
   let h=W.slice();for(const [j,x,y] of edits){h[j]=x;h[j+1]=y}
   let a=4,w=1,d=0,tap=-1,miss=-1;
   for(;d<L;d++){ 
    if(h[0]!==B[d][0]&&tap<0)tap=d;
    w=Math.abs(w-a);a=Math.abs(a-2*h[0]);if(w!==phase[d][0]&&miss<0)miss=d+1;
    h=row(h);
    if(h.every((x,j)=>x===B[d+1][j])&&a===phase[d][1]&&w===phase[d][0])break;
   }
   return {heal:d+1,tap,miss,equal:miss<0&&a===phase[Math.min(d,L-1)][1]};
 }
 function cutoff(E){
  const p0=[19,...pos];for(const [j,x] of E)p0[j+2]=pos[j]+2*x;
  let best=H+1,prime=0;
  for(let p=2;p<=H+2;p++){
   if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;
   let mask=new Set();for(let k=0;k<=Math.min(H+1,best);k++){mask.add(p0[k]%p);if(mask.size===p&&k<best){best=k;prime=p;break;}}
  }
  return [best-1,prime];
 }
 const unique=[];
 for(let j=1;j<H;j++)for(const x of A){
  const y=W[j]+W[j+1]-x;
  if(x===W[j]||!A.includes(y)||!ok(pos[j]+2*x))continue;
  const e=[j,x,y],r=run([e]);unique.push({e,...r,cut:cutoff([e])});
 }
 return {W,pos,run,cutoff,unique};
}
for (const [A,H,Hfree,starts,heal,tap] of [
 [[3,6,7,9,11],57,85,"17,37",16,-1],
 [[3,6,9,10,11],58,60,"24,29,53",2046,24]
]) {
 const w=make(3,A.map(x=>2*x),2048,23,1).W;
 const data=exact(w,A,H,true);
 if(!data.E||data.E.map(e=>e[0]).join()!==starts||exact(w,A,H+1,true).E)
   throw Error("swap optimum");
 if(!exact(w,A,Hfree,false).E||exact(w,A,Hfree+1,false).E)
   throw Error("general replacement optimum");
 const s=swapscan(w,A,1),r=s.run(data.E);
 if(!r.equal||r.heal!==heal||r.tap!==tap)throw Error("wall");
 const pos=[19,23];for(const x of w)pos.push(pos.at(-1)+2*x);
 for(const [j,x] of data.E)pos[j+2]=pos[j+1]+2*x;
 if(new Set(pos.slice(0,H+2).map(x=>x%17)).size===17||
    new Set(pos.slice(0,H+3).map(x=>x%17)).size!==17)throw Error("first obstruction");
}
```

Archive transfers: [Pell-scale marked measures](https://github.com/eliottcassidy2000/math/blob/fa345afa5799c2d46b175b73fe52ed610906ceff/05-knowledge/results/pell_zeta_scale_20261011.md) warn against reading a capacity proxy as an output; here the residue optimum is calculated before checking the wall. [Schur boundary-circulation checks](https://github.com/eliottcassidy2000/math/blob/fa345afa5799c2d46b175b73fe52ed610906ceff/05-knowledge/results/session95_niche_recurrences_20261029/flows/check_schur_flows.py) suggest the split into preserved boundary and changed interior states; here a two-gap tile changes just the middle address. The [monodromy two-sheet check](https://github.com/eliottcassidy2000/math/blob/fa345afa5799c2d46b175b73fe52ed610906ceff/05-knowledge/results/monodromy_braid_rado_s699p.out) provides a useful comparison, not an equivalence: the end of a loop can be unchanged downstairs with different marked data upstairs. On the second tape the complete wall output is unchanged but not its seam trace.

These are exact local prime-tuple tests, not consecutive-prime realizations or a statement about the prime-2 wall.
