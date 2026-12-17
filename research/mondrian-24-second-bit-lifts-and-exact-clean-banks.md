# The second binary digit of the 24-piece Mondrian certificate

This answers the second-digit question for the [195 parity placements and first-bit read budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/53d0383b7f57aa1821f61af196c9949e9852c7c6/research/mondrian-24-two-axis-parity-sieve-and-sharp-reads.md). Keep the labeled contact graph, outside dimensions, and counts four odd widths and six odd half-heights from that model. Work modulo four on widths and *half*-heights.

**Adding the congruence alone eliminates none of the 195 parity placements.** They have 9,109,504 joint mod-four lifts. The published parity placement has 65,536 of those lifts. But *observing the second digit* of each normalized dimension, without reading the first digit, identifies the published full mod-four placement uniquely. The two axis vectors are individually unique with all of their own second-bit observations, even before product compatibility.

A tile read reports the pair of second bits: one in the width and one in the half-height. With no faults, the sharp bank is **8 tiles** to certify the published parity placement, and **11 tiles** to certify the published full mod-four lift. Example eight-bank: {1,9,11,12,16,17,21,23}. Example eleven-bank: {1,4,6,9,11,12,13,16,19,22,24}. There are ten and 52 optimal banks respectively. For *either* target there is a rival whose second-bit reports differ on only one tile: even the full 24-tile bank cannot tolerate one erasure or one wrong report. This is a model of second-bit-only readings, not the original first-bit fault problem and not a claim that rival residues lift to exact rectangles.

## Construction and exhaustive certificate

Lift terminal-fixed integer potentials by assigning every internal potential its next bit. For each projected vector enforce signed divergence on the other contact graph, including outside terminal flow. Normalized area 4,435,200 is 0 mod 4. For fixed disjoint odd supports W,Y, area compatibility is equivalent to requiring the width be zero mod 4 on Y and the half-height be zero mod 4 on W. These tests factor, so for this step there is no need to inspect the full cross product of both axis-lift sets.

For each surviving joint lift, take the union of the tile disagreement masks of the two second-bit vectors relative to the published vector. For parity certification discard lifts with the published pair of parity supports; for full-residue certification discard only the published second-bit record (proved unique by counting its preimages). The antichain of inclusion-minimal disagreement masks suffices for all hit-count constraints. At a deficient mask any certifying completion must add at least one further member; branch there to prove both lower and upper bounds.

```js
const check=(parityOnly)=>{const H=[[0,11550],[0,6930],[0,630],[630,6930],[630,1330],[1330,6930],[1330,2130],[2130,6930],[2130,3282],[2130,7890],[3282,4818],[3282,7890],[4818,6930],[4818,10450],[6930,11550],[6930,8250],[6930,12210],[7890,10450],[8250,11550],[8250,13200],[8250,12210],[10450,12210],[11550,13200],[12210,13200]];
const V=[[0,768],[768,2048],[2048,16128],[2048,3456],[3456,16128],[3456,5040],[5040,16128],[5040,6888],[6888,14588],[14588,16128],[6888,12663],[12663,14588],[6888,11088],[11088,12663],[768,2688],[2688,9408],[9408,11088],[12663,16128],[2688,5376],[5376,7168],[7168,9408],[11088,16128],[0,5376],[7168,16128]];
const vertices=G=>[...new Set(G.flat())].sort((a,b)=>a-b);
const bit=j=>1<<(j-1);
const mask=A=>A.reduce((m,j)=>m|bit(j),0);
function pop(m){let n=0;for(;m;m&=m-1)n++;return n}
function even(G,S){
 const P=new Set;
 for(const [i,[u,v]] of G.entries())if(S&(1<<i))
   for(const x of [u,v]) P.has(x)?P.delete(x):P.add(x);
 return !P.size;
}
function supports(P,F,size){
 const a=vertices(P), E=P.map(e=>e.map(x=>a.indexOf(x))), out=[];
 for(let p=0;p<1<<(a.length-2);p++){
  const P0=p<<1; let s=0;
  for(const [i,[u,v]] of E.entries())if(((P0>>u)^(P0>>v))&1)s|=1<<i;
  if(pop(s)===size&&even(F,s))out.push(s);
 }
 return out;
}
const W=supports(V,H,4), Y=supports(H,V,6);
const pairs=W.flatMap(w=>Y.filter(y=>!(w&y)).map(y=>[w,y]));
const mod=(x,m)=>(x%m+m)%m;
const setup=G=>{const P=vertices(G);return G.map(([l,r])=>[P.indexOf(l),P.indexOf(r)]);};
function extend(G,J,S,depth,max=Infinity){
 const V0=vertices(G),V1=vertices(J),A=setup(G),B=setup(J),d=2**(depth-1),m=d*2,out=[];
 const target=mod(V0.at(-1),m), flow=mod(V1.at(-1),m); 
 // The caller supplies normalized coordinates for the height graphs.
 for(const p of S)for(let k=0;k<1<<(V0.length-2);k++){
 const q=p.map((x,i)=>i===V0.length-1?target:i===0?0:x+d*(k>>(i-1)&1));
 const r=A.map(([i,j])=>mod(q[j]-q[i],m));const bal=Array(V1.length).fill(0);
 for(let i=0;i<B.length;i++){bal[B[i][0]]+=r[i];bal[B[i][1]]-=r[i];}
 if(bal.every((x,i)=>mod(x,m)===(i===0?flow:i===V1.length-1?mod(-flow,m):0))){out.push({q,r});if(out.length>=max)return out;}
 }return out;
}
const HH=H.map(a=>a.map(v=>v/2));
function fromSupports(G, ss){
 const n=vertices(G).length,B=setup(G);return ss.map(s=>{
 const p=Array(n).fill(null);p[0]=0;for(let j=0;j<n;j++)for(let i=0;i<B.length;i++){const [u,v]=B[i],z=s>>i&1;if(p[u]!==null)p[v]=p[u]^z;else if(p[v]!==null)p[u]=p[v]^z;}
 return p;});
}

const A=fromSupports(V,W), B=fromSupports(HH,Y);
const X=extend(V,HH,A,2), Z=extend(HH,V,B,2);
const flags=r=>[r.reduce((s,x,i)=>s|((x&1)<<i),0),r.reduce((s,x,i)=>s|((x===0?1:0)<<i),0)];
function counts(Q){const f=new Map();for(const {r} of Q){const [p,z]=flags(r),d=f.get(p)||new Map();d.set(z,(d.get(z)||0)+1);f.set(p,d);}return f;}

const target2w=V.reduce((s,[i,j],k)=>s|((((j-i)>>1)&1)<<k),0),target2h=HH.reduce((s,[i,j],k)=>s|((((j-i)>>1)&1)<<k),0);
const hx=r=>r.reduce((s,x,k)=>s|((x>>1)<<k),0);
function group(Q,T){const f=new Map();for(const {r} of Q){const [p,z]=flags(r),d=f.get(p)||[];d.push([z,hx(r)^T]);f.set(p,d);}return f;}
const GX=group(X,target2w),GY=group(Z,target2h),B0=new Uint8Array(1<<24);let sum=0,zero=0,nuniq=0;
for(const [w,C] of GX)for(const [h,D] of GY)if(!(w&h)){
if(parityOnly&&w===mask([11,12,14,18])&&h===mask([1,2,3,20,23,24]))continue;const c=C.filter(([z])=>(z&h)===h),d=D.filter(([z])=>(z&w)===w);
for(const [,M] of c)for(const [,N] of d){const z=M|N;sum++;if(!z)zero++;else if(!B0[z]){B0[z]=1;nuniq++;}}
}
const bins=Array.from({length:25},()=>[]);for(let j=1;j<B0.length;j++)if(B0[j])bins[pop(j)].push(j);
const small=[];for(const L of bins)for(const z of L)if(!small.some(j=>(j&z)===j))small.push(z);
const budgets=[];
for(const req of [1,2,3])for(let lim=req;lim<=24;lim++){
 const seen=new Set(),hits=new Set();
 function dfs(m,left){if(seen.has(m))return;seen.add(m);let z=small.find(x=>pop(x&m)<req);if(z===undefined){hits.add(m);return;}if(req-pop(z&m)>left)return;
  z&=~m;for(;z;z&=z-1)dfs(m|(z&-z),left-1);
 }
 dfs(0,lim);if(hits.size){budgets.push([req,lim,hits.size,Array.from({length:24},(_,i)=>i+1).filter(j=>hits.values().next().value&bit(j))]);break;}
}
return {sum,zero,nuniq,minDistance:bins.findIndex(a=>a.length),small:small.length,budgets};
};
const a=check(false), b=check(true);
if(a.sum!==9109504||a.zero!==1||a.minDistance!==1||a.budgets[0][1]!==11||a.budgets[0][2]!==52||
   b.sum!==9043968||b.zero!==0||b.minDistance!==1||b.budgets[0][1]!==8||b.budgets[0][2]!==10)
 throw Error("second-bit census");
console.log(a,b);
```
