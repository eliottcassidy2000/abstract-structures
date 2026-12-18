# Routing named contacts through cube doubling: exact cycle-space obstruction

The [one-shore eight-cube frontier](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/research/split-witt-eight-cube-complete-frontier-and-one-sided-extension.md) tracks the number of contacts, and [the four saturated profiles](https://github.com/eliottcassidy2000/math/blob/ff74a9a2efec486fefbbfede0b449cf64845a73a/research/hardy-split-witt-eight-cube-saturated-contact-orbits.md) show why directions left behind by that count matter. [Euler's doubling map](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbc08a89b02e490ef7b2eed493cdb45c474de29d/sources/split-witt-doubling-lift-preserves-named-contact-matching.md) and [Shannon's one-coordinate descent](https://github.com/eliottcassidy2000/abstract-structures/blob/bfa3c11a2cc5c567f06193d9ba2f74a8630577c7/abstract-concepts/split-witt-one-coordinate-signed-cycle-descent.md) give the two operations. Here is their joint named-direction law. The resource distinction is the one in [local updates versus global reads](../concepts/local-update-global-read/README.md): the scalar count uses only common slots, while routing uses a global consistency check.

## The exact test for one seed edge

Let adjacent seed centers be x and y=x+e_i in the d-cube, with addition in F2. A child is (u,u+x) or (v,v+y) respectively. Prescribe supports S,T in the quotient of the address u by coordinate i; over each occupied slot choose exactly one representative. The child parity is the seed parity. For two children of the same seed their distance is twice the address distance, so the address set must be independent.

For q,q' adjacent in the quotient cube, independence within either support says the omitted bits must differ. Accordingly on each connected component of the induced cube graph on S or T those bits are the known parity of the quotient slot plus one freely chosen phase. All other pairs in one support impose no additional condition.

Between the two seed fibers distance is wt(u+v)+wt(u+v+e_i). A contact occurs exactly at a common slot. It runs in the second copy of coordinate i if the omitted bits agree, and the first copy if they differ. Thus a routing design does not change the contact count.

Make a bipartite multigraph whose vertices are the components of S and T, and whose edges are common slots, joining the components containing that slot. A prescribed first-copy label 1, second-copy label 0, is feasible exactly if its XOR around every cycle is zero, including length-two cycles of parallel edges. Indeed each label is the XOR of its two endpoint phases; integrate on a spanning forest to obtain the converse. The number of lifts of a feasible direction labeling is 2 to the power of the number of graph components, including isolated component-vertices. At full support there is exactly one direction choice for the entire seed edge (the two phases are independently free before fixing the direction).

Different seed edges can be routed independently in any valid center packing: the seed contacts form a matching, any two distinct same-parity seeds have distance at least four, and every child distance is at least the corresponding seed distance. The proof is finite; it does not provide cross-prime gluing or a new unconstrained large-cube frontier.

## Every bipartite constraint graph, and a sharp four-slot witness

Given a simple bipartite graph with a left and b right labels, use at most a+b quotient coordinates. For each i, put the base slot (e_i,0) in S, and for each j put (0,e_j) in T. Put (e_i,e_j) in both exactly when ij is an edge. Each S component is the star of one left label, and each T component the star of one right label; at different labels the fixed unit coordinates are distance two apart. The component contact graph is exactly the input graph, with named edges. In particular arbitrary even chordless cycles occur, so any bounded-length cycle checklist can miss an obstruction. One bad label on such a cycle cannot be detected by testing any proper subset of its labels.

For the 4-cycle, in a 5-bit address put the omitted bit at value 16 and use S={1,2,5,9,6,10}, T={4,8,5,9,6,10}. Exactly the eight even-parity strings are realized on the slots (5,9,6,10). In particular a single first-copy contact and three second-copy contacts cannot be made there, even though any three of those requests are feasible. There are 16 independent pairs of lifts before imposing the routing. This is a new obstruction after one has a legal lift and knows its contact matching, as opposed to the one-coordinate criterion for whether a lift exists at all.

## Known locations versus wrong reports

The realizable direction strings are exactly the binary cut space of the component multigraph. Thus their minimum nonzero Hamming distance is the smallest edge cut of any nontrivial component, with multiplicity of parallel edges counted. Write this distance as λ. Unique recovery of the direction string against at most t wrong reports and e flagged erasures is possible exactly when 2t+e<λ. The triangle inequality after deleting erased positions proves sufficiency. For necessity erase up to e positions of a minimum cut and split the remaining differing positions into two sets of size at most t to make an ambiguous report. This also shows why knowing the location of an erased direction and correcting a wrong direction have different costs.

The zero-error test is linear-time by propagation, but finding the closest feasible string at arbitrary error level is NP-hard as dimension varies. Start from [unweighted Max-Cut](https://doi.org/10.1016/0304-3975(76)90059-1). Subdivide each edge uv with a new node w, prescribe on uw label 0 and on vw label 1. For fixed original phases both edges are satisfied if the endpoints differ, otherwise the best choice of w misses exactly one. The subdivision is bipartite, so the universal star construction above realizes it as explicit cube fiber supports of polynomial input size. The decision version at a given error budget is in NP by supplying the phases. This establishes a finite decoding complexity boundary, not a polynomial-hierarchy separation.

## Exact scalar budget inside a fixed doubled seed

The scalar law was also obtained in the [concurrent partial-fiber and array gluing note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/80b0c7ac4e7109b9f5a20d71d89d31883e4eae80/sources/split-witt-doubling-exact-fiber-and-array-gluing.md), which further treats varying base menus.

A seed with s isolated centers and c contacts in dimension d has slot capacity B=2^(d−1) per center. There is no improvement by choosing nonparity address sets if only the scalar counts matter. For a pair of adjacent seeds occupied by a,b children, the fewest possible contacts is max(0,a+b−B), since each occupies at most one child per quotient slot. This bound is achieved by supports of sizes a,b with the smallest possible intersection, taking each within a parity section. Every isolated seed can carry any number up to B independently (take a subset of a parity class). Hence across all sublifts over that fixed seed, at total occupancy N the maximum number of marks is min(N,2(s+c)B−N), for 0≤N≤(s+2c)B. Fill the s singles and the c pair budgets up to (s+c)B without contacts, then pay one matched pair per added child. The common-even construction followed by deletions already attains this scalar frontier; the new information is what it does and does not reconstruct about named directions.

## Replay

```js
const parity=x=>{let y=0;for(;x;x&=x-1)y^=1;return y};
const wt=x=>{let y=0;for(;x;x&=x-1)y++;return y};
// d=5, seed centers 0 and 16; quotient slots use four lower bits.
const S=[1,2,5,9,6,10], T=[4,8,5,9,6,10], slots=[5,9,6,10];
const assign=(U,d)=>{
 const R=[];for(let h=0;h<(1<<U.length);h++){
 const F=U.map((u,i)=>u+((h>>i&1)<<(d-1)));
 if(F.every((u,i)=>F.every((v,j)=>i===j||wt(u^v)>=2))) R.push(F);
 }return R;
};
function scan(S,T,slots,d){
 let labels=new Set(), left=assign(S,d), right=assign(T,d), e=1<<(d-1);
 for(const U of left)for(const V of right){
  let list='',c=0;
  for(let i=0;i<U.length;i++)for(let j=0;j<V.length;j++){
   let z=U[i]^V[j], delta=wt(z)+wt(z^e);
   if(delta===1)c++;
  }
  for(const q of slots)list+=Number(!!((U[S.indexOf(q)]^V[T.indexOf(q)])&e));
  if(c!==slots.length)throw Error('unexpected contacts');
  labels.add(list);
 }
 return {left:left.length,right:right.length,labels:[...labels].sort()};
}
const r=scan(S,T,slots,5);if(r.labels.length!==8||r.labels.some(s=>[...s].reduce((a,b)=>a^+b,0)))throw Error('bad parity census');
console.log(r);
```
