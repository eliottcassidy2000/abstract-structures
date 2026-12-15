# Three batches achieve the exact odd mixing budget, without repeated reads

**Independent upper proof and a batch bound for the abstract named-edge mixing model.** Start with the [triangle-shear lift card](https://github.com/eliottcassidy2000/abstract-structures/blob/11b0c88b7412af3639706f37fee3fa6b0a8ff5e8/abstract-concepts/signed-wedge-rail-wheel-and-triangle-lift-repair.md) and [Kaczynski's noisy matching model](https://github.com/eliottcassidy2000/math/blob/513a8afba8de2c57606ed194ee5a6d3dd7df9927/research/bott-complete-mixing-graph-adaptive-one-error-exact-even.md). An unknown graph on K_n has a known feasible binary boundary. A probe reads one named edge and at most one answer can be wrong. Agreeing with [Ramanujan's nested split proof](https://github.com/eliottcassidy2000/math/blob/5ad8a5f1e46bb0b3df98fca32a5a13c6bd65e2bb/research/ramanujan_odd_complete_mixing_graph_minimax_one_lie.md) and [Shannon's unread-path proof](https://github.com/eliottcassidy2000/math/blob/b3f56c1af925e15a0bdde5922e962b99b95481ce/research/bott-complete-mixing-graph-adaptive-one-error-exact-odd.md), the odd-order optimum for n≥11 is E−(n−1)/2+1. The addition here: **at most three nonadaptive batches with feedback only between batches**, and no edge is repeated.

Let n=2m+1≥11, E=binom(n,2), k₀=E−m. Partition the atoms into a triple, two quartets, and m−5 pairs. The first batch reads every cross-block edge. Exactly 3+6+6+(m−5)=m+10 edges are omitted, leaving eleven probes under the claimed budget. Within a block, all known crossing bits are subtracted from the target boundary. The parity of the resulting whole-block residual detects a lie on a crossing edge: exactly its two endpoint blocks are odd, or the entire transcript is clean.

## Branch A: the crossing lie is detected

All subsequent reads are truthful. An unaffected block of size s is decoded by all edges outside any spanning tree, costing d_s=binom(s,2)−s+1 reads; finish the tree by parity. In each of the two affected blocks there is exactly one vertex whose residual was inverted by the crossing lie. In batch two read inside that block all edges except a maximum matching. The matching-pair and optional singleton residuals identify the cell containing the erroneous endpoint. If this is a pair, read its omitted edge in batch three, which fixes the precise endpoint; if a singleton, use no extra read. Other omitted edges are reconstructed by parity. Flip the known crossing response between the two found endpoints. In an affected triple or quartet this takes at most d_s+2 reads, and in an affected pair at most d_s+1. The sum of all d_s is 1+3+3=7, so at most eleven reads after batch one.

## Branch B: the first batch is clean

Use batch two to read the complements of perfect matchings in both quartets (eight probes in parallel). A nonzero pair-syndrome in a quartet names its two affected pairs, and proves the only lie was already spent there. In batch three read its two omitted edges and one triple edge (then infer the other two). If neither quartet has nonzero syndrome, both are clean, so use batch three to read all three edges in the triple. Its boundary-compatible graphs are complements of each other on those three edges, so majority after subtracting a legal reference graph corrects one lie. The pairs never need an internal probe. This is eleven additional reads in either case.

The batching distinction is strict for **this initial partition**: even given a clean first batch, a single remaining fixed batch must protect against a lie in any of the three still-unknown blocks. In each quartet any fixed once-only bank omitting an edge leaves a triangle at distance at most two, so all six edges of each quartet are needed; the triple needs all three by the same argument. Thus fifteen would be required in one final batch, versus eleven with feedback. This does **not** assert a universal two-batch lower bound for other initial read sets.

## Exact boundaries (known lower bounds, included for comparison)

The source truthful-prefix lemma requires k₀ probes before the last one, even with repeats. At n=5,7,9 its bound k₀+1 fails the [adaptive transcript-volume test](https://ems.press/content/serial-article-files/45347?nt=1#page=3): the known boundary has 2^(E−n+1) possible graphs, each needing q+1 distinct leaves in a padded depth-q binary tree. Plugging q=k₀+1 gives 10≤8, 20≤16, 34≤32, all false. A maximum matching followed by at most two corrective reads attains k₀+2. At n=3 the triple has just two complementary graphs and its three bits suffice. See also [Euler's simultaneous K5 count](https://github.com/eliottcassidy2000/math/blob/101f8e152804341ce0d0d1420575dda07b5c7ac2/research/tetrahedral-mixing-adaptive-six-lie-budgets.md).

### Three archive connections
- [Paley–Ising chord-pair census](https://github.com/eliottcassidy2000/math/blob/4f9b2e397d077e741aa6016c287b3ae970d6b587/05-knowledge/results/ising_phase_transition.out): enumerating pairs in their respective orbits keeps distinctions that a total count erases. The crossing syndrome retains a pair of block addresses, so only those blocks pay the extra cost.
- [Ford/Farey harmonic layers](https://github.com/eliottcassidy2000/math/blob/9fc7193f92dba0483fa965653b613fb1ba47044e/05-knowledge/results/ford_farey_ferrers_harmonic_eleven_20261208.md): factor layers recover a period without the nominal top layer. Here a small bank of within-block reads recovers all omitted edges without querying whole blocks.
- [Scalar-orbit valuation banks](https://github.com/eliottcassidy2000/math/blob/0f57f70131eb02f2ba8d97d4aa28afcf2f4e4568/research/p-option-scalar-orbit-valuation-query-budgets.md): the difference between fixed and adaptive budgets depends on which local branch is named. Here it is exactly the two implicated blocks that select which final reads are worth spending.

This checks the graph of lift differences, not the number of physical reads needed to observe a general Bott lift. The replay uses distinct edge probes and enumerates every possible lie time for fifteen input graphs at each displayed order (7,485 trials). Its internal ordering within the described batches has no effect on their chosen queries.

```js
function run(n,seed,lie){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 const K=new Map(E.map(([a,b],i)=>[a*n+b,i])); const ix=(a,b)=>K.get(Math.min(a,b)*n+Math.max(a,b));
 const bit=E.map(()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>31;});
 const bd=Array(n).fill(0),z=Array(E.length).fill(-1);
 E.forEach(([a,b],i)=>{bd[a]^=bit[i];bd[b]^=bit[i];});
 let calls=0,spent=false;const touched=new Set();
 const read=e=>{if(touched.has(e))throw ["repeat",n,e];touched.add(e);return bit[e]^+(++calls===lie);};
 const res=v=>E.reduce((s,[a,b],i)=>s^((v===a||v===b)&&z[i]>0?1:0),bd[v]);
 const par=S=>S.reduce((s,v)=>s^res(v),0);
 const vertices=Array.from({length:n},(_,i)=>i);
 const parts=(S,k)=>Array.from({length:Math.ceil(S.length/k)},(_,i)=>S.slice(i*k,(i+1)*k));
 const cross=(S,T)=>S.flatMap(a=>T.map(b=>ix(a,b)));
 const inside=S=>S.flatMap((a,i)=>S.slice(i+1).map(b=>ix(a,b)));
 const fill=S=>{for(let i=1;i<S.length;i++)z[ix(S[0],S[i])]=res(S[i]);};
 const clean=S=>{for(const e of inside(S.slice(1)))z[e]=read(e);fill(S);};
 function matching(S){
  const pairs=parts(S,2);
  for(let i=0;i<pairs.length;i++)for(let j=0;j<i;j++)for(const e of cross(pairs[i],pairs[j]))z[e]=read(e);
  return pairs;
 }
 function affected(S){
  const sides=matching(S),B=sides.find(X=>par(X));
  if(!B)throw "missing odd block";
  if(B.length===2)z[ix(...B)]=read(ix(...B));
  const e=B.find(v=>res(v));
  for(const A of sides)if(A!==B&&A.length===2)z[ix(...A)]=res(A[0]);
  return e;
 }
 function fromMatching(sides){
  const D=sides.filter(X=>par(X));
  if(D.length){if(D.length!==2)throw "bad syndrome";
   for(const B of D)if(B.length===2)z[ix(...B)]=read(ix(...B));
   const u=D[0].find(v=>res(v)),v=D[1].find(v=>res(v));z[ix(u,v)]^=1;spent=true;
  }
  for(const B of sides)if(B.length===2&&z[ix(...B)]<0)z[ix(...B)]=res(B[0]);
 }
 if(n<11||(n%2===0)){fromMatching(matching(vertices));}
 else {
  const X=[vertices.slice(0,4),vertices.slice(4,8),vertices.slice(8,11),...parts(vertices.slice(11),2)];
  for(let i=0;i<X.length;i++)for(let j=0;j<i;j++)for(const e of cross(X[i],X[j]))z[e]=read(e);
  const D=X.filter(B=>par(B));
  if(D.length){
   if(D.length!==2)throw "cross syndrome";
   for(const B of X)if(!D.includes(B))clean(B);
   const u=affected(D[0]),v=affected(D[1]);z[ix(u,v)]^=1;
  } else {
   const quartets=X.slice(0,2).map(B=>matching(B)); for(const P of quartets)fromMatching(P);
   const T=X[2];if(spent)clean(T);else{
     const y=res(T[1]),w=res(T[2]),e=ix(T[1],T[2]); z[e]=+(read(e)+(read(ix(T[0],T[1]))^y)+(read(ix(T[0],T[2]))^w)>=2);fill(T);
   }
   for(const B of X.slice(3))clean(B);
  }
 }
 if(z.some((b,i)=>b!==bit[i]))throw [n,seed,lie,z,bit];return calls;
}
let checks=0, maxima={};
for(const n of [3,5,7,9,11,13,15,21]){
 const E=n*(n-1)/2, k=E-(n-1)/2, lim=k+(n>=11||n===3?1:2);
 let mx=0;
 for(let seed=1;seed<=15;seed++)for(let lie=0;lie<=lim;lie++){
  mx=Math.max(mx,run(n,seed,lie));checks++;
 }
 if(mx!==lim)throw [n,mx,lim];maxima[n]=mx;
}
console.log({checks,maxima});
```
