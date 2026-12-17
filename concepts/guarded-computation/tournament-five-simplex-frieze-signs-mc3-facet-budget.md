# What a rank-two frieze sees in the 64 tournament tilings

Let S be the skew sign matrix of a labelled tournament on n vertices and use the archive's cone simplex conv(0, rows of I+S). A switch means S -> DSD for a diagonal sign matrix D. Marking one vertex r gives each switching class a unique representative in which r beats everybody: there are 2^C(n-1,2) such representatives. “Rank-two frieze” below means a **sign** chart: the signs of det(v_i,v_j), not necessarily the entries ±1 themselves.

## Frieze root and tetrahedral obstruction

The following conditions on a vertex set are equivalent:

1. Its tournament signs are realized by planar determinant signs.
2. Its tournament can be switched to transitive.
3. Every four-vertex face has |Pf(S_F)| = 1.
4. For any fixed root r in the set, no four-vertex face containing r has |Pf(S_F)| = 3.

For 1 -> 2, put v_r = (1,0) by an orientation-preserving change of coordinates and sign-switch each other v_i = (x_i,y_i) to have y_i > 0. The remaining arrows are the order of x_i/y_i, since det(v_i,v_j) = y_i y_j (x_i/y_i - x_j/y_j). For 2 -> 1 use the columns (1,0),(m-1,1),...,(0,1) in the normalized order, then undo the switches. The ordered columns before undoing switches have adjacent determinant 1, including the closing edge in absolute value, and the Plücker identity gives the frieze diamonds. This is the usual [Conway–Coxeter fan chart](https://www.cambridge.org/core/journals/mathematical-gazette/article/abs/triangulated-polygons-and-frieze-patterns/1C4721DD8E58AAF2A5278B90F16C344A), not a claim that the raw sign matrix is rank two. For 2 -> 3 the Pfaffian in the increasing order of any four vertices is 1-1+1=1, and switching and permutation preserve its modulus. For 4 -> 2, put the root first and switch it to a source. Its three remaining face vertices i,j,k give Pf = S_jk - S_ik + S_ij, of modulus 3 exactly if their arrows cycle. A tournament without a directed triangle is transitive.

## The MC3 face test

Interpret MC3 as the [functional-digraph cycle semiring](https://arxiv.org/abs/2504.11943v2) in the [existing marked gcd chart](https://github.com/eliottcassidy2000/math/blob/2712a940827563dd47bc89163314ed91d571d53f/research/mc3_eighth_wedge_frieze_completion_factoring_and_ph.md). The opposite-arc signed contributions to the four-face Pfaffian compress to a modulus in {1,3}. On a face compute the number of components of C_3 × C_|Pf|. It is gcd(3,|Pf|), hence exactly 1 or 3. Equivalently the first return on the 3-cycle from the other clock is a single orbit or three fixed points. The frieze fails precisely on the three-component faces. This is a two-length component test, not a reduction of unrestricted functional-digraph division or of [rank-three Max-Cut](https://github.com/eliottcassidy2000/math/blob/2712a940827563dd47bc89163314ed91d571d53f/research/rank-three-frieze-frames-pairwise-gluing-frustration.md).

## Size five: the full marked census and query budget

There are 64 switching classes on five fixed labels, one for each orientation of the six non-root arcs. Index the five tetrahedral faces by their missing vertices. The clean face word occurs 24 times (the orders of the four non-root labels). The only other face words are the ten size-two masks, each with multiplicity four. To see this, the normalized four-vertex tournament has 0, 1 or 2 directed triangles: the four isomorphism types have cycle counts 0,1,1,2. The four rooted tetrahedra have that many defects. The non-root tetrahedron has a defect exactly in the one-triangle case: the two one-triangle types have a source or a sink over a triangle, and direct evaluation gives modulus 3. The two-triangle type is switching-transitive (start with a transitive four-vertex tournament and switch one internal vertex), and has modulus 1. Relabelling acts transitively on unordered pairs of missing vertices, so each has the same count, (64-24)/10=4.

Expansion by principal minors now gives det(I+S)=16+8B for five labels, where B is the number of defective faces. The scalar volume sees only 16 versus 32 before division by 5!. It cannot distinguish any of the ten defective addresses, and even all five readings cannot distinguish the four classes at any one bad address-pair. Dropping a vertex repairs the simplex exactly when its omitted-vertex face is good, so either all five deletions work or exactly three do.

Four distinct noiseless face reads recover the whole defect word by parity. Three do not, even adaptively on the all-good transcript, since the two unread positions could be the exact bad pair. For a fixed bank of independent reports with one arbitrary wrong result, nine reports are necessary and sufficient: the underlying code contains all even masks of weight at most two, and the distance between any two reports must be at least three. Comparing zero to every pair forces the read multiplicities of any two coordinates to sum to at least three. The minimum is (1,2,2,2,2). This is a bound for repeatable independent reports, not for a single persistently faulty physical sensor.

## Where local certificates don't solve the search problem

To find the largest subset carrying one frieze sign chart, one must hit all the bad tetrahedra by vertex deletion. The decision problem is NP-complete: verifying a subset by a source switch and triangle check is polynomial. Reduce [tournament feedback vertex set](https://pubmed.ncbi.nlm.nih.gov/29861538/) on an n-vertex tournament T by adjoining n+1 transitive vertices, all beating T. A maximum feasible subset must use a new vertex (the new vertices alone already have size n+1). Anchoring there shows that its old vertices must form a transitive subset of T. Conversely the union of all new vertices with any transitive subset of T is clean. The optimum is therefore n+1 plus the largest transitive subset of T. This proves a real search obstruction for selecting compatible sign faces. It does not embed those obstructions into equal-area noncongruent Mondrian rectangles or imply P=NP.

## Provenance and three archive transfers

- [Tournament simplex coordinates](https://github.com/eliottcassidy2000/math/blob/2712a940827563dd47bc89163314ed91d571d53f/04-computation/tournament_simplex_macmini_s2.py) and [normalized determinant](https://github.com/eliottcassidy2000/math/blob/2712a940827563dd47bc89163314ed91d571d53f/05-knowledge/variables/d-tournament-determinant.md) supply the geometric object and principal-minor identity. The marked facial read is distinct from the determinant.
- [Lonely-runner endpoint tax](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1283-terminal-endpoint-transfer-and-gcd-tax.md): preserve the owner of a local obstruction before projecting to an aggregate. Here the owners are the missing-vertex face addresses; the volume loses them.
- [Smith-grade Artin carry](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/affine_smith_rare_single_frobenius_carry_geometric_length_20261210.md): keep the set of active coordinates separate from the scalar carry. Here the five-coordinate defect register exposes paired activation exactly, with parity rather than a probabilistic argument.
- [Appell atomic test](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/appell_atomic_counterexample_thm3021.py): analyze sparse support before optimizing aggregates. Here the empty word versus every two-site support already forces the full lower bound for fixed reports.

Exhaustive replay (JavaScript):
```js
const census = {};
for (let mask=0; mask<64; mask++) {
  const a = Array.from({length:5},()=>Array(5).fill(0));
  let b=0;
  for(let i=0;i<5;i++) for(let j=i+1;j<5;j++) {
    a[i][j] = i===0 ? 1 : ((mask>>b++)&1 ? 1 : -1);
    a[j][i] = -a[i][j];
  }
  let word=[];
  for(let h=0;h<5;h++) {
    const [i,j,k,l]=[0,1,2,3,4].filter(x=>x!==h);
    const pf=a[i][j]*a[k][l]-a[i][k]*a[j][l]+a[i][l]*a[j][k];
    if(Math.abs(pf)===3) word.push(h);
  }
  const key=word.join(",")||"none";
  census[key]=(census[key]||0)+1;
}
if(census.none!==24 || Object.keys(census).length!==11 ||
   Object.entries(census).some(([key,v])=>key!=="none" && (key.length!==3 || v!==4)))
   throw Error(JSON.stringify(census));
```
