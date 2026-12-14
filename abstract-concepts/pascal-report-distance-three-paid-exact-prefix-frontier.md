# Target-aware transport: protect three paid outputs without reconstructing all 35 bits

The [simplex redundancy result](https://github.com/eliottcassidy2000/math/blob/5227ac81e44399b0048ea3929d495410b5022853/research/heraclitus_gilbreath_pascal_simplex_mixed_parity_erasure_frontier_20261214.md) asks to preserve the full 35-payment guarantee and hence recover every raw answer. The [progressive schedule](https://github.com/eliottcassidy2000/math/blob/a2d3834f1d25493520c68c7ae87e68b6164df4d1/research/gilbreath_progressive_pascal_erasure_robustness_exact_non_nested_orders_20261214.md) asks for nested reads. A weaker target, **at least three paid outputs**, has an exact nested transport frontier: with the original 35 systematic reports and r additional separately delivered linear parity reports, for 0≤r≤12 the optimal distance to any bad completion is exactly 6+r. Thus tolerate any e erased reports and f erroneous reports with e+2f≤5+r. These are independent failures of already computed reports, not missing prime bits or missing computation of a shared parity.

## Restricted distance, not minimum distance of the whole code

In the original [meet-closed chart](https://github.com/eliottcassidy2000/abstract-structures/blob/5372290cd58f5d83dee261d682bf473db34e1a1d/cards/marked-ray-escape/pascal-raw-read-saturation-meet-closure.md), each bucket-coordinate vector z has least compatible output weight wt(z), and b=Zz. The authentic z is all ones, and its raw syndrome b has eight ones. A bad completion for the new target is one of exactly 1+35+binom(35,2)=631 bucket-coordinate words of weight at most 2. (Using two cells of the same bucket only produces the zero bucket-coordinate word, already included.)

If C(b)=(b,Pb) is the report word after adding checks, the actual relevant distance is the smallest Hamming distance from C(b) to C(Zz) among these 631 bad words. Every bad word with distance d can be excluded under all e erasures and f errors in the authenticity and alternative hypotheses precisely when d>e+2f: erase some of their differing positions; on the rest the two radius-f Hamming balls meet iff the number left is at most 2f. No claim of full-message recovery is made.

The exact smallest raw distances for bucket weights 0,1,2 are respectively **8,6,7**. The unique minimum at weight 1 is the bucket 507. That counterword differs in exactly the six lanes {40,185,248,249,253,313}. Consequently r appended reports cannot put it farther than 6+r, regardless of parity design.

## A single nested construction attains that ceiling

Append eight independent report channels carrying the answer of lane 40, then four carrying the XOR of lanes 248 and 504. Repeated check functions are permitted here because it is the separately delivered report, not the underlying computation, that can be erased or corrupted. Exhaustion of the 631 bad words gives minimum distance 18 for the full 12-channel extension. Dropping any 12−r checks decreases any distance by at most 12−r. Hence **any** r-channel subcollection of this design is optimal for the target, for every r up to 12. The design's maximum fan-in is two.

For example, the original transcript alone tolerates five erased reports while still proving at least three paid cells. Twelve transport checks extend that to 17 erasures (or any mixed budget e+2f≤17). The previous 35-paid code optimizes a different guarantee. No claim is made past the 12-check prefix or about preserving this weaker bound after missing physical inputs, and none of this establishes the prime wall.

## Historical connections

- [AMM 12592 referee's earliest clock budget](https://github.com/eliottcassidy2000/math/blob/491ee67d6c4dc51048d89fec2e2ede4540d79f7c/05-knowledge/results/amm12592_S_referee_frag_apriori.json): a worst competitor caps the budget uniformly; here one named low-weight bucket is an upper-bound witness for *every* appended check matrix.
- [Ramified tournament bank actions](https://github.com/eliottcassidy2000/math/blob/5b210080cb0ae1d466639cc54b71a2c7faa6cbe4/05-knowledge/results/session111_scale_connections_20261030/README.md): joint port information differs from separate marginals. Here check correlation is useful against independent report losses, but the very same dependence offers no defense against a common upstream failure.
- [Three-arc tournament module mirror](https://github.com/eliottcassidy2000/math/blob/09aefba00f5504e32b8ba8c21ea013780d09b735/05-knowledge/results/sixty_three_bridge_20261113/MIRROR_MODULE.md): retaining a coarser response need not keep all rooted information. Here a partial certified count allows many reports to remain ambiguous, whereas the sharp 35-count target requires full uniqueness.

```js

const N=8192,L=512,h=N/L-1,p=[],s=new Uint8Array(110000);
for(let x=2;p.length<N+3;x++)if(!s[x]){p.push(x);for(let j=x*x;j<s.length;j+=x)s[j]=1;}
const lane=new Uint8Array(L);
for(let v=0;v<L;v++)for(let q=h;;q=(q-1)&h){lane[v]^=((p[N-q*L-v]-1)>>1)&1;if(!q)break;}
const Q=[40,56,104,120,168,184,248,41,57,185,249,42,58,106,122,170,186,250,187,251,252,253,254,255,296,312,504,313,505,506,507,508,509,510,511].sort((a,b)=>a-b);
const n=Q.length,sub=(a,b)=>(a&b)===a;
function solve(b){let z=[];for(let i=0;i<n;i++){let v=b[i];for(let j=0;j<i;j++)if(sub(Q[j],Q[i]))v^=z[j];z.push(v);}return z;}
if(solve(Q.map(q=>lane[q])).some(x=>x!==1)||p[N]!==84047)throw Error("marked fixture");

const w=x=>{let k=0;while(x){x&=x-1n;k++;}return k;};
const T=Q.reduce((a,u,i)=>a|(BigInt(lane[u])<<BigInt(i)),0n);
const Z=Q.map(v=>Q.reduce((a,u,i)=>a|(BigInt(sub(v,u))<<BigInt(i)),0n));
const c=(u)=>1n<<BigInt(Q.indexOf(u));
const checks=[...Array(8).fill(c(40)),...Array(4).fill(c(248)^c(504))];
const byWeight=[[],[],[]];byWeight[0].push(T);
for(let i=0;i<n;i++){byWeight[1].push(T^Z[i]);for(let j=i+1;j<n;j++)byWeight[2].push(T^Z[i]^Z[j]);}
const nearest=byWeight.map(a=>Math.min(...a.map(w)));
if(nearest.join()!=="8,6,7"||byWeight[1].filter(x=>w(x)===6).length!==1||w(T^Z[Q.indexOf(507)])!==6)throw Error("nearest");
const all=byWeight.flat();if(all.length!==631)throw Error("census");
for(let r=0;r<=12;r++){
 const d=Math.min(...all.map(x=>w(x)+checks.slice(0,r).reduce((s,q)=>s+(w(x&q)&1),0)));
 if(d!==6+r)throw Error([r,d]);
}
console.log({cases:all.length,nearest,finalDistance:18});
```
