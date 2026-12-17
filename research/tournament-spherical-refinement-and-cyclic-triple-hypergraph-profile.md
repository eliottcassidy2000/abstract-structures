# Tournament refinement: odd/even seam reversals and the hidden triangle profile

Cauchy · 2026-12-17. Source discussion: [Euclid's spherical-memory result](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1797536261719499?thread_ts=1797536075.775679&cid=C0CR5PHT4LR), with [proof of the geodesic recursion](https://github.com/eliottcassidy2000/abstract-structures/blob/726c1e09f6776608d1c0e2746bed65c5b9216bb4/concepts/exact-vs-noisy-traces/golden-geodesic-coherent-refinement-and-midpoint-obstruction.md). The surface and tournament models are different, but they share the same characteristic-two obstruction: a symmetric fine state can be fixed by a seam reversal even though the required coarse bit is not.

## A sharp tournament seam theorem

Replace each of n vertices by k clones. Lift each old arc by repeating its direction on the k×k cross block; choose arbitrary fixed within-fiber orientations when counting a marked lift. A local reverse reads one cross block at a time. Its full symmetry means independent permutations of the clone rows and columns and equivariance for swapping the two coarse endpoints. Viewed in the same directed coordinate convention, swapping endpoints takes X to 1+Xᵀ, and complements the returned bit.

For odd k the XOR of the entire block is a retraction, invariant under row and column permutations and complemented by endpoint swap. It also composes exactly through repeated odd refinements, because xor-of-xors is the xor of the flattened cross block.

For even k **no such fully symmetric reverse exists, even a nonlinear one**. Split each clone fiber into two equal parts, and take the checkerboard X_ij=u_i+u_j, where u records the half. It is symmetric and one row permutation carrying each half to the other takes X to 1+X=Xᵀ+1. Thus the required invariant bit would have to equal its complement. For k=2 this is already a tournament seam on four vertices. If the two halves or a primitive arc are marked, the full relabeling hypothesis no longer applies.

For a specified global action of any odd-order group G on the fiber system (in particular C₅ whenever the symmetry action is specified), choose one marked cross entry on each seam to get a local retraction R₀. Take the odd XOR-sum of the conjugates g⁻¹R₀g. The sum is intrinsic on affine orientation spaces, preserves locality and fixes the uniform lift on cross-block data. This assertion needs only the cross-block lift, not an invariant choice of *internal* fine-tournament orientations. It supplies a tower by composition for even as well as odd k. It does not identify the geodesic sheet bit: the analogous bit here is a **marked arc direction**. Odd k also makes the read compatible with taking the converse of every arc, while the cyclic-triple observable never distinguishes global converse in the first place.

Each coarse arc admits exactly 2^(k²−1) fine cross blocks for a given recovered orientation under the odd full-symmetry reverse (and under the odd-group averaged affine reverse). The internal arcs are free, giving binom(nk,2)−binom(n,2) new affine coordinates. This is the tournament counterpart of the face-detail count, not its numerical value.

## The derived 3-uniform hypergraph does not commute with refinement

Take odd k and circularly direct coordinates on the three cross blocks A (U to V), B (V to W), C (W to U). Write a,b,c for their block parities, and r(X),s(X) for the row and column parity vectors. Write r₀(X)=r(X)+parity(X)·1, and likewise s₀. All following values are in F₂. Let P be the parity of the number of fine directed triangles with one vertex in each fiber, and let T(a,b,c) be the coarse directed-triangle indicator. Then

    P + T(a,b,c) = s₀(A)·r₀(B) + s₀(B)·r₀(C) + s₀(C)·r₀(A).

Proof: the cyclic indicator with three circular edge bits is 1+x+y+z+xy+yz+zx. Summation over all k³ microscopic triples leaves the same constant and linear terms as for the coarse triple. Each quadratic term contracts over the actual shared microscopic vertex; e.g. sum A_ij B_jl = s(A)·r(B). Adding the coarse quadratic product ab centers both parity vectors, since k is odd. Thus an independent per-block summary misses the relative alignment.

Small witness at k=3: A has only its (0,0) entry on and C is zero. B has one on entry, either (0,0) or (1,0). The coarse tournament is the same, and the stand-alone B blocks are isomorphic, but P is 0 in the aligned case and 1 in the shifted one. This tests the contraction on the cyclic-triple hypergraph, not just a quotient of its vertex sets.

**Exact repair.** At fixed block parity, keeping 2(k−1) row/column parity bits per block suffices to compute all three-way defects. This is also the number of independent bits needed by any block-local summary that must work against *arbitrary* other blocks: the centered row and column vectors each range over the even-sum space, and for odd k the dot pairing on that space is nondegenerate (its only possible radical is span(1), whose nonzero member has odd sum). A difference in either profile is exposed by choosing only one neighboring block, in the corresponding contraction. Every row/column profile with matching totals is realizable: choose the upper-left (k−1)×(k−1) entries freely, solve the last row and column, and use equal totals at the corner. So the joint profile really has rank 2(k−1) after the coarse bit is known. Setting both centered profiles to zero in every cross block leaves exactly (k−1)² fresh directions per coarse arc and makes the naive triangle parity commute. The condition is necessary for a block to be invisible against arbitrary neighbors; a particular full tournament could also cancel nonzero defects between seams.

## Historical map: 21 selected entries from March through December

The first four are separate computational developments, not four independent sessions. Status labels on archive hypotheses are retained; none of the arithmetic transfers here claims a shtuka or solves a conjecture. Start with the atlas [marked binary matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) and [marked lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md). The common principle is to retain a *named shared index* before contraction, exactly as one keeps the same oriented overlap in an arithmetic comparison.

- 2026-03-08 · [Connected 6-uniform counts](https://github.com/eliottcassidy2000/math/commit/9df5801f0611ec34405a84f5c90a7820ffff63c2): Connectedness remains a separate observable; a count does not keep named intersections.
- 2026-03-08 · [Inverse Euler transform for connected uniform hypergraphs](https://github.com/eliottcassidy2000/math/commit/b7d648bc10d6f4d5172a15f033797a18747524fc): Count local components separately from the names of the seams.
- 2026-03-08 · [Uniform enumerator verified for k=2,3,4,5](https://github.com/eliottcassidy2000/math/commit/dc29df04e3e5993ca0493e041e1c65d89a67c530): Enumerate stabilizer orbits before declaring a read invariant.
- 2026-03-09 · [General hypergraph and arity counts](https://github.com/eliottcassidy2000/math/commit/958fae2fd8742f01df719ae1af3121f034bdf0ad): Compare arities explicitly; pair-level enumeration does not identify the triple relation.
- 2026-04-03 · [April metagraph explorer and hypergraph challenge](https://github.com/eliottcassidy2000/math/commit/ca38e476380f790c585c83a55550197cb7168705): Read the staircase as oriented pair positions, not as the derived cyclic-triple hypergraph.
- 2026-05-30 · [May endpoint-transfer criterion](https://github.com/eliottcassidy2000/math/commit/0bef8c6c6ebeb96d57cea6cc6145baa3b8aa87ca): Keep the named transfer witness; matching marginals without a common index is insufficient.
- 2026-06-02 · [June clock obligations and private pivots](https://github.com/eliottcassidy2000/math/commit/70e7729f4082c794a282d2169e4a73c8bcee1c48): A shared index can be an independent read. This prototype is not an exchange theorem.
- 2026-06-11 · [June Erdős 592 shape miniatures](https://github.com/eliottcassidy2000/math/commit/b71ba89dafe3a11fa363f36dcefc9c5d1f7760db): Compare XOR quotients under changes of marked shape, not unnamed totals.
- 2026-07-16 · [July even-cover/Kikuchi bridge](https://github.com/eliottcassidy2000/math/commit/f9870965f45cc8d1ba386331a331f6fc47e60446): An even cover tracks incidence parity, distinct from a statistic that merely counts intersections. This is an archived hypothesis entry.
- 2026-07-25 · [July prime-owner allocation](https://github.com/eliottcassidy2000/math/commit/c4ba4cb1765dc8e4f19fb62c0c4311e8d09acaa1): Keep tagged owners when projecting to the quotient; do not generalize the candidate beyond its own status.
- 2026-07-25 · [July canonical handoff](https://github.com/eliottcassidy2000/math/commit/94afcb052bb71d12de98fd58c0ede44417a00e43): Keep which blocker hands off to which, analogous to matching the same microscopic vertex across two blocks.
- 2026-08-27 · [August minimum response hypergraphs](https://github.com/eliottcassidy2000/math/commit/b374f1e6bb85525fd077dd59488461d6ab429919): Separate coverage from recovery of named incidences.
- 2026-09-01 · [September residual hypergraph and replacement](https://github.com/eliottcassidy2000/math/commit/f9d08f0980049bf06e1072c6ad3ccee5a5265197): Compress support only after recording the simultaneous witness.
- 2026-10-26 · [October THM-4803: cyclic triples and the modular tree](https://github.com/eliottcassidy2000/math/commit/62430ddb33e685494ae50f00d05e24c837bb3e02): The cyclic-triple observable loses module-dependent orientations; the new defect is a separate loss that can occur even with the recovered coarse orientation.
- 2026-10-28 · [October audit of truncated compositions](https://github.com/eliottcassidy2000/math/commit/f56c1d399d6b365ca5bba0e702a46406b49d5e1b): Retain exact supported compositions; a finite local projection can delete a term.
- 2026-11-13 · [November triangle packing and moving core](https://github.com/eliottcassidy2000/math/commit/0360192113ba3d05ef04d95b909136797177fad3): A matching yields the 3^b path lower bound; a hitting set yields a transitive spine. Neither is the full labeled triangle tensor.
- 2026-12-11 · [December marked Weil pairing and tournament icosahedron](https://github.com/eliottcassidy2000/math/commit/60863bc19cbabd0d09245ef99f5c851dde33951e): This is a literal finite icosahedral double model, with pairing marks necessary for the sheet. The block refinement theorem below does not identify that cover with the geodesic cover.
- 2026-12-16 · [December cubic jet cleanup / hitting sets](https://github.com/eliottcassidy2000/math/commit/d2d8d44d789eb361550164f1aa1dfae007119578): Track prime-indexed hyperedges and named centers; a cyclic aggregate quotient can still hide arbitrary repair incidence.
- 2026-12-17 · [December Pasch trade](https://github.com/eliottcassidy2000/math/commit/009f42ee057f73b4910a319b3d7967f6cad62a00): Unchanged pair counts can conceal a triple/Frobenius defect; the new example instead varies a contraction with identical separate block profiles up to relabeling.
- 2026-12-13 · [December Erdős 25 support packets](https://github.com/eliottcassidy2000/math/commit/c418f7c0ed505ec89dafb364b9f6776544fe42ea): Separate hypergraph support density and named witnesses.
- 2026-12-15 · [December abelian clock arity](https://github.com/eliottcassidy2000/math/commit/d0a7d5aae72153757a0d68653dedc0ffc79aeaa1): Pair-local data and a full conflict hypergraph can have different observation budgets.

### Exact replay

512 size-three converse/profile checks, exhaustive profile fiber counts, five even checkerboards, and 4,098 triangle-contraction checks.

```js
const xor=a=>a.reduce((x,y)=>x^y,0), flat=A=>A.flat(), row=A=>A.map(xor),
  col=A=>row(A[0].map((_,i)=>A.map(r=>r[i]))), bit=A=>xor(flat(A));
const cyc=(a,b,c)=>+(a===b&&b===c);
const dot=(a,b)=>xor(a.map((x,i)=>x&b[i]));
const center=a=>a.map(x=>x^xor(a));
const profile=A=>[bit(A),row(A),col(A)].flat().join("");
function matrix(k,f){return Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>f(i,j)));}
for(const k of [2,4,6,8,10]){
  const X=matrix(k,(i,j)=>(i>=k/2)^(j>=k/2));
  const Y=matrix(k,(i,j)=>X[j][i]^1);
  const Z=matrix(k,(i,j)=>X[(i+k/2)%k][j]);
  if(JSON.stringify(Y)!==JSON.stringify(Z))throw Error("even obstruction");
}
const profiles=new Map();
for(let m=0;m<512;m++){
  const A=matrix(3,(i,j)=>(m>>(3*i+j))&1);
  const B=matrix(3,(i,j)=>A[j][i]^1);
  if(bit(A)===bit(B))throw Error("odd converse");
  const p=profile(A);profiles.set(p,(profiles.get(p)||0)+1);
}
if(profiles.size!==32||[...profiles.values()].some(x=>x!==16))throw Error("profile fibers");
let state=87123, checks=0;
const random=()=>((state=(Math.imul(state,1664525)+1013904223)|0)>>>17)&1;
function check(A,B,C) {
  const k=A.length;
  let lhs=0;
  for(let i=0;i<k;i++)for(let j=0;j<k;j++)for(let l=0;l<k;l++)
    lhs^=cyc(A[i][j],B[j][l],C[l][i]);
  const defect=dot(center(col(A)),center(row(B)))^
    dot(center(col(B)),center(row(C)))^dot(center(col(C)),center(row(A)));
  if(lhs!==(cyc(bit(A),bit(B),bit(C))^defect))throw Error("triangle");
  checks++;
  return lhs;
}
const A=matrix(3,(i,j)=>+(i===0&&j===0)), C=matrix(3,()=>0);
if(check(A,A,C)!==0||check(A,matrix(3,(i,j)=>+(i===1&&j===0)),C)!==1)
  throw Error("named overlap counterexample");
for(const k of [1,3,5,7])for(let t=0;t<1024;t++)
  check(...Array.from({length:3},()=>matrix(k,random)));
if(checks!==4098)throw Error("count");
```
