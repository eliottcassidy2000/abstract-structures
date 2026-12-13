# Disjoint orange covers: full triangles fail; marked staircases partition

Coordinates: the top row is indexed by half-gaps between odd primes, starting with 3→5 at index 0. At depth t, column i has source interval [i,i+t]. Orange means height at least 2. The prior [indexed prime census](https://github.com/eliottcassidy2000/math/blob/5a134146f325553c2c150c6b02e45236ee1e2a34/research/gilbreath_opposite_staircases_causal_source_exception_20261213.md) observed i≥3t. A finite census is not an infinite proof.

## 1. Exact infinite obstruction for disjoint complete triangles

A complete top-anchored triangle of base [a,b] contains all cells whose source intervals lie inside [a,b]. Two such triangles are cell-disjoint iff their bases are disjoint. Hence overlap-connected components of orange source intervals must each belong to one triangle. Their interval hulls are the unique inclusion-minimal disjoint complete-triangle cover. This holds for the infinite array as well: it admits a finite-piece disjoint cover inside a fixed positive-slope boundary iff every component hull is finite and its triangle satisfies the boundary test. For i>ct that test is a>c(b−a), since the worst cell is the apex (a,b−a). For a nondecreasing general boundary i>f(t) the test is a>f(b−a). If the boundary intersects an orange cell itself, no cover containing the cell can avoid contact without moving the boundary.

At the two *actual* equality cells (21,7) and (24,8), the intervals [21,28] and [24,32] overlap. Their common tile must contain an apex at (21,11), beyond even the weak i≥3t bound. The actual orange cell (30,5), height 2, adds [30,35] to that chain. The forced apex is then at least as far out as (21,14); these three cells alone force c≤21/14=3/2 (strict inequality for no contact). A direct prime sieve below two million gives [21,35] as the entire component in that finite prefix. This exact obstruction survives moving the boundary just enough to include the two equality cells.

The entire 505-orange crop (i=0,…,158; sieve below 2,500 through depth 49) has 19 overlap components and a minimum disjoint full-triangle area of 4,174 cells. The offending bases are [21,35], [37,72], and [85,165]. The most restrictive one is [37,72], so the exact maximum slope with contact allowed is 37/35, and strict nonintersection requires c<37/35. The strict unit wedge is feasible for this crop; the slope-three wedge is not. Widening the view makes even the unit wedge impossible for disjoint *full* triangles. The replay below gives a 14-interval chain from [85,89] to [168,178], forcing the apex (85,93), which violates i>t. Adding cells can only worsen this test.

It is not a finite-edge artefact. In a synthetic infinite half-gap tape pick even k≥4 and alternate 1,2 up through a_k=1, then alternate 1,3 forever starting at that 1. The first difference is 1 at i<k and 2 at i≥k. The second difference is binary forever, and all orange cells satisfy i>3t. Yet the orange depth-one intervals [i,i+1], i≥k, form one infinite overlap component. Thus even a genuinely safe infinite wedge need not admit disjoint complete triangles. A cut between k,k+1 is an overlap separator iff the two crossing-interval flanks (all [k,j] and all [i,k+1], for j≥k+1 and i≤k) are already binary: the interior of that interval quadrant is then binary by induction.

The synthetic obstruction can also obey the mod-3 prime wheel: choose odd k≥5, alternate 1,2 through a_k=2, then continue 2,4,2,4,… starting at that 2. The same first and second difference description holds. Raw gap steps alternate +2,+1 modulo 3; a starting label congruent to 2 modulo 3 stays in the units. This is not a model passing every wheel.

## 2. An exact nonoverlapping replacement

At every non-top cell choose its larger-valued actual parent, breaking ties to the left. Give it that parent's root label, the top index reached by repeating the rule. Root labels are nondecreasing along every row: the parents chosen from adjacent columns have indices in {i,i+1} and {i+1,i+2}, so induction applies. Each full root fibre is a row interval at every depth where it exists. For each height cutoff h≥2, take the rowwise interval hull of the cells with height at least h owned by that root. Different hulls are disjoint; all cells of height at least h are covered; and the hulls nest as h increases. Each such cell has a path of cells of at least that height to its root, since the chosen parent is never smaller. A hull cannot reappear after an empty row, and the next row can expand at most one column to the left and none to the right. It can contract abruptly. These are turned staircase pieces, not full triangles.

For any boundary whose permitted part is a rightward suffix on each row, this hull cover lies strictly on the permitted side iff its orange cells do. Thus disjointness now adds no spurious strength to the conjecture, although the construction itself does not prove the orange cells respect the boundary. For the two given hits, the same root is gap 113→127 (index 28, initial height 7); its finite observed orange row hulls through depth 8 are
```
[28,28], [27,28], [26,28], [25,28], [24,28], [23,24], [22,24], [21,24], [24,24].
```
The turn in the last row is real. Replacing it by a full triangle would lose the contact information. The **infinite** problem in this encoding is to obtain a root-wise height/turn bound, not to assume a decomposition into safe ancestry triangles.

## 3. Colours from the two legs, with carries retained

Along a chosen ancestral path record the ordered pair (L,R) of the two endpoint extensions and the ordered sibling-height sums (A,B), one sum for each type of extension. An orange cell's attained value is the exact integer H−A−B, where H is its source height. Unite this with the nested height bands h≥2,3,… and retain the actual comparison bit at each step when composing adjacent charts. An odd-modulus table can read (A mod q)(B mod q) from its signed-transpose eighth wedge, but a usable colour also keeps the ordered residues and the integer quotient/carry (or a certified cap). Exchanging the two directions or forgetting carries discards information.

Example: tracing the two named cells backward from the apex, let a right-parent choice be the first extension type. The records are (L,R;A,B)=(7,0;5,0) and (4,4;3,2). Both produce height 2 from source 7. The fee-product colours are 0 and 6 modulo 7, while mod 3 aliases them. No fixed finite residue palette plus all comparison signs can certify binary height without scale: multiply every top height by odd K>1 congruent to 1 modulo the finite product. Every sign, bank residue and dyadic valuation is unchanged, but every 1 becomes orange. This is an integer countermodel, not a prime sequence claim.

**A useful tier gate.** In an entire cone capped at H, for c>H/2 two parents in the tier ≥c cannot produce a child in that tier, and neither can two parents below it. With exactly one tier parent of height y, keep the child iff the other parent's height is at most y−c. Thus tier occupancy is ordinary Pascal XOR with an additional budget gate. It makes the top-end colours monotone along retained ancestry and rules out treating every possible route as a survivor. In any elementary parent-child triangle at most two cells are in this tier; the resulting bulk packing density bound 2/3 is sharp on the synthetic period-three 110 tape scaled by H. It is not an extinction claim.

The [Collatz eighth-wedge register](https://github.com/eliottcassidy2000/math/blob/ad80fa927e9e630fc39ce64b87a23198eaba239b/05-knowledge/results/ramanujan_collatz_eighth_wedge_20261130/README.md) makes the same distinction exactly: mod odd q the Collatz step is the affine row 3·2^(−v)x+ε·2^(−v), with ε and the actual integer valuation v kept separately. Its modular table doesn't decide the guard. Here the guard is the actual larger parent, and the ordered charges are subtraction totals, not an identification of the dynamics.

A literal common affine clock is available: at forward depth r on the ancestral strand set u_r=2^(−r)H_r and v_r=2^(−r)Q_r modulo odd q, where H_r is the actual height and Q_r the next sibling payment. Then u_(r+1)=(u_r−v_r)/2. It uses the same affine-table multiplication as shortcut Collatz. The even branch agrees in this residue ring iff v_r=0, and the odd branch (3u_r+1)/2 agrees iff v_r=−2u_r−1. These are congruences, not claims about integer branches. The two named rails (x,3x) do give a literal shortcut-Collatz check: T(3x)=3T(x) for even x, and 3T(x)−1 for odd x. Thus (8,24) preserves the 3:1 ratio on its first tick, whereas (7,21) pays exactly one; both rails supply examples in which the branch mark is essential. In particular retain Q_r=0 versus Q_r>0 before reducing it: a nonzero multiple of q is not a free move.

**Necessary zero-payment stretch for a late prime violation.** A strand rooted at index j has i=j−L and t=L+R, with L the forward left shifts. Thus i−3t=j−4L−3R. A violation forces t>j/4. The actual sibling payments sum to at most H−2 if the source height is H, so at most H−2 steps can be positive, and one consecutive zero-payment segment has length at least (t−H+2)/(H−1). The [Baker–Harman–Pintz prime-gap bound](https://doi.org/10.1112/plms/83.3.532) and p_n=O(n log n) give H=O((j log j)^0.525). Therefore arbitrarily late violations would require an actual constant-height orange strand with order j^0.475/(log j)^0.525 consecutive zero siblings. This identifies a sufficient exclusion target after a finite check; the exclusion itself is open.

## 4. Square-sum and knight ports are constraints, not numerical matches

The [forced square-sum spine and order-23 theta](https://github.com/eliottcassidy2000/math/blob/b48e206685681520793d4981b81e33ef6c83332d/05-knowledge/results/square_sum_23_theta_nested_f1_projective_gate_20261208.md) gives endpoint pairs (8,9)→(8,16)→(17,16) at orders 15,16,17. At 23 the vertex 7 is a junction, the common chain passes through 4–21–15, and a seemingly possible fourth splice would spend port 2 twice. [Order 24 has no Hamilton path; order 25 forces 11–25–24](https://github.com/eliottcassidy2000/math/blob/873aec966c4ee8d67409d70ea9a58f826e340f05/05-knowledge/results/square_sum25_chanpak23_renewal_20261202/README.md). Neither (21,7) nor (24,8) is a direct square-sum pair: the sums are 28 and 32. The second does admit a two-link transfer 8→1→24 (sums 9 and 25), illustrating why a legal transfer is weaker than a global splice.

The two orange endpoints differ by (3,1); the integer shear (u,v)=(i−t,t) turns that displacement into a literal knight move (2,1) and turns the conjectured boundary into u≥2v. This is a coordinate dictionary, not a statement that the strip admits a knight tour. The [disjoint knight-path gluing archive](https://github.com/eliottcassidy2000/math/blob/cb3b8657651e9742d6dc1fcc5aafce50f2a61ff5/05-knowledge/results/nim39_fraction_dynamics_20261210/KNIGHT.md) found five ghost splits meeting local tests but none admitting all three cyclic joins: keep the actual endpoint relation of each block. Likewise, a retained root and its two charged legs are more informative than an orange support mask, and a feasible splice is not a proof of the global boundary.


## Finite witness replay

```js
const p=[];
for(let x=3;x<2500;x+=2){
  let good=true;for(let d=3;d*d<=x;d+=2)if(x%d===0){good=false;break;}
  if(good)p.push(x);
}
const rows=[p.slice(1).map((x,i)=>(x-p[i])/2)];
const roots=[rows[0].map((_,i)=>i)];
for(let t=1;t<=49;t++){
  const a=rows.at(-1), b=roots.at(-1);
  rows.push(a.slice(1).map((x,i)=>Math.abs(x-a[i])));
  roots.push(a.slice(1).map((x,i)=>x>a[i]?b[i+1]:b[i]));
}
for(const [i,t] of [[21,7],[24,8],[30,5]])if(rows[t][i]!==2)throw Error(i);
for(const [i,t] of [[21,7],[24,8]])if(roots[t][i]!==28)throw Error(i);
const hull=rows.slice(0,10).map((a,t)=>{
  let S=a.flatMap((x,i)=>x>=2&&roots[t][i]===28?[i]:[]);
  return S.length?[S[0],S.at(-1)]:[];
});
if(JSON.stringify(hull)!=="[[28,28],[27,28],[26,28],[25,28],[24,28],[23,24],[22,24],[21,24],[24,24],[]]")
  throw Error("root hull");
const chain=[[85,89],[88,93],[93,95],[95,97],[96,109],[109,115],[113,119],
 [118,129],[129,135],[135,146],[144,154],[154,161],[160,168],[168,178]];
for(let k=0;k<chain.length;k++){const [i,j]=chain[k];
 if(rows[j-i][i]<2||k&&i>chain[k-1][1])throw Error("chain");}
const I=[];for(let t=0;t<50;t++)for(let i=0;i<=158;i++)if(rows[t][i]>=2)I.push([i,i+t]);
I.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const comps=[];
for(const [l,r] of I){const cur=comps.at(-1);if(cur&&l<=cur[1])cur[1]=Math.max(cur[1],r);else comps.push([l,r]);}
const area=comps.reduce((s,[l,r])=>s+(r-l+1)*(r-l+2)/2,0);
const slope=Math.min(...comps.filter(([l,r])=>l<r).map(([l,r])=>l/(r-l)));
if(I.length!==505||comps.length!==19||area!==4174||slope!==37/35)throw Error("crop");
```
