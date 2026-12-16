# Nine pooled cuts on the dodecahedron, but not by a one-bit Petersen lift

The test is **zero marked edges versus two distinct marked edges**, with one adversarially wrong reply. A physical query in this model is a freely chosen vertex cut: report the XOR of marks on its crossing edges. Queries are fixed and distinct. This is neither an individual-edge read nor the independently faulty hidden-merger-scale model.

## Exact budget

**The dodecahedron needs nine cuts.** In the [Petersen cut construction](https://github.com/eliottcassidy2000/math/blob/ca9cfcb702ba24ac6b946fed9a830feec6f42d28/research/moore-shared-edge-free-cut-decoder-hamming-seven.md), the budget was seven. As in that proof and the [cycle atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/35b6eae5af858af1722ef01ccd2d1a680d8509ea/concepts/cut-codes/moore-cycle-hamming-length-intervals.md), membership labels on vertices give edge names by endpoint XOR. Distinguishing the two promised worlds requires the edge names to have pairwise distance at least three. Eight coordinates do not suffice: the 30 disjoint radius-one balls would occupy 270 of the 256 points.

For the upper bound use the dodecahedral presentation G(10,2), with outer step 1, inner step 2, and ten spokes. This is the [oriented-square Platonic double cover](https://github.com/eliottcassidy2000/math/blob/fdaf0354b8d0c2c6d0ea9b7eb972f29993f13221/05-knowledge/results/riemann_pollock_oriented_square_dodecahedral_lift_20261211.md); see also the graph identification in [Beyond symmetry in generalized Petersen graphs](https://link.springer.com/article/10.1007/s10801-023-01282-y). The following five-bit vertex names produce 30 distinct edge names:
```
outer:  3, 7,  5, 5, 10, 19, 20, 31, 5, 23
inner: 24,24, 13, 6,  3, 21, 21,  2, 9, 18
```
(The two unused edge names are 13 and 24. Vertex names need not be distinct.) Encode the vertex names with the binary shortened Hamming code whose check columns, read as four-bit integers, are (1,2,4,8,5,6,7,9,10). The first four columns are independent. Encoding is linear, and every pair of columns is nonzero and distinct, so the 30 distinct edge names now have mutual distance at least three. The nine coordinates give distinct nonempty physical cut boundaries, verified below.

## Why the cover itself does not transport the decoder

For any double cover of a simple graph B, suppose both lifts of each vertex v retain its old address a(v) and get k new bits. Write s(v) for the XOR of the new bits on the two lifts of v. The new chunks of the **two lifted signatures on uv differ by s(u) XOR s(v)**. The edge voltage cancels; it makes no difference which sheet connects to which. If old signatures are distinct on base edges, all lifted signatures are distinct iff s is a proper coloring by at most 2^k colors. Thus the least possible number of new raw bits is ceiling(log₂ chi(B)). This is a theorem about address separation before Hamming encoding, not an assertion about an optimal redundancy code with frozen physical queries.

For Petersen, one such bit can retain at most 15+MaxCut(Petersen)=27 distinct addresses. The 12 pentagons cover each edge four times, so at least three edges are uncut in any two-coloring. The cut with mask 116 in the order outer 0..4 then inner 0..4 crosses twelve edges. Two extra bits can lift the addresses because Petersen is cubic and 3-colorable (even the greedy four-color bound suffices).

A second obstruction: of the ten Petersen fibers, an address bank with **only one extra bit** must alter the old four-bit address on at least three fibers, even when it may alter just one endpoint of a fiber. Otherwise the untouched induced base graph would be bipartite on at least eight vertices. A Petersen independent set is a pairwise-intersecting collection of 2-subsets of a five-set. Its size is at most four, and each size-four collection is a full star: two intersecting pairs plus a pair missing their common element can only form a triangle of pairs, of size three. Two full stars always share a pair. Therefore a bipartite induced graph has at most seven vertices.

The nine-cut optimum comes from rebuilding the five-bit addresses upstairs, not adding a sheet bit downstairs. This is a genuine change at the pentagon → cubic Moore graph → Platonic cover transition: cycle closure controls whether a list can integrate, whereas a cover additionally constrains which edge names may share a prefix. It does not import the merger-scale feedback bound, supply a literal Collatz-table pooled read, or give a result about Collatz convergence.

## Exact replay

```js
const A=[3,7,5,5,10,19,20,31,5,23,24,24,13,6,3,21,21,2,9,18];
const H=[1,2,4,8,5,6,7,9,10], E=[];
for(let i=0;i<10;i++) E.push([i,(i+1)%10],[10+i,10+(i+2)%10],[i,10+i]);
const enc=x=>16*x+H.slice(4).reduce((p,c,j)=>p^((x>>j&1)?c:0),0);
const W=E.map(([u,v])=>enc(A[u]^A[v]));
const w=x=>x.toString(2).replace(/0/g,"").length;
const C=H.map((_,j)=>W.reduce((m,x,i)=>m|((x>>j&1)<<i),0));
if(new Set(W).size!==30 || W.some((x,i)=>W.slice(i+1).some(y=>w(x^y)<3))
   || C.includes(0) || new Set(C).size!==9) throw Error("dodecahedron");
const P=[];
for(let i=0;i<5;i++) P.push([i,(i+1)%5],[5+i,5+(i+2)%5],[i,5+i]);
if(P.filter(([u,v])=>((116>>u)^(116>>v))&1).length!==12) throw Error("cut");
```
