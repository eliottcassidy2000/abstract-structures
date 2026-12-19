# Four uniform edit bits fix the entire two-step Rule 30 inverse-state law

Continue the [dyadic inverse-tail example](https://github.com/eliottcassidy2000/abstract-structures/blob/92dc3108492cedb8c41cf4d3b09314013e147b44/abstract-concepts/rule30-inverse-collar-reset-grammar.md). Near a sufficiently late genuine dyadic cut, the right-moving prefix is 100…0 on any fixed chosen width. Replace a consecutive block, starting after the singleton bit, by independent fair bits; mirror the edits on the left if desired. After the block the sequence again has a long shared zero tail. We count right-boundary-determined precursors, without assuming compactness at the opposite rim.

At reverse depth two, *every block length at least four* gives the same distribution of the full four-bit state at its end, independently of its entering state. Four random bits are necessary if the law must agree for all entering states. In fact for **r stacked inverse steps**, 2r fresh uniform output bits always suffice: at each address the deepest bit is the new input bit XOR a function of the old stacked state, hence the deepest sequence is fair and independent. To reconstruct the stacked state at the end, apply the forward rule to its last 2r deepest bits. Each forward step uses at most two earlier right-frame bits, so that window gives both current and previous bits at every layer. This proof is about equality of output laws, not deterministic synchronization on each word.

## Exact reverse-tail law for the 17 edited sites

For the edits at right-frame j=16,…,32 (and their mirrors), advance the two-step inverse stack with common zeros after j=32. The five eventual classes and counts are below. The period-three phase is read starting at j=45, and the genuine depth-two tail there is `100`; to avoid a coordinate ambiguity, the table instead reads its three bits **starting at j=44**.

| First inverse tail | Second inverse tail at j=44 | Number of edits, including the unchanged row |
| --- | --- | ---: |
| all ones | repeating 010 (genuine phase) | 24,576 |
| all ones | repeating 100 | 40,960 |
| all ones | repeating 001 | 32,768 |
| all zeros | all ones | 24,576 |
| all zeros | all zeros | 8,192 |

Thus **106,496 of the 131,072 choices** develop a second-inverse disagreement extending arbitrarily far inward as the genuine dyadic time increases. For a given dyadic time the classification holds on the finite prefix after address 44 through the available singleton width. For any edited block of length at least four, the chance of matching the genuine second tail is one of 3/16, 4/16, 5/16, determined by the end coordinate modulo 3. In particular this discrepancy is typical in the ambient edit fiber, not an isolated one-bit example.

## Exact finite-state replay

```js
function f(m,s){
 const a=s^+(!!(m&3)), b=a^+(!!(m&12));
 return a|((m&1)<<1)|(b<<2)|((m&4)<<1)
}
const fixed=[1,0,1,2,0,1,2,1,0,3,0,1,3,0,1,0];
function advance(v){const u=Array(16).fill(0);for(let m=0;m<16;m++)
 for(const s of [0,1])u[f(m,s)]+=v[m];return u;}
const three=new Set;
for(let m=0;m<16;m++){
 let z=Array.from({length:16},(_,i)=>+(i===m));
 for(let j=0;j<3;j++)z=advance(z);
 three.add(String(z));
 if(String(advance(z))!==String(fixed))throw Error("four-step law");
}
if(three.size<=1)throw Error("sharpness");
function label(m){
 for(let i=0;i<12;i++)m=f(m,0);
 const a=m&1;let b="";
 for(let j=0;j<3;j++){b+=(m>>2)&1;m=f(m,0);}
 return a+":"+b;
}
const counts={};
fixed.forEach((n,m)=>{if(n)counts[label(m)]=(counts[label(m)]||0)+8192*n});
if(String([counts["1:010"],counts["1:100"],counts["1:001"],counts["0:111"],counts["0:000"]])
 !=="24576,40960,32768,24576,8192")throw Error("tail law");
```
