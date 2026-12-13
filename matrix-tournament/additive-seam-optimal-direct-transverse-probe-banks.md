# Exact direct-probe budget for transverse edits: ceil(12q/7)

Fix the known eight-flat optimum on q named rows (q a power of two, q≥64). A transverse edit is a nonzero covector on the three-bit quotient, as in the third cost. The exact budget is **ceil(12q/7) edge probes** for either of two tasks:

1. Nonadaptively recover a single transverse edit's row and covector, or report unchanged.
2. Detect unchanged versus one or two transverse edits on distinct rows. For this detection task the same optimum holds even for deterministic adaptive probes.

This closes the fixed-bank recovery bracket [12q/7,2q] in [Ramanujan's direct-edge note](https://github.com/eliottcassidy2000/math/blob/1c29d647425ef6b2bff51c03de940417ab81ed54/research/ramanujan_additive_seam_direct_edge_detection_banks_20261213.md). It does not claim the two-edit bank reconstructs both edits, or that adaptivity cannot help single-edit recovery.

## Why the two fixed-bank problems agree

The **seven** nonzero covectors on the quotient give seven possible single-star signatures at each row. Within one row, all seven differ exactly when its probed incident directions span the quotient. Between two different rows their stars share at most one tested edge, so two signatures can coincide only as a singleton on a shared edge. Such a collision cancels exactly in the sum of the two edits. Conversely, having every single signature nonzero and distinct ensures any two distinct-row edits have nonzero sum. Thus the same criterion solves both tasks. For adaptive detection the response history on an unchanged board is the all-zero path, and its probes must already satisfy that fixed-bank criterion.

Every row needs degree at least three and degree-three rows are independent: on a basis star every incident edge can be the sole changed edge. With a degree-three rows, the total degree is at least 4q−a and at least 6a (all 3a edges from low rows go to high rows). Taking the maximum and minimizing over a gives at least 24q/7, so there must be at least ceil(12q/7) edges.

## The seven-row building block

Give rows labels in F₂³ according to their original quotient class. Use K₄,₃ on low colors {0,1,2,3} and high colors {4,5,6}, omitting 7. At a low vertex its three distinct directions are all odd for the high-bit functional and form a basis. At a high vertex the four directions are the whole odd coset; their XOR is zero and they span. Every high signature is therefore nonzero and even, so it cannot collide with a low singleton. There are 12 edges. Translation of the chart gives the same gadget for any prescribed omitted color.

Writing q/8=7m+s, the powers of two give s∈{1,2,4}. Use m sets of eight seven-row blocks, one for each omitted color; these use 7m vertices of every color and 96m edges. The leftovers are:

- s=1: one eight-row, 14-edge gadget, one row of each color.
- s=2: two copies, 28 edges.
- s=4: the 11-row, 19-edge gadget below, plus three seven-row blocks omitting 0,1,2 respectively. The 11-row block has exactly one of each color plus an extra 0,1,2, so the four blocks use four of each color and 55 edges.

The budgets 14,28,55 are exactly ceil(96s/7). Distinct blocks have disjoint nonempty edge signatures, so they introduce no collisions. Color assignments in a gadget are all that matter: for each color use any unused named row from that original flat.

## Two small certificates

Vertices are numbered starting at zero. The eight-row gadget uses the vertex number as its color.
```js
const E8=[[3,0],[3,1],[3,4],[5,0],[5,1],[5,2],[6,1],[6,2],[6,4],[7,0],[7,2],[7,4],[0,1],[2,4]];
const color11=[4,0,2,7,5,1,3,6,2,0,1];
const E11=[[0,6],[0,8],[0,9],[1,7],[1,8],[1,10],[2,7],[2,9],[2,10],[3,9],[3,6],[3,10],[4,8],[4,6],[4,10],[5,8],[5,9],[5,7],[6,7]];
function parity(x){let p=0;for(;x;x&=x-1)p^=1;return p;}
function check(colors,edges){
 const seen=new Set();
 for(let v=0;v<colors.length;v++)for(let a=1;a<8;a++){
  const s=[];
  edges.forEach(([i,j],h)=>{
   if((v===i||v===j)&&parity(a&(colors[i]^colors[j])))s.push(h);
  });
  if(!s.length||seen.has(s.join()))throw Error([v,a,s]);
  seen.add(s.join());
 }
}
check(Array.from({length:8},(_,i)=>i),E8);
check(color11,E11);
if(E8.length!==14||E11.length!==19)throw Error("budget");
const hist=Array(8).fill(0);for(const x of color11)hist[x]++;
if(String(hist)!=="2,2,2,1,1,1,1,1")throw Error("colors");
```

## Adaptive recovery of one edit is exactly 3q/2 + 1

The nonadaptive distinction matters. Query the three Cayley basis matchings first (3q/2 edges). A nonempty signature of size at least two identifies its center and then the three basis bits identify its covector. A singleton is one shared edge with two possible centers. The form at either possible center is already uniquely determined: it evaluates one on the shared basis direction and zero on the other two. Probe from one candidate center along a direction other than the shared direction but with the same nonzero value (add a different basis direction). This edge is not incident to the other candidate, and its answer distinguishes them. So at most one more probe is needed. A zero signature means unchanged.

For the lower bound, any deterministic exact algorithm must use at least 3q/2 probes along the unchanged path: the queried directions must span the three-bit quotient at every vertex. If its entire worst-case budget were exactly 3q/2, the bank on that path would consist of degree-three basis stars. Let xy be its last query. There is a transverse edit at x whose unique changed probe in that bank is xy, and another at y with the same property. Both follow the unchanged history until the final probe and both change its answer. Nothing remains to distinguish them. Thus the exact adaptive worst-case recovery budget is **3q/2+1**. This does not contradict the larger adaptive detection budget for up to two edits: those two singleton explanations can cancel completely.

The same adaptive argument works for every quotient dimension d≥2, alongside [Nemenyi's general fixed-bank coefficient](https://github.com/eliottcassidy2000/math/blob/df870df4fa7fda1f4a0b7f907e9c31be1f248926/research/additive-seam-direct-edge-banks-all-quotient-dimensions.md): use d basis matchings, and in the singleton case add any other basis direction to the singleton's direction. The sharp adaptive single-edit recovery budget is **dq/2+1**. The last-probe obstruction uses degree-d basis stars and is unchanged.
