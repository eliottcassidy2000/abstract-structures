# The 969-edge Schläfli lift is optimal over fibers of size 2, 3, and 4

The [published 969-edge witness](https://github.com/eliottcassidy2000/math/blob/a1ce39b2230d089c33d0362d560f27487200c716/research/erdos600_unequal_page_lift_969_edges_at_order_81_20261214.md) improved the [945-edge equal-fiber lift](./single-page-triple-lift-local-mask-945.md). Its global heuristic was not an upper certificate. Here is an exact certificate for the **whole** size-{2,3,4} family on the same 27-line base at total size 81. It uses the local tripartite optimum table in the cited replay and an independent global exhaustion. It neither excludes other fiber sizes nor bounds unrestricted Erdős #600.

## Reduce the lift score to two completed marks

Let S be the size-four fibers, O the size-two fibers, and T the size-three fibers, so |S|=|O|=r. Write τ(T) for the number of triangles fully in T, and τ334 for those with two vertices in T and one in S. The table of ten local mask maxima at sizes 222,223,224,233,234,244,333,334,344,444 is 12,14,16,18,20,24,21,25,30,36. Subtract 12 plus twice the sum of the size increments over two. If both ends of a base edge have sizes at least three, add 2, adding another 2 for a pair of fours. This gives the local score except for losses of 3 on 333 and 1 on 334. Since the base is regular and every base edge is in one triangle, the resulting full score is

    810 + 2e(S∪T) + 2e(S) − 3τ(T) − τ334
    = 1080 − 20r + 2(e(O)+e(S)) − 3τ(T) − τ334.

The first positive term retains the sum of two edge reads; the last terms retain the page pattern, which an unmarked density estimate misses.

The base adjacency on the orthogonal complement of the all-one vector has eigenvalues 1 and −5 (use A²=5I−4A+5J). The usual indicator Rayleigh calculation gives e(U)≤r²/6+r/2 for |U|=r. Therefore for 10≤r≤13 the score is at most 1080−18r+2r²/3≤966+2/3. It suffices to certify r≤9.

## Exact global replay

Enumerate just one S per orbit of four explicit base automorphisms: a transposition of the six indices, the six-cycle on them, exchange of the a and b shores, and the Cremona involution exchanging a_i with c_(012 minus i) for i=0,1,2 and b_i with c_(345 minus i) for i=3,4,5. The fourth is only used as a permutation whose 729 adjacency tests pass; fullness of the generated group is not needed. Every O disjoint from a canonical S is tested, except if zeroing both page penalties and optimizing e(O) spectrally already gives at most 969. The score equality at 969 comes from the cited explicit mask. The program traverses 1,1,2,4,8,18,39,73,135,234 orbits for r=0,…,9 and 14,681,459 candidate O leaves in total, with no score above 969. Orbit counts may also be checked by summing their sizes to binom(27,r).

```javascript
const c=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)c.push(1<<i|1<<j);
const Q=(i,j)=>i>j?Q(j,i):i===j?false:i>=12?!(c[i-12]&c[j-12]):j>=12?!!(c[j-12]&1<<(i%6)):i<6&&j>=6&&i!==j-6;
const V=Array.from({length:27},(_,i)=>i),full=(1<<27)-1;
const adj=V.map(i=>V.reduce((x,j)=>x|(+Q(i,j)<<j),0)),T=[];
for(const i of V)for(let j=i+1;j<27;j++)if(Q(i,j))for(let k=j+1;k<27;k++)if(Q(i,k)&&Q(j,k))T.push([i,j,k]);
const pc=x=>{x-=(x>>>1)&1431655765;x=(x&858993459)+((x>>>2)&858993459);return ((x+(x>>>4)&252645135)*16843009)>>>24;};
const lift=f=>V.map(i=>i<12?(i/6|0)*6+f(i%6):12+c.indexOf(V.slice(0,6).reduce((r,j)=>r|((c[i-12]>>j&1)<<f(j)),0)));
let cr=V.slice();const sw=(a,b)=>{cr[a]=b;cr[b]=a;};
for(let i=0;i<3;i++)sw(i,12+c.indexOf(7^(1<<i)));
for(let i=3;i<6;i++)sw(6+i,12+c.indexOf(56^(1<<i)));
const gens=[lift(i=>i===0?1:i===1?0:i),lift(i=>(i+1)%6),V.map(i=>i<12?(i+6)%12:i),cr];
for(const g of gens)for(const i of V)for(const j of V)if(Q(i,j)!==Q(g[i],g[j]))throw Error("automorphism");
const gs=gens.map(g=>[0,9,18].map(o=>Int32Array.from({length:512},(_,m)=>{
  let z=0;for(let i=0;i<9;i++)if(m>>i&1)z|=1<<g[o+i];return z;
})));
const seen=new Uint8Array(1<<24);
for(let r=0;r<=9;r++){
 seen.fill(0); let nOrbits=0,nSets=0,nLeaves=0;
 function one(S){
  nOrbits++;const orbit=[S];seen[S>>3]|=1<<(S&7);
  for(let j=0;j<orbit.length;j++){const p=orbit[j];for(const [a,b,c] of gs){
   const z=a[p&511]|b[p>>9&511]|c[p>>18&511];
   if(!(seen[z>>3]>>(z&7)&1))seen[z>>3]|=1<<(z&7),orbit.push(z);
  }}
  nSets+=orbit.length;
  let es=0;for(const i of V)if(S>>i&1)es+=pc(adj[i]&S&((1<<i)-1));
  if(1080-20*r+2*(es+Math.floor(r*r/6+r/2))<=969)return;
  const I0=new Uint32Array(27),I1=new Uint16Array(27),J0=new Uint32Array(27),J1=new Uint16Array(27);
  let t0=0,t1=0;
  for(let h=0;h<T.length;h++){
   const l=T[h].filter(i=>S>>i&1).length;if(l>1)continue;
   if(l===0)t0++;else t1++;
   for(const i of T[h]){
    if(l===0){if(h<32)I0[i]|=1<<h;else I1[i]|=1<<(h-32);}
    else {if(h<32)J0[i]|=1<<h;else J1[i]|=1<<(h-32);}
   }
  }
  const K=1080-20*r+2*es-3*t0-t1, av=V.filter(i=>!(S>>i&1));
  function dfs(start,n,O,eo,z,I,J,L,M){
   if(!n){nLeaves++;if(K+2*eo+z>969)throw Error("larger lift");return;}
   for(let h=start;h<=av.length-n;h++){const i=av[h];
    dfs(h+1,n-1,O|1<<i,eo+pc(adj[i]&O),
        z+3*(pc(I0[i]&~I)+pc(I1[i]&~J))+pc(J0[i]&~L)+pc(J1[i]&~M),
        I|I0[i],J|I1[i],L|J0[i],M|J1[i]);
   }
  }
  dfs(0,r,0,0,0,0,0,0,0);
 }
 if(r===0)one(0);else for(let S=(1<<r)-1;S<=full;){
  if(!(seen[S>>3]>>(S&7)&1))one(S);
  const a=S&-S,b=S+a;S=b|(((b^S)>>>2)/a);
 }
 console.log(r,nOrbits,nSets,nLeaves);
}
```

The next actual improvement must leave the three-symbol template or change the base; optimizing the same marks no longer increases the 81-vertex count.

**Order-62 exterior repair barrier.** A different result concerns the specific 648-edge witness, not all small-fiber assignments. Any improvement after at most five deletions would need an edge outside the template; such an edge seeds a complete branching on retained paths and pages. The 32 equal-count candidate sets all fail the joint check. [Independent exterior-seeded certificate](https://github.com/eliottcassidy2000/math/blob/d485925662b64ce7fedf60b66448a0625e804d83/research/erdos600_order62_648_cross_page_no_gain_five_deletions_20261214.md).

**One-hub repair plateau at order 62.** Cutting a hub makes zero-page edges mandatory pairs and two-page edges forbidden pairs. The original 648 graph has 56 tied one-hub moves; twelve independent old pages yield 3¹² distinct plateau states. No two legal one-hub moves improve the witness if the intermediate loss is at most one edge. [Certificate](https://github.com/eliottcassidy2000/math/blob/a6eb65d420e46ad2d22d1349550881aeafd4a6b1/research/erdos600_order62_single_vertex_plateau_531441_20261214.md).
