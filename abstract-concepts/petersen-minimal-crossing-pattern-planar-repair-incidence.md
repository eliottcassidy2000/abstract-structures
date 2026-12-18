# Petersen's minimum crossing patterns and planar repairs form a 4-regular incidence graph

[The independently checked planar repairs](https://github.com/eliottcassidy2000/math/blob/c2fe16b0b32b182f3fa16adbdedd00f5c63eb1cf/research/hardy-kuratowski-petersen-integral-planar-repair-threshold.md) give 60 ways to delete two edges and make Petersen planar. [Our marked crossing register](https://github.com/eliottcassidy2000/abstract-structures/blob/4ca1531f1a5e024a975ea6c092fe22376c48c797/abstract-concepts/kuratowski-petersen-integral-crossing-mark-and-parity.md) gives ten deletion checks spanning five binary constraints and one additional disjoint-pentagon constraint. Putting the two records together gives a complete finite classification, not just two coincident counts.

**There are exactly 60 labeled minimum two-crossing patterns, all in one automorphism orbit.** A pattern is an unordered pair of independent-edge crossing pairs, not a particular geometric placement. They use four distinct physical edges. Each pattern supplies four possible planar repairs by deleting one edge from each crossing. Conversely each of the 60 planar repairs is compatible with four distinct minimum crossing patterns. The resulting bipartite incidence graph is connected, on 120 vertices, of degree four on both sides. A coordinate example in the crossing-register note, under the 120 graph automorphisms, realizes every pattern with straight segments and integer coordinates. The earlier [one-bend payment lemma](https://github.com/eliottcassidy2000/abstract-structures/blob/4ca1531f1a5e024a975ea6c092fe22376c48c797/abstract-concepts/kuratowski-petersen-integral-crossing-mark-and-parity.md) or the [subsequent optimized bend construction](https://github.com/eliottcassidy2000/math/blob/240e20ddfb383a9fb5679bc581a28ce50f47e4b8/research/harborth-petersen-kuratowski-crossing-preserving-integral-bend-budget.md) also realizes each pattern with integer segment lengths, not necessarily with zero bends.

## Why the sixth check does not change the optimum

In any generic drawing, the parity board is invariant modulo the vertex-over-edge changes: a generic homotopy either creates or destroys two crossings of a fixed edge pair, or passes a vertex over a disjoint edge and toggles the prescribed pairs. All ten K₃,₃ deletion tests therefore read odd. With weight two there are precisely 60 candidate boards even under just those ten constraints, and every one has even disjoint-pentagon parity. The sixth invariant is redundant at this optimum but first rejects candidates at weight three:

| Number of crossing pairs in a binary board | Both types of checks pass | All deletion checks pass, pentagon check fails |
|---:|---:|---:|
| 0 or 1 | 0 | 0 |
| 2 | 60 | 0 |
| 3 | 1520 | 735 |
| 4 | 17340 | 21180 |

Only the weight-two boards are asserted here to be geometrically realized. Their 60 orbit representatives exhaust the competitors. Deleting one edge from each indicated crossing in a two-cross drawing gives a planar graph; computing the incidence on all candidate boards gives exactly four choices per repair, not merely mean four. The binary board model for higher weights ignores multiple crossings of the same pair.

### Three archive checks

- [July antipodal circuit rigidity](https://github.com/eliottcassidy2000/math/blob/7cd889a56af400ca0f77e86579b83f9a22d793a4/01-canon/theorems/THM-3003-antipodal-circuit-rigidity-and-the-multipole-spread-criterion.md): reversal can detect reciprocal symmetry in a coefficient circuit. Here the reduced support also has a rigidity phenomenon, but only at minimum weight; one heavier crossing is enough to reveal the unused invariant.
- [December blue overlap boards](https://github.com/eliottcassidy2000/math/blob/89cda834567c884fccdbf3b8017e6913245b9aa2/05-knowledge/results/tournament_dictionary_blue_nonplanar_minimal_moment_circuits_20261211.md): a minimum vertex budget can be blind to planarity until a different cost is read. Here the minimum-weight syndrome is blind to the sixth bit until the crossing budget is relaxed.
- [December Heawood/Petersen calibration](https://github.com/eliottcassidy2000/math/blob/03ebdb9b74072431871b96e5e68daae83b276fda/research/hardy-petersen-pentagon-phase-robust-edge-calibration.md): knowing a repair reduces, but need not determine, the hidden channel. Here the four compatible minimum patterns are exact alternatives, not four indistinguishable Euclidean embeddings of a fixed board.

## Replay

Coordinates and derivation of the binary masks (edge order outer, inner, spoke repeated around the rim) are in the [previous note](https://github.com/eliottcassidy2000/abstract-structures/blob/4ca1531f1a5e024a975ea6c092fe22376c48c797/abstract-concepts/kuratowski-petersen-integral-crossing-mark-and-parity.md). Mask i<10 comes from the K₃,₃ branch-path pairs after deleting vertex i. The final mask tests the two disjoint pentagons. The normalization simply orders the two edges inside each crossing and then the two crosses.

```js
const E=Array.from({length:5},(_,i)=>[[i,(i+1)%5],[5+i,5+(i+2)%5],[i,5+i]]).flat();
const H=["6628460372776624485376","32165352557412758243328","25826380094861619616489","1542754802341040296267","5315421214783298387358","30858945135296894730654","13299429189085451871977","18373025710501794415522","19102272950257484461628","383928045950887123157"].map(BigInt); H.push(19406648057162979435851n);
const key=(a,b)=>a<b?a+","+b:b+","+a, id=new Map(E.map(([a,b],i)=>[key(a,b),i]));
const Q=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(new Set([...E[i],...E[j]]).size===4)Q.push([i,j]);
const s=Q.map((_,i)=>H.reduce((a,w,j)=>a|Number((w>>BigInt(i))&1n)<<j,0));
const counts=[],pat=[];
for(let r=0;r<=4;r++){
 let h=[0,0];
 function dfs(i,r,x,sel){
  if(!r){if((x&1023)!==1023)return;h[x>>10]++;if(sel.length===2)pat.push(sel.map(j=>Q[j]));return;}
  for(let j=i;j<=Q.length-r;j++)dfs(j+1,r-1,x^s[j],[...sel,j]);
 }
 dfs(0,r,0,[]);counts.push(h);
}
if(JSON.stringify(counts)!=="[[0,0],[0,0],[60,0],[1520,735],[17340,21180]]")throw Error("syndromes");
const canon=p=>p.map(([a,b])=>key(a,b)).sort().join(";");
const a=[],used=new Set(),orbit=new Set();let ng=0;
function visit(){const i=a.length;if(i===10){
 ++ng;const perm=j=>id.get(key(...E[j].map(v=>a[v])));
 orbit.add(canon([[perm(3),perm(7)],[perm(4),perm(12)]]));return;
 }
 for(let j=0;j<10;j++)if(!used.has(j)&&a.every((v,l)=>id.has(key(i,l))===id.has(key(j,v)))){
  a.push(j);used.add(j);visit();a.pop();used.delete(j);
 }
}
visit();
if(ng!==120||orbit.size!==60||!pat.every(q=>orbit.has(canon(q))))throw Error("orbit");
const R=new Map(), rows=[];
for(const [a,b] of pat){
 if(new Set([...a,...b]).size!==4)throw Error("shared edge");
 rows.push(a.flatMap(i=>b.map(j=>{
  const k=key(i,j);if(!R.has(k))R.set(k,R.size);return R.get(k);
 })));
}
const adj=Array.from({length:120},()=>[]);
for(let i=0;i<60;i++)for(const j of rows[i]){adj[i].push(60+j);adj[60+j].push(i);}
const q=[0], seen=new Set(q);for(let i=0;i<q.length;i++)for(const j of adj[q[i]])if(!seen.has(j)){seen.add(j);q.push(j);}
if(R.size!==60||adj.some(a=>a.length!==4)||seen.size!==120)throw Error("incidence");

```
