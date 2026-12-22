# The complete optimal deltahedral contraction ladder and its two-mark symmetry lock

**Exact graph-theoretic result using the optimizing supports certified by [Shannon through twelve vertices](https://github.com/eliottcassidy2000/absolute-shtuka/blob/141ecc9a3fd6574bc179058ed57da1bffc667a00/research/shannon-project03-all-eight-deltahedra-icosahedral-contraction-bridge.md), [through ten](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83489fdd2e6c010b2682dededf1d8ff3d4945853/research/shannon-project03-deltahedra-tree-capacity-through-ten-vertices.md) and [through eight](https://github.com/eliottcassidy2000/absolute-shtuka/blob/75cfe65b92135c99a20e6f3150853015a34c5b68/research/shannon-project03-planar-rank-six-seven-exact-capacity-support.md).** No claim that capacity values themselves are preserved under contraction.

Every consecutive pair of unique maximizing planar supports, from the twelve-vertex icosahedron all the way down to the tetrahedron, is related by simple edge contraction. The entire ladder admits **24,883,200** ordered contraction histories on a fixed labeled icosahedron, and **207,360** histories up to its automorphism group. After the first two contractions the stabilizer is already trivial.

| source vertices | Aut(source) order | edges contracting to the next optimum | orbits (endpoint degrees; count) |
|--:|--:|--:|:--|
|12|120|30|(5,5);30|
|11|4|4|(5,4);4|
|10|16|8|(5,4);8|
|9|12|12|(5,4);12|
|8|8|6|(5,4);4; (4,4);2|
|7|20|5|(4,4);5|
|6|48|12|(4,4);12|
|5|12|6|(3,4);6|

Thus every rung but eight has a single successful-edge orbit; the snub disphenoid has two genuinely different routes (ratio 2:1 among labelled edge choices). No edge counts are inferred from numerical capacity coincidences. The exact adjacency isomorphism test exhausts every source edge.

## Two-mark lock

Take the first edge 0--6 in the twelve-vertex labeling of Shannon's note. Its four stabilizer elements act on the four successful second contractions transitively and faithfully. The four second edges are the original edges (2,8),(3,9),(8,10),(9,11); they are disjoint from (0,6). So 120 ordered two-edge flags are a single free orbit of Aut(icosahedron). Faithfulness also follows directly: an automorphism inducing the identity on the first contracted graph could only interchange the endpoints of 0--6 while fixing all other vertices. Their neighborhoods outside that edge are distinct, making such a swap impossible.

The next six contraction choices multiply by 8*12*6*5*12*6=207360. Since the first two marks already kill the stabilizer, every full flag is free, proving the stated counts.

The two disjoint original edges can be contracted in either order with the same ten-vertex simple graph. Each original edge is a legal first move. Thus the 60 unordered pairs of first-two marks form a single orbit with stabilizer two, which swaps the two marks. Giving the two edges distinct nondefault positive conductances produces an entirely asymmetric weighted icosahedron with just **two edits**. One edit cannot suffice, since an original edge stabilizer has order four. This does not achieve a cyclic critical group: the [four-edit cyclic repair theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6a6f50f1ea2d475cbf1639a090603ddb558770f9/research/euler-project03-icosahedral-four-edge-cyclic-repair.md) has a separate integral obstruction. Thus support symmetry, weighted asymmetry, and cyclic Smith repair have distinct exact budgets.

## Exact replay

```js
let S={"4":[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],"5":[[0,2],[1,2],[2,3],[0,3],[1,3],[3,4],[0,4],[1,4],[4,2]],"6":[[0,2],[1,2],[2,3],[0,3],[1,3],[3,4],[0,4],[1,4],[4,5],[0,5],[1,5],[5,2]],"7":[[0,2],[1,2],[2,3],[0,3],[1,3],[3,4],[0,4],[1,4],[4,5],[0,5],[1,5],[5,6],[0,6],[1,6],[6,2]],"8":[[0,1],[0,3],[0,4],[0,5],[0,6],[1,2],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[2,7],[3,5],[3,6],[3,7],[4,6],[5,7]],"9":[[0,3],[0,4],[0,5],[0,6],[0,8],[1,2],[1,4],[1,5],[1,7],[1,8],[2,3],[2,4],[2,6],[2,7],[3,5],[3,6],[3,7],[4,6],[4,8],[5,7],[5,8]],"10":[[0,3],[0,4],[0,5],[0,6],[0,8],[1,2],[1,4],[1,5],[1,7],[1,8],[2,4],[2,6],[2,7],[2,9],[3,5],[3,6],[3,7],[3,9],[4,6],[4,8],[5,7],[5,8],[6,9],[7,9]],"11":[[0,5],[0,6],[0,7],[0,8],[0,9],[0,10],[1,2],[1,3],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[2,8],[3,5],[3,6],[3,9],[4,7],[4,8],[4,10],[5,7],[5,9],[6,8],[6,9],[7,10],[8,10]],"12":[[0,6],[0,8],[0,9],[0,10],[0,11],[1,2],[1,3],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[2,8],[3,5],[3,6],[3,9],[4,7],[4,8],[4,10],[5,7],[5,9],[5,11],[6,8],[6,9],[7,10],[7,11],[8,10],[9,11],[10,11]]};
function ck(x){if(!x)throw Error("check")}
function adj(E,n){let A=Array.from({length:n},()=>Array(n).fill(0));for(let [i,j] of E)A[i][j]=A[j][i]=1;return A}
function isos(E,F,n,one=false){
 let A=adj(E,n),B=adj(F,n),d=A.map(x=>x.reduce((a,b)=>a+b)),e=B.map(x=>x.reduce((a,b)=>a+b)),p=Array(n).fill(-1),used=Array(n).fill(false),out=[];
 let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>e.filter(x=>x===d[i]).length-e.filter(x=>x===d[j]).length||d[j]-d[i]);
 function go(k){if(k===n){out.push(p.slice());return one}let i=order[k];for(let j=0;j<n;j++)if(!used[j]&&d[i]===e[j]&&order.slice(0,k).every(v=>A[i][v]===B[j][p[v]])){p[i]=j;used[j]=true;if(go(k+1))return true;p[i]=-1;used[j]=false}return false}
 go(0);return out;
}
function contract(E,[a,b]){if(a>b)[a,b]=[b,a];let f=x=>x===b?a:x>b?x-1:x;let M=new Map();for(let [i,j] of E){i=f(i);j=f(j);if(i===j)continue;if(i>j)[i,j]=[j,i];M.set(i+","+j,[i,j])}return [...M.values()]}
let hits={},aut={};
for(let n=4;n<=12;n++){aut[n]=isos(S[n],S[n],n);if(n===4)continue;hits[n]=[];for(let edge of S[n]){let p=isos(contract(S[n],edge),S[n-1],n-1,true)[0];if(p)hits[n].push({edge,p});}}
ck(String(Array.from({length:8},(_,i)=>hits[5+i].length))==="6,12,5,6,12,8,4,30");
ck(String(Array.from({length:8},(_,i)=>aut[5+i].length))==="12,48,20,8,12,16,4,120");
let ekey=e=>e.slice().sort((a,b)=>a-b).join();
for(let n=5;n<=12;n++){let unseen=new Set(hits[n].map(x=>ekey(x.edge))),os=[];while(unseen.size){let e=unseen.values().next().value.split(",").map(Number);let orbit=new Set(aut[n].map(g=>ekey(e.map(x=>g[x]))));for(let z of orbit)ck(unseen.delete(z));os.push(orbit.size)}ck(os.length===(n===8?2:1));if(n===8)ck(os.sort((a,b)=>a-b).join()==="2,4")}
// Fix the first edge and pull the four second contractions back to original edges.
let f=x=>x===6?0:x>6?x-1:x;
let p=hits[12].find(x=>ekey(x.edge)==="0,6").p;
let second=S[12].filter(e=>hits[11].some(x=>ekey(x.edge)===ekey(e.map(i=>p[f(i)]))));
ck(second.length===4&&second.every(e=>!e.includes(0)&&!e.includes(6)));
let stab=aut[12].filter(g=>ekey([g[0],g[6]])==="0,6");
ck(stab.length===4);
ck(new Set(stab.map(g=>ekey(second[0].map(x=>g[x])))).size===4);
let total=Object.values(hits).reduce((a,b)=>a*b.length,1);ck(total===24883200&&total/120===207360);
```

## Three archived structural lenses

- [May S357 Caccetta-Haggkvist return residue](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/caccetta-haggkvist-return-residue.md) distinguishes the first return from a count of later paths. Here the first two contractions already discharge the stabilizer, rather than waiting until the tetrahedron.
- [August signed C4 Berggren/Fibonacci cospan](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/berggren-wall-and-fibonacci-projective-cycles-share-one-signed-c4-class-codex-20260816.md) retains actual marked transition choices under a common quotient. The four second marks have a true regular action of the first-edge stabilizer, not merely a numerical four-state analogy.
- [June S547 doubled-prime reflection co-observer](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-n2q-the-qq-cycle-is-the-loneliest-configs-symmetry-s547.md) separates an unmarked geometry from its stabilizer after marking. Here distinct conductances mark an ordered pair and break symmetry with exact cost two.

The result is an exact nested-support diagram through the currently certified range, not extrapolation to larger vertex counts or global shtuka reconstruction.
