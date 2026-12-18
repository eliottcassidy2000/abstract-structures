# Exactly sixteen straight integral frames cover Petersen's sixty planar two-edge repairs

This closes [Cauchy's 16–18 bracket](https://github.com/eliottcassidy2000/math/blob/60cb076c924d133c84bb183cf173486efb8544f8/research/cauchy-petersen-common-integral-repair-frames.md). Restricting every frame to four repairs needs eighteen; allowing three-repair frames drops the minimum to **sixteen**. A frame draws all original Petersen edges straight, with integer coordinates and lengths. A repair leaves a plane drawing after deleting two edges without moving the vertices.

**Lower bound.** The repaired edge pairs are two-vertex covers of the crossing graph. Petersen minus one edge is nonplanar, so there is no one-vertex cover. If the crossing graph has disjoint edges, every two-vertex cover must select one vertex from each; otherwise the nonisolates form a triangle or star, and the star is excluded. Hence four is the maximum and only two disjoint crossings alone attain it. By the [crossing census](https://github.com/eliottcassidy2000/abstract-structures/blob/d0a4f2d8ddb429a38ce0ea5d7e659c6ca62bc17d/abstract-concepts/petersen-minimal-crossing-pattern-planar-repair-incidence.md), all such patterns are in one Petersen automorphism orbit. Fifteen frames would have to partition the sixty repairs into four-repair blocks. The replay checks all branches of this exact cover and none succeeds (54 recursive calls in the given ordering).

**Upper bound.** Twelve four-repair frames and four three-repair frames partition the repairs. The smaller frames are not subsets of saturated blocks. Their crossing graphs are two three-edge paths and two triangles. Three coordinate witnesses and their relabelings are checked below. A tiny generic perturbation preserves the strict orientation signs and removes concurrent crossings.

The coordinates certify crossings, not lengths. As in Cauchy's proof, apply [Corvaja–Turchet–Zannier, Theorem 1](https://link.springer.com/article/10.1007/s10711-025-01019-0) while inserting vertices: at most three neighbors are already placed because Petersen is cubic. Add auxiliary rational centers when fewer than three neighbors are fixed; choose three noncollinear centers. Subtracting squared-distance equations shows that the points supplied by density have rational coordinates. Keep each vertex in a small open neighborhood preserving the drawing type. One common scaling clears coordinates and lengths.

The [six-label repair chart](https://github.com/eliottcassidy2000/math/blob/c178c8b2b45bdf0145d1156782e6cd0938cd4167/research/petersen-planar-repair-graph-is-line-k6.md) also gives a separate test for the optimal crossing patterns: four cross-side adjacencies, exactly one within-side adjacency, and each opposing pair independent in the original Petersen graph. A finite check gives 180 diamonds and retains 60 after the original-edge test.

Archive crosswalk: [antipodal circuit rigidity](https://github.com/eliottcassidy2000/math/blob/7cd889a56af400ca0f77e86579b83f9a22d793a4/01-canon/theorems/THM-3003-antipodal-circuit-rigidity-and-the-multipole-spread-criterion.md) for tight support; [blue overlap moment circuits](https://github.com/eliottcassidy2000/math/blob/89cda834567c884fccdbf3b8017e6913245b9aa2/05-knowledge/results/tournament_dictionary_blue_nonplanar_minimal_moment_circuits_20261211.md) for a second geometric readout; [Heawood/Petersen phase calibration](https://github.com/eliottcassidy2000/math/blob/03ebdb9b74072431871b96e5e68daae83b276fda/research/hardy-petersen-pentagon-phase-robust-edge-calibration.md) for the distinction between repair and recovery. These are drawing results, not Pollock summand bounds or a verification of Kintali's general preprint.

## Exact replay (JavaScript)

```js
const E=[[0,1],[5,7],[0,5],[1,2],[6,8],[1,6],[2,3],[7,9],[2,7],[3,4],[8,5],[3,8],[4,0],[9,6],[4,9]];
const boards=[[[12,46],[30,44],[49,46],[6,1],[32,35],[0,47],[30,38],[32,48],[25,26],[31,44]],[[30,38],[25,26],[6,1],[49,46],[29,37],[31,44],[0,47],[32,35],[32,48],[12,46]],[[31,44],[32,48],[0,47],[25,26],[30,38],[32,35],[49,46],[31,45],[6,1],[30,44]]];
const cert=[[0,[9,7,5,0,4,6,2,8,1,3]],[0,[3,2,1,0,4,8,7,6,5,9]],[0,[2,1,0,4,3,7,6,5,9,8]],[0,[5,8,3,2,7,0,6,4,1,9]],[0,[0,1,2,7,5,4,6,3,9,8]],[1,[9,7,5,0,4,6,2,8,1,3]],[2,[0,4,9,7,5,1,3,6,2,8]],[0,[0,1,2,3,4,5,6,7,8,9]],[0,[2,1,0,5,7,3,6,4,8,9]],[0,[3,8,5,0,4,2,6,7,1,9]],[2,[0,4,9,6,1,5,3,7,8,2]],[0,[0,5,8,6,1,4,7,3,9,2]],[0,[0,1,6,8,5,4,2,9,3,7]],[1,[5,7,9,6,8,0,2,4,1,3]],[0,[6,1,0,5,8,9,2,4,7,3]],[0,[8,5,0,1,6,3,7,4,2,9]]];
const key=q=>[...q].sort((a,b)=>a-b).join(",");
const edge=new Map(E.map((e,i)=>[key(e),i]));
const Q=[];for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)
 if(new Set([...E[i],...E[j]]).size===4)Q.push([i,j]);
const R=Q.filter(([i,j])=>E[i].some(a=>E[j].some(b=>edge.has(key([a,b])))));
if(R.length!==60)throw Error("repair count");
function cross(P){
 const o=(i,j,k)=>{const [a,b]=P[i],[c,d]=P[j],[e,f]=P[k];return (c-a)*(f-b)-(d-b)*(e-a);};
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let k=j+1;k<10;k++)if(!o(i,j,k))throw Error("collinear");
 return Q.filter(([i,j])=>{const [a,b]=E[i],[c,d]=E[j];return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0;});
}
const hits=b=>R.flatMap((r,i)=>b.every(q=>r.some(j=>q.includes(j)))?[i]:[]);
const all=(1n<<60n)-1n,mask=S=>S.reduce((m,i)=>m|(1n<<BigInt(i)),0n);
const F=cert.map(([p,a])=>hits(cross(a.map(i=>boards[p][i]))));
if(F.length!==16||F.filter(r=>r.length===4).length!==12||F.filter(r=>r.length===3).length!==4||
 F.reduce((m,r)=>m|mask(r),0n)!==all)throw Error("cover witness");
const b=cross(boards[0]),P=[],a=[];
function go(){const j=a.length;if(j===10){P.push(E.map(e=>edge.get(key(e.map(v=>a[v])))));return;}
 for(let i=0;i<10;i++)if(!a.includes(i)&&a.every((v,l)=>edge.has(key([i,v]))===edge.has(key([j,l])))){a.push(i);go();a.pop();}}
go();
const U=[...new Set(P.map(p=>mask(hits(b.map(q=>q.map(i=>p[i]))))))];
if(U.length!==60)throw Error("four-repair blocks");
const watch=R.map((_,i)=>U.filter(b=>b&(1n<<BigInt(i))));
let nodes=0;
function tile(M){nodes++;if(!M)return true;let next=null;
 for(let i=0;i<60;i++)if(M&(1n<<BigInt(i))){
   const L=watch[i].filter(b=>(b&M)===b);if(!L.length)return false;
   if(!next||L.length<next.length)next=L;
 }
 return next.some(b=>tile(M^b));
}
if(tile(all))throw Error("15-frame exclusion");
console.log(nodes);
```
