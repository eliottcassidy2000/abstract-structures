# Petersen has one good two-crossing pattern up to relabeling

The [marked integral-drawing calculation](./integral-drawing-kuratowski-crossing-flow-resistance.md) found two real-independent crossing switches with a coupled integer minimum. Is that just the particular coordinate example? **No: in a good two-crossing drawing of Petersen, the pair of crossing pairs has one orbit under graph automorphisms.** Hence its two-crossing unit-resistor signature and joint integrality lattice are forced, up to naming and orienting the crossings. This says nothing about length-weighted resistors. The result uses the finite rotation census below, not Kintali's preprint.

Here “good” means transverse crossings of nonadjacent edges, no triple intersections, no self-crossing, and any edge pair crosses at most once. Of the 75 unordered pairs of disjoint edges, choose two distinct pairs (2,775 selections). If they share an edge, test both orders of crossings on that edge. Using Petersen as the disjoint-pair graph on 2-subsets of 5 labels, permutations of those labels give the full automorphism action (in fact using this subgroup already suffices). The 2,775 selections split into 34 orbits; only one orbit, of size 60, admits a planarization with the required alternation. Its representative has crossing pairs (07,15) and (26,34), with vertices the lexicographically ordered 2-subsets of {0,1,2,3,4}. No shared-edge choice passes.

To see why the audit suffices, replace both crossings by vertices. The planarization has 12 vertices and 19 edges. Each original cubic vertex has two cyclic orders; each crossing vertex has two alternating cyclic orders (the two half-edges of each original strand must be opposite). For a candidate, enumerate all 2¹² rotation assignments. Faces are the orbits of the rotation after reversing the dart. For a connected orientable ribbon graph, exactly nine faces is equivalent to genus zero. A genus-zero embedding with those local alternating orders can be converted to a good drawing by replacing the artificial degree-four vertices by transverse crossings within disjoint disks. Only the two mirror rotations (masks 902 and 3193 in the replay) pass for the successful representative.

This strengthens the [two-edge planar repair census](https://github.com/eliottcassidy2000/math/blob/c2fe16b0b32b182f3fa16adbdedd00f5c63eb1cf/research/hardy-kuratowski-petersen-integral-planar-repair-threshold.md): merely having a planar graph after deleting two edges does not specify which strands cross or their alternating local rotations. It also separates this topological result from the [paid-circle control](https://github.com/eliottcassidy2000/math/blob/9fe80880c207f01128f6fdfc8807fa9e1b7139ff/research/fermat-pollock-six-slot-local-classification-and-kuratowski-paid-circle.md), where requiring a convex circular order costs additional crossings.

Concretely the real quadratic form can always be written (3/2)m₁²+(19/13)m₂², and its exact integer-attainment lattice may be marked by 13|m₂ and m₁≡2(m₂/13) mod 4. The different real coefficients actually distinguish the two crossings intrinsically. We get a forced coupling, not an artefact of the original drawing's coordinates.

```js
function audit(){
 const V=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)V.push([i,j]);
 const E=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)
   if(V[i].every(x=>!V[j].includes(x)))E.push([i,j]);
 const A=[];for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)
   if(E[i].every(x=>!E[j].includes(x)))A.push([i,j]);
 const perm=[];
 function go(x,r){if(!r.length)perm.push(x);else for(const a of r)go([...x,a],r.filter(b=>b!==a));}
 go([],[0,1,2,3,4]);
 const action=perm.map(p=>{
   const v=V.map(([a,b])=>V.findIndex(y=>y.includes(p[a])&&y.includes(p[b])));
   return E.map(([a,b])=>E.findIndex(y=>y.includes(v[a])&&y.includes(v[b])));
 });
 const key=x=>x.map(a=>a.slice().sort((a,b)=>a-b).join(",")).sort().join("|");
 function rotations(X,reverse){
   const darts=Array.from({length:12},()=>[]),strand=[[],[]];let id=0;
   for(let e=0;e<15;e++){
     const i=X.map((y,j)=>y.includes(e)?j:-1).filter(j=>j>=0);
     if(i.length===2&&reverse)i.reverse();
     const p=[E[e][0],...i.map(j=>j+10),E[e][1]],base=id;
     for(let j=0;j+1<p.length;j++){darts[p[j]].push(id);darts[p[j+1]].push(id+1);id+=2;}
     i.forEach((q,j)=>strand[q].push([base+2*j+1,base+2*j+2]));
   }
   for(let i=0;i<2;i++){const [[a,b],[c,d]]=strand[i];darts[i+10]=[a,c,b,d];}
   const result=[];
   for(let m=0;m<4096;m++){
     const r=new Uint8Array(id),seen=new Uint8Array(id);let faces=0;
     darts.forEach((d,i)=>d.forEach((a,j)=>r[a]=d[(j+((m>>i&1)?1:d.length-1))%d.length]));
     for(let j=0;j<id;j++)if(!seen[j]){faces++;for(let q=j;!seen[q];q=r[q^1])seen[q]=1;}
     if(faces===9)result.push(m);
   }
   return result;
 }
 let orbits=0;const seen=new Set(),good=[];
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
   const X=[A[i],A[j]],k=key(X);if(seen.has(k))continue;orbits++;
   const O=new Set(action.map(p=>key(X.map(a=>a.map(e=>p[e])))));
   for(const k of O)seen.add(k);
   const r=rotations(X,false),s=X[0].some(a=>X[1].includes(a))?rotations(X,true):[];
   if(r.length||s.length)good.push({edges:X.map(a=>a.map(e=>E[e])),rotations:r,reverse:s,orbit:O.size});
 }
 return {candidatePairs:seen.size,orbits,good};
}
console.log(audit());
```
