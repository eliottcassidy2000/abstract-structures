# A 3→5 geometric test of the merger read budget: pentagons share bits

Start from the [Berggren, Platonic, and Petersen 3→5 dictionary](https://github.com/eliottcassidy2000/math/blob/f4f1133ff859e5e3057b8a8412d0d65784088a5cc/05-knowledge/results/three_to_five_duality_berggren_platonic_petersen_faces_20261208.md) and the [physical disjoint-band Collatz tariff](https://github.com/eliottcassidy2000/math/blob/e3346d3d4650a495406b4431989df251f8d3fea3/research/collatz-hidden-scale-adaptive-one-bit-error-exact-budget.md). The 3-to-5 geometry is real in its own category: the right-triangle Gram boundary is the Euclidean circle; the five Platonic integer angle signatures are on the spherical side. The Berggren child ports and the spherical signatures are not the same objects. The dodecahedral antipodal quotient supplies a separate physical carrier, Petersen, with complementary pentagons and five joining spokes.

**New exact binary model.** Each spoke is one possible hidden scale; its two ends encode the two classes A and B, one in each pentagon. Exactly one vertex is hidden, and a read of an edge returns 1 iff the hidden vertex is incident to that edge. No edge may be read twice. With one wrong bit, detecting the class (not the vertex) takes **eight fixed or eight adaptive reads**. The disjoint Collatz bank at five scales costs 15 fixed and 10 adaptive; this eight-read graph does **not** claim those new shared bits exist physically in that Collatz bank. Its additional operation is explicit: a pentagon edge reads either of two neighboring scales of the same class.

## Exact eight in the class-only game

For a fixed set of edges, the strings for opposite-class vertices must have Hamming distance at least three, and this suffices under one error. If h spokes are chosen, sum these required distances over the five paired A/B endpoints. The sum is 2|F|−2h, since every selected edge contributes to two degrees, and a selected spoke is subtracted twice from its own pair. Consequently 2|F|−2h≥15 and |F|≥8+h. In particular any eight-edge optimum uses no spokes. To attain eight, take all five edges of one pentagon and any three-edge cover of the other. In one class each word has weight two, in the other at least one, and the supports are disjoint across classes. The same fixed proof gives n+ceil(n/2) for two disjoint n-cycles joined by any perfect matching.

For the adaptive lower bound, use a finite minimax recurrence over the 15 distinct edges, with separate masks for candidates still compatible with no error and with exactly one. The depth-seven result is false (99,591 recursive visits and 10,087 memoized states in the displayed implementation). A fixed plan already gives depth eight. This exact certificate does not assert an adaptive formula for arbitrary two-cycle carriers.

```js
const edges=[];
for(let i=0;i<5;i++)
  edges.push([i,(i+1)%5],[i,i+5],[i+5,(i+2)%5+5]);
const masks=edges.map(([a,b])=>(1<<a)|(1<<b)), memo=new Map();
function win(q,x,y,d) {
  const z=x|y;
  if(!(z&31)||!(z&992))return true;
  if(!d)return false;
  const key=[q,x,y,d].join();
  if(memo.has(key))return memo.get(key);
  for(let i=0;i<15;i++)if(q>>i&1){
    const s=masks[i], r=q^(1<<i);
    if(win(r,x&~s,(y&~s)|(x&s),d-1)&&
       win(r,x&s,(y&s)|(x&~s),d-1)){
      memo.set(key,true);return true;
    }
  }
  memo.set(key,false);return false;
}
if(win(32767,1023,0,7))throw Error("unexpected depth");
```

## When the task is presence versus absence instead

Permit a null state giving all zeros, and ask either for presence or for the exact hidden vertex. For any simple graph on N vertices that has a spanning 2-factor plus a disjoint perfect matching, the exact fixed cost is **3N/2**, and the exact adaptive cost is **N+2** for *both* objectives. This includes the tetrahedron (6/6), cube (12/10), Petersen (15/12), and dodecahedron (30/22). In this theorem N is the number of possible hidden vertices, not the number of scale pairs.

*Fixed:* every vertex has to be covered at least three times to separate its word from zero. The spanning cubic subgraph does this, and two different vertex words in it have distance at least four.

*Adaptive lower bound:* on the truthful null transcript, every vertex must be covered twice, so at least N reads. If this transcript stops at a length ≥N+1, flip its last bit. Some vertex has exactly one earlier zero hit and is newly eliminated at the last query, so after the flip it and the null state both remain feasible. One further query is needed. If the null transcript stops at exactly N, every vertex has exactly two hits. The final edge has two endpoints each with one earlier hit. On flipping its last reply, both endpoints and the null state remain feasible. Each endpoint requires a further edge; a distinct edge cannot hit both endpoints in a simple graph. Thus at least N+2 reads here as well.

*Adaptive upper bound:* read the N edges of the 2-factor. If all are zero, certify null. Otherwise record the first edge that answered one and additionally read the two matching edges incident to its endpoints. The candidate pair at these endpoints now has full weight three; each other vertex has at least its two cycle bits. Between one endpoint of the first edge and another candidate the distance is at least three. If neither of two candidates touches that first edge, the observed one is already their sole allowed error, so all their other reports are truthful; their distinct cycle incidence vectors then separate them. The null state is also separated: it gets at most one one, and an endpoint whose edge supplied the only one must have two other zero reports. A nonendpoint could only fit null-like reports by a false positive at the first edge and would need both its cycle ones as well. This proves exact location as well as detection.

## Why the Moore jump matters here

For the degree-two diameter-two Moore graph C5, every hidden vertex has only two incident bits, and presence cannot be certified under one lie. Even in the two-color, always-present version any nonconstant coloring has an opposite-class cycle edge, and its endpoints' codewords differ in only two positions. The jump to degree three supplies the first robust local incidence. Pentagonal geometry then supplies a two-factor plus matching and an actual way to share checks across scales. Its complement matching provides adaptive repairs in the null game; in the two-color game the five spokes impose the fixed distance lower bound even though none is queried.

The graphs and their query incidences are explicit. There is no inference that a particular Pythagorean triangle has five children, or that the needed shared checks occur automatically among literal Collatz table cells. To transfer the eight-read result to a table problem, find actual physical bit positions with these across-scale truth tables and preserve their interpretation in the same two endpoint classes.
