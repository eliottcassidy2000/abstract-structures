# Minimum parity switches: local matchings versus perfect-shore completion

The [sharp saturated direction gap](https://github.com/eliottcassidy2000/math/blob/544b669031bacb555bdb0b20271e1e47d5728c27/research/hardy-split-witt-saturated-direction-gap-and-rigidity.md) and [Valyuzhenich's middle Walsh equality theorem](https://arxiv.org/abs/2303.10995) give the support of a minimum switch: in Q_(2m), after a cube isometry, it is T={repeat each of m bits twice}. Its alternating signs give the two halves of the trade. Work in these fixed coordinates. The dual question is how a third, opposite, observer shore sees the two ends of the switch. This adds a named matching register to the [two-direction component laws](https://github.com/eliottcassidy2000/math/blob/7666e47414e41f82b86c735db06467a62d8a4397/research/split-witt-saturated-contact-direction-minimum-distance.md) and complements the [local doubled contact routing](./split-witt-doubling-named-contact-routing-cycle-space.md).

## Dimension-free: every matching is locally legal

Each observer center adjacent to T has exactly one unequal coordinate pair and meets exactly two vertices of T. Those vertices differ in the corresponding bit of Q_m. An observer fragment covering T once therefore projects to a perfect matching M of Q_m. Conversely every perfect matching of Q_m is seen by some distance-four observer fragment in Q_(2m). For each matching edge on axis i choose one of the two intermediate odd words; specify this choice by the order 01 or 10 in pair i. Distinct-axis edges can only cause a distance below four if they have no differing coordinate outside their two axes, i.e. lie in the same face. Edges on different axes of one square share an endpoint, which is impossible. For the same axis i, two chosen centers are at distance 2h if the choices agree and 2h+2 if they differ; h is the distance between the edges' fixed binary bits after deleting coordinate i. Thus at h=1 the choices must differ, and all other constraints are automatic. Each axis's graph of chosen parallel edges is an induced subgraph of the (m−1)-cube and is bipartite. The exact number of local witnesses is 2 to the sum of the component counts of those axis graphs.

## Dimension eight: only 24 of 272 matchings complete

Here an observer shore of 16 centers is a perfect odd shore. The [eight-cube saturated-shore classification](https://github.com/eliottcassidy2000/math/blob/ff74a9a2efec486fefbbfede0b449cf64845a73a/research/hardy-split-witt-eight-cube-saturated-contact-orbits.md) gives precisely the odd cosets of coordinate permutations of RM(1,3), all 240 such shores. Their projections onto T realize only **24 of the 272** labeled perfect matchings, even though all 272 have legal local fragments. In the table the profile lists the four sorted axis loads. The repair cost of a matching is the minimum number of its eight centers one must discard before completing to a perfect odd shore, minimized over its valid midpoint choices.

| Axis loads | All local | Perfectly observed | Repair costs, with multiplicity |
|---|---:|---:|---|
| 8,0,0,0 | 4 | 4 | 0:4 |
| 6,2,0,0 | 48 | 0 | 2:48 |
| 4,4,0,0 | 36 | 12 | 0:12, 4:24 |
| 4,2,2,0 | 144 | 0 | 3:96, 4:48 |
| 2,2,2,2 | 40 | 8 | 0:8, 3:32 |

A direct reason for excluding unequal nonzero loads: pairwise parity of the physical word is a linear map. On an affine perfect shore all nonempty parity fibers have the same size. Unit parity words select the four axes, so all used axes must have equal loads. Equal loads still do not suffice, as the census shows. The 4, 12, 8 realized patterns respectively have 4, 8, 16 perfect observers each. No completion in higher dimension is claimed.

For a literal minimum switch at this placement, use doubled addresses (u,u+x) for x=0000 and 1111, choosing u even in both fibers. Switch to odd u in the first fiber only. Both even shores are perfect (within-fiber distance ≥4, between fibers distance ≥4, and both have 16 centers); their difference support is T. The observer census does not assume that the third shore is made by doubling.

## Standalone replay

Enumerate the matchings by the least unmatched bit-word. Enumerate perfect odd observers by the cited eight-cube classification. Enumerate every physical midpoint choice and retain those with distance at least four. Its overlap with a perfect observer is exactly the number of centers retained when completing to that observer. This checks the minimum repair cost rather than just the existence of a perfect observation.

```js
const wt=x=>{let n=0;while(x){n++;x&=x-1}return n};
const U=Array.from({length:256},(_,x)=>x),V=U.slice(0,16);
const rep=q=>V.slice(0,4).reduce((s,k)=>s+(((q>>k)&1)*3<<(2*k)),0);
const T=V.map(rep);
const id=(x,y)=>x<y?16*x+y:16*y+x;
const sig=P=>[...P].sort((a,b)=>a-b).join(',');
const H=V.map(q=>Array.from({length:4},(_,i)=>q^(1<<i)));
function enumM(mask=65535,P=[],f){
 if(!mask)return f(P);
 const q=31-Math.clz32(mask&-mask);
 for(const r of H[q])if(mask>>r&1)enumM(mask^(1<<q)^(1<<r),P.concat(id(q,r)),f);
}
function perm(a,r,f){if(!r.length)f(a);for(const i of r)perm(a.concat(i),r.filter(j=>j!==i),f)}
const L=V.map(s=>U.slice(0,8).reduce((x,t)=>x|(((s&1)^(wt((s>>1)&t)&1))<<t),0));
const A=new Map();
perm([],U.slice(0,8),p=>{
 const M=L.map(x=>p.reduce((v,i,j)=>v|((x>>j&1)<<i),0));
 const h=sig(M);if(!A.has(h))A.set(h,M);
});
const shores=new Map();
for(const M of A.values())for(const x of U)if(wt(x)&1){
 const R=M.map(y=>y^x);shores.set(sig(R),new Set(R));
}
const all=new Map(),real=new Map(),counts={};
const prof=P=>{const D=[0,0,0,0];for(const e of P){const k=31-Math.clz32((e>>4)^(e&15));D[k]++}return D.sort((a,b)=>b-a).join(',')};
enumM(65535,[],P=>{all.set(sig(P),P);const t=prof(P);counts[t]=(counts[t]??0)+1});
for(const X of shores.values()){
 const buckets=new Map();
 for(let t=0;t<16;t++){
  const z=U.slice(0,8).map(j=>T[t]^(1<<j)).filter(x=>X.has(x));
  if(z.length!==1)throw Error('coverage');
  const a=z[0];if(!buckets.has(a))buckets.set(a,[]);buckets.get(a).push(t);
 }
 const P=[];for(const arr of buckets.values()){
  if(arr.length!==2||wt(arr[0]^arr[1])!==1)throw Error('contact matching');
  P.push(id(...arr));
 }
 const h=sig(P);if(!all.has(h))throw Error('not a perfect matching');
 real.set(h,(real.get(h)??0)+1);
}
const profiles={};for(const h of real.keys()){const p=prof(all.get(h));profiles[p]=(profiles[p]??0)+1}
const fibers={};for(const n of real.values())fibers[n]=(fibers[n]??0)+1;
const w=[id(0,2),id(1,3),id(8,12),id(9,13),id(4,5),id(6,7),id(10,11),id(14,15)];
if(!all.has(sig(w))||real.has(sig(w)))throw Error('claimed minimal witness');
const editHist={},missingByProfile={},localCounts={};
for(const [key,P] of all){
 const candidates=P.map(e=>{const q=e>>4,r=e&15,i=31-Math.clz32(q^r);return [T[q]^(1<<(2*i)),T[q]^(2<<(2*i))]});
 const best=[-1];let n=0;
 function run(i,S){
   if(i===candidates.length){
    n++;
    for(const A of shores.values()){
     const k=S.reduce((z,x)=>z+A.has(x),0);
     if(k>best[0])best[0]=k;
    }
    return;
   }
   for(const x of candidates[i])if(S.every(y=>wt(x^y)>=4)) run(i+1,S.concat(x));
 }
 run(0,[]);
 if(!n)throw Error('local lift absent');
 const cost=8-best[0],p=prof(P);
 if((cost===0)!==real.has(key))throw Error('edit check');
 editHist[cost]=(editHist[cost]??0)+1;
 (missingByProfile[p]??={})[cost]=((missingByProfile[p]??={})[cost]??0)+1;
 localCounts[n]=(localCounts[n]??0)+1;
}
if(A.size!==30||shores.size!==240||all.size!==272||real.size!==24||
 JSON.stringify(editHist)!=='{"0":24,"2":48,"3":128,"4":72}' ||
 JSON.stringify(fibers)!=='{"4":4,"8":12,"16":8}')throw Error('census');
console.log({editHist,missingByProfile,localCounts});
console.log({spaces:A.size,shores:shores.size,total:all.size,real:real.size,counts,profiles,fibers,w});
```
