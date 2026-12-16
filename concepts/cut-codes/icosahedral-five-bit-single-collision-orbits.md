# Exactly which pair can collide in a five-bit icosahedral edge bank?

The [Platonic face-pool comparison](https://github.com/eliottcassidy2000/math/blob/3b4a3fb2ea80a52a399a38982d1fd77b900c2966/research/platonic-face-pools-one-error-fixed-budget.md) shows that the icosahedral graph cannot give all 30 edges different five-bit XOR names. It is the dual of the dodecahedron, so this is an obstruction for a **face** bank on the dodecahedron, not for its [primal vertex bank](https://github.com/eliottcassidy2000/abstract-structures/blob/f6e0d9908065767e916c1ea8f543491dc5d83786/concepts/cut-codes/dodecahedron-nine-pooled-cuts-and-petersen-cover-obstruction.md). The [Petersen hemi-dodecahedron comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/f9047cf115b2de83dbcdd5abe417ce9707a18dd1/abstract-concepts/petersen-hemi-dodecahedron-seven-face-pools.md) has dual K6; it does not inherit this obstruction.

**Exact classification.** The 435 unordered pairs of distinct icosahedral edges split into eight symmetry orbits. Exactly two orbits, of sizes 60 and 15, can be the *only* colliding pair under a five-bit vertex labeling. The other six orbits cannot be the sole collision. Every edge can be deleted to make five-bit separation possible, but every pair cannot be chosen as the one to exempt.

Using poles 10 and 11 and two rings 0..4 and 5..9, one representative from each feasible orbit is:
- (10,0) with (5,6): label the vertices in order 0..11 by 1,2,4,8,16,23,22,15,21,11,0,24.
- (10,0) with (11,7): label them by 1,2,4,8,16,8,15,26,7,30,0,27. This is the antipodal pair: the antipode of 0 is 7.

The first type has two XOR labelings up to affine changes of coordinates with the graph fixed; the second has four. These are geometrically different placements, not merely different Hamming checks.

**Pooled reads.** If the promise rules out one of those 75 particular two-edge patterns, the five-bit bank detects every remaining two-edge pattern with no lie. Encoding it in a [9,5,3] shortened Hamming code gives nine distinct fixed face pools for one wrong reply on that restricted promise. The original graph has 30 signatures, and the five-bit bank has exactly 29 distinct ones. This does not settle whether the unrestricted one-error face-pool optimum is nine or ten, since a nine-bit bank of rank six or more need not separate a whole linear code.

## Exhaustive certificate

An address is a vertex word; an edge name is endpoint XOR. For a nominated pair (a,b), leave out b from the injectivity check and require the XOR on the symmetric difference of the endpoints of a and b to vanish. Normalize vertex 10 to zero. If the assigned labels span the first k coordinates, any fresh label outside their span can be set to basis vector e_k: the linear transformations fixing the span pointwise are transitive on outside vectors. Choose the next vertex deterministically by smallest current domain after this quotient, breaking ties by index. Domain sizes are invariant under the permitted coordinate changes. The recursion therefore handles all colorings, including repeated vertex addresses, and gives one representative per affine class. This quotients memory only, not a face query.

```js
const E=[];
for(let i=0;i<5;i++) E.push([10,i],[11,i+5],[i,(i+1)%5],
  [i+5,(i+1)%5+5],[i,i+5],[i,(i+4)%5+5]);
const nbr=E=>Array.from({length:12},(_,u)=>E.filter(e=>e.includes(u)).map(([x,y])=>x^y^u));
const N=nbr(E), aut=[];
function perm(P,U){
 if(P.length===12){aut.push(P);return;}
 const i=P.length;
 for(let j=0;j<12;j++)if(!(U>>j&1)&&P.every((v,k)=>N[i].includes(k)===N[j].includes(v)))
   perm([...P,j],U|1<<j);
}
perm([],0);
const maps=aut.map(P=>E.map(([u,v])=>E.findIndex(e=>e.includes(P[u])&&e.includes(P[v]))));
const orbits=new Map();
for(let a=0;a<30;a++)for(let b=a+1;b<30;b++){
 const key=Math.min(...maps.map(P=>30*Math.min(P[a],P[b])+Math.max(P[a],P[b])));
 const o=orbits.get(key)??{a,b,n:0};o.n++;orbits.set(key,o);
}
function search(a,b){
 const B=E.filter((_,i)=>i!==b), N=nbr(B), lab=Array(12).fill(-1);
 const D=E[a].concat(E[b]).reduce((s,v)=>s^(1<<v),0);
 let count=0; lab[10]=0;
 function dfs(left,span,used){
   if(!left){count++;return;}
   let U=-1,V,M=33,free=0,xor=0;
   for(let i=0;i<12;i++)if(D>>i&1){if(lab[i]<0)free|=1<<i;else xor^=lab[i];}
   if(!free&&xor)return;
   for(let u=0;u<12;u++)if(lab[u]<0){
     const nb=N[u].map(v=>lab[v]).filter(x=>x>=0),out=[];
     for(let x=0;x<Math.min(32,span+1);x++){
       if(free===(1<<u)&&x!==xor)continue;
       let m=used,yes=true;
       for(const y of nb){const z=1<<(x^y);if(m&z){yes=false;break;}m|=z;}
       if(yes)out.push([x,m]);
     }
     if(!out.length)return;
     if(out.length<M){M=out.length;U=u;V=out;}
   }
   for(const [x,m] of V){lab[U]=x;dfs(left-1,x===span?span*2:span,m);lab[U]=-1;}
 }
 dfs(11,1,0);
 return count;
}
const results=[...orbits.values()].map(({a,b,n})=>[n,search(a,b)]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
if(aut.length!==120||JSON.stringify(results)!==JSON.stringify([[15,4],...[...Array(6)].map(()=>[60,0]),[60,2]]))
  throw Error(JSON.stringify(results));
const W=[[1,2,4,8,16,23,22,15,21,11,0,24],[1,2,4,8,16,8,15,26,7,30,0,27]];
for(const [i,L] of W.entries()){
 const s=E.map(([u,v])=>L[u]^L[v]);
 if(new Set(s).size!==29||s[0]!==s[i?13:3])throw Error("bad witness");
 const H=[5,6,7,9,10],enc=x=>16*x+H.reduce((q,c,j)=>q^((x>>j&1)?c:0),0);
 const C=Array.from({length:9},(_,j)=>s.reduce((m,x,i)=>m|((enc(x)>>j&1)<<i),0));
 if(C.includes(0)||new Set(C).size!==9)throw Error("duplicate query");
}
```
