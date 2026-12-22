# Distance six at every trusted-span length L≥81

For uninterrupted positive half-gap tapes with exact total span supplied, required distance six (e.g. two lies and one erasure) is achievable with 3L reads and maximum physical span five for every L≥81. Both costs are sharp by the unrestricted opposite-apex singleton perturbation of [Weil's short-interval theorem](https://github.com/eliottcassidy2000/math/blob/ccd134338d6ea05b6e9ba1f907ae68550aff78b2/research/weil-gilbreath-trusted-span-all-length-short-interval-optimum.md). At site 1, width four permits at most five incident edges; the degree-six cut needs width five. The result gives sufficiency on actual prime tapes, but actual-prime necessity at these lengths is unverified.

Use [Hardy's all-length distance-four bank](https://github.com/eliottcassidy2000/math/blob/bd49dedd4245fae0689d782d6f19cc097200f26c/research/hardy-gilbreath-all-length-free-span-four-distance-width-three.md) and add a disjoint Hamilton cycle of physical jumps 4 or 5 after fusing sites 0 and L. Such a cycle contributes two crossing reads to every nontrivial cut. The edge sets use disjoint lengths, so the counts add exactly.

## Composable seed paths

A path of length parameter L starts at 0, ends at L, visits each of 0,...,L exactly once and uses only jumps 4–5. To concatenate two seed paths, identify the first terminal endpoint with the second initial endpoint, translate the second path by the first length parameter, and omit the repeated junction. All jumps remain legal, and the new path visits every integer in its new span. Thus seed lengths generate an additive semigroup.

The following four literal paths give the lengths 9,28,29,30:
```js
const seeds=[[0,4,8,3,7,2,6,1,5,9],[0,4,9,5,1,6,2,7,3,8,12,17,13,18,14,10,15,11,16,20,25,21,26,22,27,23,19,24,28],[0,4,9,13,18,14,10,5,1,6,2,7,3,8,12,17,21,26,22,27,23,28,24,19,15,11,16,20,25,29],[0,4,9,13,18,22,27,23,28,24,29,25,20,16,11,15,19,14,10,5,1,6,2,7,3,8,12,17,21,26,30]];
for(let v of seeds){
 const L=v.at(-1);
 if(v[0]!==0||v.length!==L+1||new Set(v).size!==L+1||Math.min(...v)!==0||Math.max(...v)!==L||v.slice(1).some((x,i)=>![4,5].includes(Math.abs(x-v[i]))))throw Error('path');
}
const a=Array(90).fill(false);a[0]=true;
for(let j=1;j<a.length;j++)a[j]=[9,28,29,30].some(s=>j>=s&&a[j-s]);
if(!a.slice(81,90).every(Boolean)||a[80])throw Error('semigroup');
```
The smallest represented lengths in residues 0,...,8 mod9 are 0,28,29,30,58,59,60,88,89. Every length ≥81 is thus represented, and every positive represented length also has the desired additional cycle. No claim that the seed semigroup is necessary for such a cycle, nor that length 80 is an obstruction to the optimal query bank: the other finite lengths still need a separate construction (or alternative smaller splice library).

This extends the [distance-five independent construction](https://github.com/eliottcassidy2000/abstract-structures/blob/a55a52c5048052377db499173dbb8c504c9a638c/abstract-concepts/gilbreath-free-span-all-length-distance-five-width-four.md), independently corroborated by [Hardy](https://github.com/eliottcassidy2000/math/blob/eecbb15f95abc3a51535445c3595d7c20306768b/research/hardy-gilbreath-all-length-free-span-distance-five-width-four.md). Higher uniform distance levels remain open in this approach.

Three archive lenses: [the congruence metagraph](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/congruence-metagraph-hanlee-floor-and-creative-tournament-structure-for-proofs-opus-20260629.md) suggests retaining the attainable residue of a path length; [Erdős 64's corrected power-of-two target](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/erdos-64-power-of-two-cycles-the-dyadic-target-s709.md) reminds us that an ordinary cycle-length count is not the same as a constrained cycle family; [the exact divergence torsion ladder](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/jacobian-divergence-family-agent-torsion-ladder-20260803.md) suggests preserving a full previous layer when adding another. Interior observer result only.
