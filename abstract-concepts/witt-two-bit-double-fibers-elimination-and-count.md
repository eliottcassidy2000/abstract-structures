# Eliminate double fibers in the two-coordinate packing test

The [mixed-mark singleton criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b699d064e244637b47fcd3d97b54403f00b5fa1f/sources/split-witt-two-coordinate-mixed-mark-singleton-exact-criterion.md) reduces two new coordinates to a signed four-color problem once the named contact matching has been selected. Double fibers can be included without adding any colors or variables to that problem.

Let S and D be the singleton and double base addresses. In the two-bit suffix square write bar(t)=t XOR 11. A legal packing forbids distance two, so contacts always form a matching. Every double fiber is a single suffix edge, and both its centers are unmarkable. Forbid any distance-one pair incident to a double address; their internal contact is already forced. All other named contacts are singleton–singleton and use the previous criterion.

1. Form the graph on D whose edges are base distance two. It must be bipartite. On each component choose a bipartition bit e(d).
2. For each singleton s at distance two from a double d in this component, record the pulled suffix t(s) XOR (11·e(d)).
3. Within each component, forbid any two pulled suffixes from being complementary. This is a constraint on the singleton variables alone: the two original suffixes must not be complementary for equal bipartition bits, and must not be equal for opposite bits. Keep constraints even when the two appearances belong to one singleton.

These tests, together with the ordinary singleton test, are necessary and sufficient for the named lift. They add only the equality/complementarity prohibitions that the signed four-color formulation already allows. Given an accepted singleton coloring, each double component independently contributes 4, 2, or 1 completions according as the number of distinct pulled suffixes is 0, 1, or 2. The total number of available marks is |S|−2|J|, where J is the named singleton matching.

## Why the elimination works

If the base distance is one, every suffix vertex is at suffix distance one from some endpoint of a double edge: one endpoint has each parity. Therefore a distance-two child pair is unavoidable. If the base distance is two, precisely coincident suffixes are forbidden. Between double addresses, disjoint suffix edges must be opposite parallel edges, so the double-edge pair toggles along every distance-two edge. This makes bipartiteness necessary and sufficient before testing the singleton neighbors.

Write the actual double edge at d as E XOR (11·e(d)). Each pulled singleton label must lie in the opposite edge, the complement of E as a subset of the suffix square. A set of square vertices lies in one edge iff it has no pair of complementary vertices. Such a set has zero, one, or two vertices, with respectively four, two, or one containing edges. This also proves the count, including components with no singleton attachments. Changing the initial bipartition just complements all labels in that component and leaves the test unchanged.

## Obstructions and replay

Two doubles at 000,011 and a singleton at 101 already fail. The double graph is bipartite, but the singleton sees both of its sides and supplies a complementary pair of pulled labels by itself. There are arbitrarily long minimal all-double obstructions as well: in dimension r take the two-bit indicator words of the edges of an odd coordinate cycle C_r, r≥5. The double graph is exactly C_r, so every proper subset passes but the whole set fails.

This replay compares the reduced count with a direct physical-word search on all 6,561 absent/single/double supports of Q₃, retaining each named singleton matching. Exactly 259 supports are feasible (including empty); 80 of the 6,050 mixed supports are feasible, with 3,249 physical lifts over all supports and 415 feasible support/matching pairs.

```js
function replay(){
const w=x=>{let k=0;for(;x;x&=x-1)k++;return k};
const E=[[0,1],[0,2],[1,3],[2,3]];
let feasible=0,total=0,mixed=0,mixedFeasible=0,matchingChecks=0;
for(let id=0;id<6561;id++){
 let z=id,S=[],D=[];
 for(let x=0;x<8;x++){let t=z%3;z=(z-t)/3;if(t===1)S.push(x);if(t===2)D.push(x);}
 if(S.length&&D.length)mixed++;
 let brute=new Map(),fast=new Map();
 function add(M,J,t=1){const k=J.slice().sort((a,b)=>a-b).join(',');M.set(k,(M.get(k)||0)+t)}
 function physical(i,L,J){
  const A=S.concat(D);if(i===A.length){add(brute,J);return;}
  const x=A[i];
  for(const suffix of i<S.length?[[0],[1],[2],[3]]:E){
   const words=suffix.map(a=>4*x+a);
   if(words.some(a=>L.some(b=>w(a^b)===2)))continue;
   const K=J.slice();
   for(const a of words)for(const b of L)if(w(a^b)===1)K.push(8*Math.min(a>>2,b>>2)+Math.max(a>>2,b>>2));
   physical(i+1,L.concat(words),K);
  }
 }
 physical(0,[],[]);
 if(!D.some(x=>S.concat(D).some(y=>w(x^y)===1))){
  const c=new Map(),B=[];let ok=true;
  for(const x of D)if(!c.has(x)){c.set(x,0);const comp=[x];B.push(comp);
   for(const a of comp)for(const b of D)if(w(a^b)===2){
     if(!c.has(b)){c.set(b,c.get(a)^1);comp.push(b);}
     else if(c.get(a)===c.get(b))ok=false;
   }
  }
  function reduced(i,L,J){
   if(i===S.length){
    let f=1;
    for(const C of B){let pulled=new Set();
     for(const x of C)S.forEach((y,j)=>{if(w(x^y)===2)pulled.add(L[j]^(3*c.get(x)));});
     let b=[...pulled];
     if(b.some(t=>pulled.has(t^3)))return;
     f*=b.length===0?4:b.length===1?2:1;
    }
    add(fast,J,f);return;
   }
   for(let a=0;a<4;a++){
    if(L.some((b,j)=>w(S[i]^S[j])+w(a^b)===2))continue;
    const K=J.slice();L.forEach((b,j)=>{if(a===b&&w(S[i]^S[j])===1)K.push(8*S[j]+S[i]);});
    reduced(i+1,L.concat(a),K);
   }
  }
  if(ok)reduced(0,[],[]);
 }
 if(brute.size!==fast.size||[...brute].some(([J,m])=>fast.get(J)!==m))throw Error(id);
 matchingChecks+=brute.size;
 if(brute.size){feasible++;if(S.length&&D.length)mixedFeasible++;}
 total += [...brute.values()].reduce((a,b)=>a+b,0);
}
return {feasible,total,mixed,mixedFeasible,matchingChecks};
}
console.log(replay());
```

Archive lenses: [every-prefix Pascal reserve](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/05-knowledge/results/nemenyi_gilbreath_pascal_prefix_minimum_constant_drive_exact_20261212.md) makes retaining the marked address essential; [six-comb seam drift](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/01-canon/theorems/THM-1199-six-comb-weighted-seam-drift.md) shows why actual edge owners matter; [the Berggren exact and reduced sheets](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/research/ramanujan_berggren_smith_pair_integral_decoder_local_sheet_law.md) distinguish data sufficient for integral reconstruction from a residual sheet sign. The present elimination is finite, not an arithmetic gluing criterion.
