# Rule 90 projective bank: sharp cost at distance four

This extends the [distance 1–3 pure graph theorem and split-off](https://github.com/eliottcassidy2000/math/commit/d21f2a6c5fd2b9f6ca80b72e86639b6199d414e5) on the [ordered projective Rule 90 bank](https://github.com/eliottcassidy2000/abstract-structures/blob/0b9282fffdb44801d1e9af1082e78d84084c2924/frontier/rule90-projective-signature-pair-read-tariffs.md). It concerns finite graph queries, not cryptographic protocols or nonlinear prime-gap magnitudes.

Put B=2^(d−2), s=4B−1, and order the nonzero d-bit signatures descending. Queries are distinct endpoint XORs, length equal to the distance in root slots. For target distance four (in particular one erroneous and one erased report), if d≥4 the minimum total length is **14B+6** and a single bank also attains the minimum **2s** queries. At d=3 the exact length is **32** with **14** queries. At d=2 it is impossible (each singleton needs degree four).

## Lower bound

Write C_j for the number of queried edges crossing the prefix cut after j vertices, so total length is Σ C_j, with C_0=C_s=0. Every nonzero-signature cut needs distance at least four. In descending order the only internal zero prefix signatures are at j=4,8,...,4(B−1); write z_i=C_(4i). Hence nonzero prefix cuts give 4(3B−1). Singletons have degree ≥4, so any set of 2, 3, or 4 vertices has cut size ≥6, 6, or 4, respectively, regardless of signature: subtract at most twice the number of internal pairs from the sum of its degrees.

Apply these bounds to the first two and first three vertices, the last two vertices, the first four vertices, and the last three vertices. This forces extra charges of 2 each on C_2,C_3,C_(s−2), z_1≥4, and z_(B−1)≥6. For each other boundary i=2,...,B−2, the three positions 4i−2,...,4i have cut at least 6, and their two endpoint prefix cuts cover it. Thus z_i+C_(4i−3)≥6. Since C_(4i−3)≥4, this adds at least 2 per such i on disjoint, previously uncharged terms. Sum: 4(3B−1)+6+4+6+2(B−3)=14B+6. When B=2 the two endpoint z bounds refer to the same cut, so keep the stronger 6 alone; the result is 32. The query count bound 2s follows from the singleton degrees.

## Simultaneous construction

For B≥4 place K4 on each of the first B−2 consecutive four-blocks. The last seven sites are one special block, defined below. Use zero-based positions. Join the first block to the second by edges (0,4),(1,4),(2,4),(3,5). Then for each full four-block j=1,...,B−3, join its last two vertices to the first two of the next block (even when that block is the seven-cap), in physical order, by length-two edges.

The cap's internal edges, using local positions, are:
  01,02,06,12,15,23,24,34,35,36,45,46,56.
These have length 27 and internal degree 3 at sites 0,1 and 4 elsewhere. Its two exterior edges meet 0,1. The following small **literal** check on the 126 proper nonempty cap subsets is sufficient and replayed below: internal cut size is always ≥2; if the cap's label XOR on the subset is nonzero, the cut augmented by the two exterior edges has size ≥4 regardless of which side contains their common preceding full block.

Any cut splitting two full four-blocks has at least six edges. A cut splitting one full block and the cap has ≥3+2. If it splits just one full block, a 2/2 split already has four edges; for a singleton-versus-three split, the singleton is attached to a neighboring unsplit block by a link group of at least two vertices of its own four-block, so some link crosses. If only the cap splits, use its literal check. If nothing splits, the signature is zero, as each whole block has zero total signature.

The resulting graph has degree 4 except vertex 4, of degree 6. Split (0,4),(4,6) into (0,6) to remove one query without changing length. A cut can lose two edges only if 0 and 6 are both opposite 4. If the first and second K4s both split, its former size was ≥6. Otherwise the first K4 is unsplit (the second necessarily splits), and 0,1,2 all send an edge across to 4, which together with the three internal edges of the second K4 again gives ≥6. Thus after split-off the target distance remains four. The length before and after is 10(B−2)+9+4(B−3)+27=14B+6. At B=2 the replay lists a fourteen-edge witness and checks all target cuts directly.

Exact cut replay on the cap and ranks 3,4 (15,416 full-bank target cuts up to complement), plus length and count through rank 12:
```js
const tail=[[0,1],[0,2],[0,6],[1,2],[1,5],[2,3],[2,4],[3,4],[3,5],[3,6],[4,5],[4,6],[5,6]];
const base=[[0,1],[0,2],[0,5],[0,6],[1,2],[1,3],[1,6],[2,3],[2,4],[3,4],[3,5],[4,5],[4,6],[5,6]];
const xorLabel=(u,n)=>{let r=0;for(let i=0;i<n;i++)if(u>>i&1)r^=n-i;return r;};
const cut=(mask,A)=>A.reduce((a,[i,j])=>a+((mask>>i^mask>>j)&1),0);
for(let x=1;x<127;x++){let f=cut(x,tail);if(f<2||xorLabel(x,7)&&f+Math.min((x&1)+(x>>1&1),2-(x&1)-(x>>1&1))<4)throw Error("cap");}
function build(d){
 const B=1<<(d-2),n=4*B-1;if(B===2)return base;
 let A=[];const add=(a,b)=>A.push([a,b]);
 for(let j=0;j<B-2;j++)for(let i=0;i<4;i++)for(let t=i+1;t<4;t++)add(4*j+i,4*j+t);
 add(0,4);add(1,4);add(2,4);add(3,5);
 for(let j=1;j<B-2;j++){add(4*j+2,4*j+4);add(4*j+3,4*j+5);}
 for(let [i,j] of tail)add(n-7+i,n-7+j);
 A=A.filter(([i,j])=>!(i===0&&j===4||i===4&&j===6));A.push([0,6]);return A;
}
let checks=0;
for(let d=3;d<=12;d++){
 const B=1<<(d-2),n=4*B-1,A=build(d),L=A.reduce((v,[i,j])=>v+j-i,0);
 if(L!==(B===2?32:14*B+6)||A.length!==2*n||new Set(A.map(e=>e.join(","))).size!==A.length)throw Error("count");
 if(d<=4)for(let x=1;x<(1<<(n-1));x++)if(xorLabel(x,n)){if(cut(x,A)<4)throw Error("distance");checks++;}
}
if(checks!==15416)throw Error(checks);
```

## Three archive parallels

- [June cut/cycle orthogonality](https://github.com/eliottcassidy2000/math/blob/ffecbdc7f88ae19111e8cf8f399b0c11022ce207/04-computation/clifford_cutcycle_symplectic_macmini_0620s2.py): the physical read cut and the retained linear target label are different structures. Here a cut is protected only when its target XOR is nonzero.
- [November Moore partial matching cut](https://github.com/eliottcassidy2000/math/blob/7fee91f7891dc199ac2bfd5ee90502d8dc67d5dc/05-knowledge/results/moore_fixed_order_spectra_20261124/CUT-CANCELLATION.md): retain physically crossing named pairs when subtracting a common exterior. This is a cut-accounting analogue only; the source's degree-57 claims are conditional.
- [December two-pulse Golay excursion](https://github.com/eliottcassidy2000/math/blob/12fe7c8628e0261c3fc56e8f2f0a9c5a316ae075/05-knowledge/results/kaczynski_golay_prescribed_pulse_excursion_joint_optimum_20261212.md): two different objectives sometimes have a common witness. The length-preserving split-off supplies exactly that here, although degree minimization alone does not imply a short physical read bank.
