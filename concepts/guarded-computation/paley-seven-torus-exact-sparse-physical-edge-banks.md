# Paley torus: winding vs full repair, and the symmetry types of optimal physical banks

Independently reproducing the [winding frontier](https://github.com/eliottcassidy2000/math/blob/35004d59718cf3c9f336648fe70f492e00a5cfb1/research/paley-seven-sparse-shared-edge-winding-bank-sharp-frontier.md), the optimum for 1 wrong physical edge is 12 reads if only the winding pair matters. But recovering **all true edge values** needs 13 reads. For 2 wrong edges, the numbers are 19 and 20. With no errors, the difference is 5 versus 8. The comparison holds with arbitrary nontrivial abelian coefficient groups.

Fix a retained bank B. If t reports can be wrong and s visibly erased *inside* B, the required distance is d=2t+s+1. The input is a cochain whose true sums on all 14 torus faces vanish. Faces computed from bad data are not separately trusted. The census includes all labelled edge banks, and the orbit column means number of orbits × orbit size under x↦ax+b (a≠0 modulo 7). Nonsquare a reverses tournament arcs but preserves the undirected edge bank and maps faces to faces.

| distance d | winding minimum | optimal winding banks | affine orbits of winding banks | full-repair minimum | optimal full-repair banks |
|---:|---:|---:|---|---:|---:|
| 1 | 5 | 42 | 1×42 | 8 | 50421 |
| 2 | 8 | 126 | 3×42 | 9 | 385 |
| 3 | 12 | 140 | 1×14, 2×21, 2×42 | 13 | 546 |
| 4 | 15 | 63 | 1×7, 1×14, 2×21 | 15 | 42 |
| 5 | 19 | 21 | 1×21 | 20 | 21 |
| 6 | 21 | 1 | 1×1 | 21 | 1 |

Thus 140 optimal twelve-edge winding banks are only five symmetry types, of sizes 14,21,21,42,42. Checking only essential hexagons gives the same minimum sizes but too many optimal banks at distances 1,2,3: it accepts 126,147,210 respectively, instead of 42,126,140. Longer essential circuits matter even when they do not change the optimum cardinality.

## Why the second frontier differs

Orient faces consistently, so a closed primal cochain is a circulation on the dual Heawood graph. Subtract flows on fundamental cycles of a spanning forest of the support, with one coefficient per non-tree edge; leaf peeling kills the remaining forest flow. This works without dividing in the coefficient group. Thus the minimum projected support of a nonzero circulation is min |B∩C| over *all* simple dual cycles. The minimum for a nonzero winding instead uses only cycles whose winding pair is nonzero. Each essential cycle in the replay has a primitive integral pair, so multiplying by any nonzero group element keeps a nonzero winding. Standard splitting of the differing retained coordinates supplies the ambiguity whenever d is too large.

A simple explanation for the 50,421 clean full-repair banks: the 13 omitted edges must form a spanning tree of the 14-vertex connected dual (otherwise we can hide an entire dual cycle). The Heawood dual is the Fano incidence graph; its incidence matrix N satisfies NNᵀ=2I+J. Its Laplacian has spectrum 0,6 and 3±√2, each of the latter with multiplicity six. The matrix-tree formula gives 6·7⁶/14=50,421.

To justify the search start, the 21 essential dual hexagons are invariant under the affine group, which acts transitively on physical edges. Every edge therefore lies in six of these hexagons; summing their observed-weight inequalities forces |B|≥⌈7d/2⌉ even for winding-only recovery.

Three archive inputs: [blocker-cycle certificates](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1240-centered-carrier-spoke-blocker-cycle.md), [a rank scan retaining different information](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/affine_smith_gaussian_rank_scan_hermite_decoder_20261210.md), and [cut/cycle factorization](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/bass_cut_cycle_ramanujan_klein.py). The first suggests comparing short certificates with full obstructions, the second separating the reconstruction target from its observations, and the last splitting cyclic obstructions from spanning-tree complements.

## JavaScript replay

All simple cycles are generated from their least face, with only one of their two traversal orientations. Their winding pair is evaluated on the two marked triangles from the [shared-edge model](https://github.com/eliottcassidy2000/math/blob/5160624691a31c930a388e1bf0b788b7f83e67c6/research/ramanujan-paley-torus-shared-edge-syndrome-sharp-distance-six.md). The bit-mask search checks every bank size from the lower bound and every bank of that size.
```js

const Q=new Set([1,2,4]),N=x=>(x+7)%7,E=[];
for(let x=0;x<7;x++)for(let y=x+1;y<7;y++)E.push([x,y]);
const id=(a,b)=>E.findIndex(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));
const V=(a,b,c)=>{
 const q=Array(21).fill(0);
 for(const [x,y] of [[a,b],[b,c],[c,a]])q[id(x,y)]=x<y?1:-1;
 return q;
};
const f=[];
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++){
 const s=[Q.has(N(b-a)),Q.has(N(c-b)),Q.has(N(a-c))];
 if(s.every(x=>x===s[0]))f.push(V(a,b,c));
}
const adj=Array.from({length:14},()=>[]);
for(let e=0;e<21;e++){
 const [u,v]=f.map((x,i)=>x[e]?i:-1).filter(i=>i>=0);
 adj[u].push([v,e]);adj[v].push([u,e]);
}
const s=Array(14).fill(0);s[0]=1;const todo=[0];
for(const u of todo)for(const [v,e]of adj[u]){
 const t=-s[u]*f[u][e]*f[v][e];
 if(!s[v]){s[v]=t;todo.push(v);}else if(t!==s[v])throw Error("orient");
}

const T=[V(0,1,2),V(0,2,4)], C=[];
function walk(root,u,path,seen,mask,w0,w1){
 for(const [v,e] of adj[u]){
  const t=s[u]*f[u][e], m=mask|(1<<e), a=w0+t*T[0][e], b=w1+t*T[1][e];
  if(v===root&&path.length>=3&&path[1]<u){C.push([m,a,b]);}
  else if(v>root&&!(seen>>v&1))walk(root,v,[...path,v],seen|1<<v,m,a,b);
 }
}
for(let i=0;i<14;i++)walk(i,i,[i],1<<i,0,0,0);
const pop=new Uint8Array(1<<21);for(let i=1;i<pop.length;i++)pop[i]=pop[i>>1]+(i&1);
const all=C.map(x=>x[0]); const pr=C.filter(([m,a,b])=>a||b);
const gcd=(x,y)=>y?gcd(y,x%y):x;
if(pr.some(([m,a,b])=>gcd(Math.abs(a),Math.abs(b))!==1))throw Error("nonprimitive");
C.splice(0,C.length,...pr.map(x=>x[0]));
const h={};for(const m of C)h[pop[m]]=(h[pop[m]]||0)+1;C.sort((a,b)=>pop[a]-pop[b]);

const perms=[];
for(let a=1;a<7;a++)for(let b=0;b<7;b++)perms.push(E.map(([x,y])=>id((a*x+b)%7,(a*y+b)%7)));
function orb(m){const S=new Set();for(const p of perms){let q=0;for(let i=0;i<21;i++)if(m>>i&1)q|=1<<p[i];S.add(q);}return S;}
const out=[];
for(const model of [C,all]){
 const ans=[];
 for(let d=1;d<=6;d++)for(let k=Math.ceil(7*d/2);k<=21;k++){
 let B=[];
 for(let m=(1<<k)-1;m<1<<21;){if(model.every(q=>pop[q&m]>=d))B.push(m);const l=m&-m,r=m+l;if(!r)break;m=r|(((r^m)>>>2)/l);}
 if(B.length){let K=new Set(B),hh={};while(K.size){const m=K.values().next().value, s=orb(m);for(let q of s)if(!K.delete(q))throw Error("orbit");hh[s.size]=(hh[s.size]||0)+1;}ans.push([d,k,B.length,hh]);break;}}
 out.push(ans);
}
const expected=[[[1,5,42,{"42":1}],[2,8,126,{"42":3}],[3,12,140,{"14":1,"21":2,"42":2}],[4,15,63,{"7":1,"14":1,"21":2}],[5,19,21,{"21":1}],[6,21,1,{"1":1}]],[[1,8,50421,{"21":49,"42":1176}],[2,9,385,{"7":1,"21":4,"42":7}],[3,13,546,{"21":4,"42":11}],[4,15,42,{"7":1,"14":1,"21":1}],[5,20,21,{"21":1}],[6,21,1,{"1":1}]]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error('frontier or orbit census');
console.log(out);
```
