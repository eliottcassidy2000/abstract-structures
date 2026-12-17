# Tournament cycle refinement: converse seam obstruction and its exact repair

The spherical count is a **dual graph** count: subdividing every icosahedral face at frequency f gives F=20f² triangles. Its dual graph has F vertices and 3F/2 edges, so its binary cycle rank is F/2+1. The change from f to kf is 10f²(k²−1); the primal graph gives a different count. Dual face boundaries give one generator per primal vertex with their all-ones relation. See the [original Caspar–Klug paper](https://www.rpgroup.caltech.edu/virus_bootcamp/assets/pdfs/caspar.pdf) for the triangulation convention.

## A tournament seam with an exact price

Take odd n≥3 and the cyclic tournament T on Z/n: i→j iff the forward distance is in 1,…,(n−1)/2. Replace i with a transitive k-tournament, all inter-fiber directions inherited. Let π collapse fibers. Work on binary cycles of the underlying graph (even edge sets), not on directed cycles over the integers. Let B denote its full graph and B₀ the skeleton after deleting all edges inside fibers. On edges π sends external edges to their coarse edge and internal edges to zero. These are chain maps, hence also maps on cycle spaces.

The rotation ρ(i,a)=(i+1,a) preserves arcs, and σ(i,a)=(−i,k−1−a) reverses all arcs. Rotation-equivariant lifts exist for every k: use a single common clone in every fiber. If k is odd, take the middle clone to commute with σ as well. In contrast, **if k is even, no σ-invariant cycle in B₀ maps to the outer n-gon c**. This rules out nonlocal linear or nonlinear equivariant sections on B₀ alike. In any σ-invariant fine cycle, choose one vertex from each two-element vertex orbit and sum its even degree modulo 2. A pair of distinct edges exchanged by σ contributes 0, so there are evenly many fixed edges, all joining a swapped pair. For any σ-invariant fine edge set, the parity on a fixed coarse edge is the number of its fixed fine edges mod 2. Exactly one edge of c is fixed by σ, giving an odd sum: contradiction.

**Restoring within-fiber edges repairs this exactly, at a minimum of n such edges for the rotation-and-converse invariant lift of c.** Choose two clone positions a,b exchanged by reversal. For a coarse cycle x use external edge a_u b_v for each coarse arc u→v in x. At u add a_u b_u if the outdegree of u in x is odd. The same parity is its indegree since x is an even edge set. This closes the cycle, and the parity equality makes the rule commute with converse. The rule is linear, rotation-equivariant, and πL=id, so every fine cycle decomposes uniquely as Lπz + (z+Lπz). In particular, every chosen old linear readout, such as a sheet bit, is recovered on the old register; this is not a claim about any new geometric sheet. The n connectors in L(c) attain the lower bound: no connector is impossible by the skeleton obstruction, and rotation forces any nonempty set of connectors to occur in orbits of size n. Thus on five fibers the exact cost is five. The repair is of a section, not of a seam-local simplicial vertex retraction on an icosahedral grid.

For the full blow-up, the new free cycle dimensions are binom(nk,2)−nk−binom(n,2)+n = n(k−1)(n(k+1)−3)/2. For five fibers this is 10k²−5k−5 in the skeleton, plus 5 binom(k,2) connector dimensions in the full graph; equivalently, the skeleton formula in general is binom(n,2)(k²−1)−n(k−1). Here “plus” counts new independent dimensions, not that every connector is itself a cycle.

## Symmetry of a marked spherical tournament carrier

No honest finite tournament automorphism group has even order: an involution would interchange a pair while preserving its directed arc. In characteristic two any linear left inverse with invariant linear support rules can therefore be averaged over such a group. For an actual obstruction keep converse, or encode spherical geometry in a marked partial orientation. Full A₅ cannot act faithfully on a completed tournament even allowing global converse: the sign homomorphism A₅→C₂ must be trivial, reducing to the odd-order obstruction.

The fivefold count is exact. Give the three barycentric ranks (old vertices, edges, faces) cyclic cross-color directions, and carry the actual incidence flags as marks. Their sizes are 10f²+2,30f²,20f²; a nontrivial fivefold rotation fixes just the two poles among vertices, no old edges or faces, and just the pole pair among within-color pairs. Thus the within-color pair orbit count is (sum binom(color size,2)+4)/5=140f⁴−2f²+1. Each orbit contributes one independent direction bit (no odd-order stabilizer swaps a pair). The number of labeled C₅-equivariant tournament completions of this carrier is exactly 2^(140f⁴−2f²+1). This does not imply the unmarked cyclic triples are the incidence flags.

## Archive crosswalk

- [March S48: uniform-hypergraph enumerator](https://github.com/eliottcassidy2000/math/blob/dc29df04e3e5993ca0493e041e1c65d89a67c530/04-computation/k_uniform_hypergraph_enum.py): Independent subset orbits drive Burnside; transfer the same orbit bookkeeping to the fivefold tournament completions below.
- [March: connected 6-uniform census](https://github.com/eliottcassidy2000/math/blob/9df5801f0611ec34405a84f5c90a7820ffff63c2/04-computation/b_connected_6uniform.txt): Connected component is a separate test, not supplied by orbit count.
- [April: hypergraph enumeration challenge](https://github.com/eliottcassidy2000/math/blob/ca38e476380f790c585c83a55550197cb7168705/03-artifacts/hypergraph-enumeration-challenge.tex): Inverse Euler transform separates connected blocks, unlike forgetting the original block labels.
- [May S95: endpoint collisions](https://github.com/eliottcassidy2000/math/blob/0bef8c6c6ebeb96d57cea6cc6145baa3b8aa87ca/07-reflections/endpoint-collisions-as-incidence-not-adjacency-s95.md): Three-owner seams can have any of 0,1,2,3 pair adjacencies; a seam is a marked incidence, not an inferred clique.
- [June S574: runner obligation hypergraph](https://github.com/eliottcassidy2000/math/blob/70e7729f4082c794a282d2169e4a73c8bcee1c48/07-reflections/lrc-obligation-hypergraph-private-pivots-s574.md): The speed/clock incidence is not the pair graph; a private obligation can be used as a named observable.
- [July: Kikuchi even-cover probe](https://github.com/eliottcassidy2000/math/blob/f9870965f45cc8d1ba386331a331f6fc47e60446/05-knowledge/hypotheses/HYP-7027-even-cover-kikuchi-bridge-t1540-probe.md): Even covers are binary incidence kernels; the proposed extensions in this note are not theorems. Transversal summing here gives an explicit dual obstruction to lifting a kernel vector.
- [July THM-2305: canonical handoff hypergraph](https://github.com/eliottcassidy2000/math/blob/85a30e68a5fa7f5f91990ac1d2e05de1492ff5bf/01-canon/theorems/THM-2305-canonical-blocker-word-handoff-hypergraph.md): A return in the quotient is not necessarily a realized return; both incoming and outgoing handoff supports matter.
- [September THM-4307: residual covers](https://github.com/eliottcassidy2000/math/blob/f9d08f0980049bf06e1072c6ad3ccee5a5265197/01-canon/theorems/THM-4307-lrc14-endpoint-595-support-threshold-residual-hypergraph-compression.md): Threshold compression needs a named repair family for exact recovery; compares with the explicit connector repair.
- [October THM-4803: intransitivity and modular trees](https://github.com/eliottcassidy2000/math/blob/62430ddb33e685494ae50f00d05e24c837bb3e02/01-canon/theorems/THM-4803-intransitivity-is-the-relation-modulo-its-modular-tree-and-a000568-from-the-prime-cycle-index-census.md): Cyclic triples recover modular structure but lose converse at prime nodes and order at linear nodes. Our older state needs the orientation used to assign its ports.
- [November S309: changing-module hypergraph seams](https://github.com/eliottcassidy2000/math/blob/0360192113ba3d05ef04d95b909136797177fad3/05-knowledge/results/session309_changing_module_returns_20261113/HYPERGRAPH_SEAMS.md): Disjoint triangle packing gives a quantitative spine, while the changing-run observer has to retain the seam.
- [December: marked flag tournament triangle banks](https://github.com/eliottcassidy2000/math/blob/9743a3b94d9f3987bad0b41211af86a87fe0127f/research/gauss-absolute-shtuka-marked-tournament-hypergraph-torsion-test.md): The three ranks of a barycentric carrier give fixed cross-color directions; the incidence flags have to remain marked.
- [December: elliptic moving palettes](https://github.com/eliottcassidy2000/math/blob/2d009221c70a07885111cc90bafa5a286292f05d/05-knowledge/results/kaczynski_elliptic_moving_palette_hypergraph_covers_20261211.md): Prime-labeled edges genuinely arise as Frobenius-orbit hitting data, but extension degree and number of charts are different costs.
- [December: Pasch trade](https://github.com/eliottcassidy2000/math/blob/009f42ee057f73b4910a319b3d7967f6cad62a00/research/hypergraph-pasch-trade-pairwise-gram-frobenius-marked-cokernel.md): Pair Gram data can hide a binary torsion bit; the seam retains actual incidences rather than just sizes.
- [December: marked triangle Čech defect](https://github.com/eliottcassidy2000/math/blob/51fc614b025566270b326ea791aa457fe6cd8154/research/absolute-shtuka-marked-triangle-cech-defect-frobenius-price.md): A contractible marked triangle can have integral gluing torsion; binary splitting neither constructs the arithmetic object nor substitutes for integral transport.

## Replay

For five odd n through 11 and k through 12, check the projection and generator equivariance on all star-triangle basis cycles plus the outer cycle, 1,200 cases. These are independent arithmetic checks of the explicit formula; the impossibility uses the transversal argument above.

```js
console.log((()=>{
function check(n,k){
const N=n*k,vid=(i,j)=>i*k+j,E=(a,b)=>a<b?a*N+b:b*N+a,is=x=>[Math.floor(x/N),x%N];
const R=x=>((Math.floor(x/k)+1)%n)*k+x%k,S=x=>((n-Math.floor(x/k))%n)*k+k-1-x%k;
const red=x=>Math.floor(x/k);
function lift(C){
 const L=new Set(), flip=(a,b)=>{if(a!==b){let x=E(a,b);if(L.has(x))L.delete(x);else L.add(x);}};
 for(let [x,y] of C){if((y-x+n)%n>(n-1)/2)[x,y]=[y,x];const a=(k-1)>>1,b=k-1-a;flip(vid(x,a),vid(y,b));flip(vid(x,a),vid(x,b));}
 return L;
}
const eq=(a,b)=>a.size===b.size&&Array.from(a).every(x=>b.has(x));
let checks=0;
const outer=Array.from({length:n},(_,i)=>[i,(i+1)%n]);
for(const C of [outer,...Array.from({length:n-1},(_,i)=>Array.from({length:n-2-i},(_,j)=>[[0,i+1],[i+1,i+j+2],[0,i+j+2]])).flat()]){
 const l=lift(C),P=new Set(),degree=new Uint8Array(N);
 for(let x of l){const [a,b]=is(x);degree[a]^=1;degree[b]^=1;if(red(a)!==red(b))P.add(Math.min(red(a),red(b))*n+Math.max(red(a),red(b)));}
 if(degree.includes(1)||!eq(P,new Set(C.map(([a,b])=>Math.min(a,b)*n+Math.max(a,b)))))throw Error("cycle or projection");
 for(let op of [R,S])if(!eq(new Set(Array.from(l,x=>{const [a,b]=is(x);return E(op(a),op(b));})),lift(C.map(([a,b])=>[red(op(a*k)),red(op(b*k))]))))throw Error("equivariance");
 checks++;
}
if(Array.from(lift(outer)).map(is).filter(([x,y])=>red(x)===red(y)).length!==(k%2?0:n))throw Error("connector count");
return checks;
}
let total=0;for(let n of [3,5,7,9,11])for(let k=1;k<=12;k++)total+=check(n,k);return total;
})());
```
