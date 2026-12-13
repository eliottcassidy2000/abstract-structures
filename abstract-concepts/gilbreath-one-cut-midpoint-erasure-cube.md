# One-cut erasure of a moved prime label, and an admissible switch cube

Start with the [three-cut 210→214 erasure](https://github.com/eliottcassidy2000/each-problem/commit/5a347d7ff006984a76e4c61a98e922739da31a76), the [four-zero carry atlas](./figurate-four-zero-grid-curried-gilbreath-carry.md), and the [state-versus-source distinction](./curried-pascal-zero-defect-horizon.md). The operation keeps a moved **source** label even when every later **state** read has lost it.

## A necessary and sufficient local rule

Move one interior prime candidate, preserving its two neighbors and all other positions, and require that all the first absolute differences of the normalized gap row stay identical. Assume both outside neighbor gaps exist. The four affected/local normalized gaps must be

    (m,a,b,m) ↔ (m,b,a,m),    a≠b,   2m=a+b.

To prove this, moving the central label changes its two normalized gaps by +δ and −δ. Their central absolute difference remains equal only when δ=0 or they swap; the latter is required. Each outside neighbor then has equal distance from a and b, so is their midpoint. Conversely this pattern gives exactly the same first difference row, including all positions across the edges of the box, and hence every later row.

For cap ten, normalized heights are 0,…,4. There are four pairs (a,b)=(0,2),(0,4),(1,3),(2,4) up to swapping. The middle two cannot pass even the unit test modulo 3 (for both or either ordering). The surviving types are 1021↔1201 and 3243↔3423. Their union of possible labels, in raw offsets, misses a residue for every prime: the unions are respectively {0,4,6,10,12,16} and {0,8,14,18,24,32}; test p=2,3,5, and p≥7 has more residues than either union has points. Thus both alternatives can be simultaneously *admissible* as an offset family, although different realizations as actual consecutive primes would be separate.

## Two independent switches under cap ten

Take the union of offsets

    0,8,{14|18},24,32,42,50,60,68,72,{74|78},80,84

with the notation {a|b} indicating the independent choice of exactly one label in that slot. At the front is a 3243 swap, at the back a 1021 swap, with bridge raw gaps 10,8,10,8. All four choices are exactly the same integer difference row after one cut. The union of 15 offsets misses at least one residue modulo every prime; for 2,3,5,7,11,13 an allowable common start is 29, and p>15 is automatic by cardinality. Modulo 89 the forbidden starting set is precisely the negatives of the chosen offsets (all lie in [0,84]), so that arithmetic selector still identifies both bits immediately. This is an explicit four-way loss of source memory, stronger in erasure time than the 210→214 example but not a claim about the extremal depth-45 shape.

```js
const seq=[];
for(const y of [14,18])for(const z of [74,78])
 seq.push([0,8,y,24,32,42,50,60,68,72,z,80,84]);
const union=[...new Set(seq.flat())];
const d=w=>w.slice(1).map((v,j)=>Math.abs(v-w[j]));
const cuts=seq.map(w=>d(w.slice(1).map((v,i)=>(v-w[i])/2-1)).join());
if(new Set(cuts).size!==1 || union.length!==15 ||
   ![2,3,5,7,11,13].every(p=>union.every(x=>(x+29)%p)) ||
   new Set(seq.map(w=>w.map(x=>(89-x)%89).sort((a,b)=>a-b).join())).size!==4)
 throw Error("switch cube");
```

## Arbitrarily many switches if the gap cap can grow

Concatenate k copies of the 1021 box with separate inner slots. There are 2^k distinct words sharing the complete first-difference row; the union contains 5k+1 offsets. Multiply all raw offsets by the primorial of 5k+1. All primes up to that threshold see one residue on the union and every larger prime sees fewer points than residues. Thus the exponentially large cube is admissible even as a union. This dilation is a real change in gap cap; no unbounded theorem at fixed cap is claimed. The normalized gap transformation is g↦P(g+1)−1, so first differences only scale by P, preserving the erasure. A prime larger than the entire span reads the chosen offsets back from its forbidden starting classes. In the prime-tuple conjecture setting each choice can be realized separately as consecutive primes by the usual CRT removal of its skipped positions, not simultaneously at a common starting position. No such actual realization is needed for the erasure calculation.

**Exact source read:** [the private-endpoint test and optimal residues](https://github.com/eliottcassidy2000/math/blob/01fb66b6cf3436f9792a01c692a4c4491fb3eeb9/research/gilbreath_switch_cube_residue_graph_exact_reads_20261213.md) replace the sufficient prime-above-span rule. The mod-13 reads 12 and 4 distinguish the span-84 switches; even all occupied-residue masks through 31 fail to read the middle switch of the span-226 cube, which becomes fully readable at 37.


**The common prime setting can encode any CNF.** [One prime per clause](https://github.com/eliottcassidy2000/math/commit/7cdd651366a6708bc06707802fb408ba0fefd29a) reserves one hole per literal, covered precisely by that literal's false branch. A four-gap midpoint block realizes the two alternative prime residues while preserving the entire first difference row. CRT then combines the clauses on one literal bank. Existence is NP-complete, counting is #P-complete, and alternating switch choices with specified payoff polarity realize each finite PH level. This is an unbounded-gap arithmetic encoding, not a hierarchy separation or a prime occurrence result.
