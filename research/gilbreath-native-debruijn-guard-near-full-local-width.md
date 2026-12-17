# Native zero guards give near-full de Bruijn local width in the synthetic Gilbreath model

This sharpens the local word range of the [two-term wheel continuation](https://github.com/eliottcassidy2000/math/blob/fdd02837afdb35209193c5930b7b57afcb19d02c/research/gilbreath-two-term-growth-with-polylog-local-normality.md), not its applicability to actual primes. Keep the same initial prime prefix, wheel, two-term site growth, asymptotically logarithmic gaps, and arbitrarily late first failure. With L=log₂ log n, the strengthened local conclusion holds uniformly for b+d ≤ L−log₂ log(L+2)−C for a fixed sufficiently large C. Across any window of at least (log n)² starts in [n/2,n], a specified b-word in parity row d has its fair frequency to relative error O(L/(log n log(L+2))). All logarithm bases other than the base-2 ones written here are immaterial to the estimates (ln in the site asymptotics).

**Native guard.** Put P_h=2^floor(log₂(2^h/log(h+2))) in the source's dyadic height band h, and k_h=log₂ P_h. The source aligns every ramp in this band into a common residue interval of length O(√h+1), including the transition margins. A binary order-k_h de Bruijn cycle already contains 0^k_h, and k_h=h−O(log log h). Rotate it to place the whole common residue interval inside that existing zero run. There is no edit to the cyclic word. At a transition use the suitably rotated word on each side; both adjoining bands cover the transition guard (period divisibility of dyadic ramp starts and the same bounded low offset apply on both). Keep the source's finite early cutoff. Hence its wheel safety and binary seam arguments apply. Its clipped Pascal bound applies to arbitrary periodic bits and is unchanged by rotation. The sum of the P_h through current band h₀ is O(2^h₀/log(h₀+2))=o(2^h₀). Thus the driver sum is still H_j+o(H_j), and the source's first-failure pulse is still of asymptotic mean gap size. The uniformly bounded two-site modulation and O(log n) post-pulse shift do not change the two-term growth error.

**Exact cyclic counts and stronger partial bound.** A b-word in parity row d on a plateau is an affine rank-b function of b+d+1 site bits, by the successive rightmost-bit pivots. If b+d+1≤k_h, every output word therefore occurs exactly P_h·2^(−b) times per intact period. An incomplete period contributes absolute discrepancy at most P_h·2^(−b), not P_h: both its actual count and its expected count lie in [0,P_h·2^(−b)]. This uses positivity of counts, not cancellation.

As in the source, a fixed-ratio window meets only boundedly many plateaus, possibly cut by a ramp or the first-failure pulse. Exclude the starts whose finite input block intersects those exceptional parts. Their count is O(√L+b+d+1)=O(L), and touched plateau bands have h=L+O(1). For a window of W starts, dividing by W·2^(−b) now bounds the relative error by O(P_h/W+L·2^b/W) with the largest touched P_h. Use W≥(log n)², P_h=O(log n/log(L+2)), and 2^b≤P_h. The floor in k_h and bounded height shifts are absorbed in C. The same reasoning works with P_h of order 2^h/f(h) for a suitably slow, nondecreasing unbounded f that is stable under bounded shifts and satisfies Σ_{r≤h}2^r/f(r)=O(2^h/f(h)); the lost width is then log₂ f(L)+O(1).

**Three archive tests.** [Rule 30 reset monoid](https://github.com/eliottcassidy2000/math/blob/27fd225e25a48250a809991756669acec9cc3e76/01-canon/theorems/THM-4204-rule30-debruijn-reset-and-dyadic-prefix-saturation.md) distinguishes resetting a marked boundary state from editing the underlying cycle; this proof uses a native reset word. [Paired Zeckendorf transfer](https://github.com/eliottcassidy2000/math/blob/d3bd7f7496a5d3392aa85676efea3d27f2771f6e/05-knowledge/results/pair_zeckendorf_structure.out) distinguishes forbidden internal words from forbidden seams; only the finite starts crossing our physical seams enter the exception count. [Polygonal representation ladder](https://github.com/eliottcassidy2000/math/blob/fb7b1886d04a683b5015ecc77a1ba45655cc3a4e/05-knowledge/hypotheses/HYP-1962-additive-basis-entropy-ladder.md) distinguishes existence of a representative from controlled multiplicity; the partial-period gain uses exact fiber multiplicity, not merely all b-words occurring.

The replay checks the zero run and exact full/partial counts for small orders only, not consecutive-prime instances or the whole synthetic construction.

```js
function cyc(k){const a=Array(2*k+1).fill(0),w=[];function f(t,p){if(t>k){if(k%p===0)w.push(...a.slice(1,p+1));return}a[t]=a[t-p];f(t+1,p);for(let j=a[t-p]+1;j<2;j++){a[t]=j;f(t+1,t)}}f(1,1);return w}
let tests=0,partial=0;
for(let k=3;k<=11;k++){
 const w=cyc(k),P=w.length; if(w.slice(0,k).some(Boolean)||P!==2**k)throw Error("native guard");
 for(let d=0;d<k-1;d++)for(let b=1;b+d+1<=k;b++){
  const seq=w.slice();for(let j=0;j<=d;j++){const t=seq.map((x,i)=>x^seq[(i+1)%P]);seq.splice(0,P,...t)}
  const z=seq.map((x,i)=>{let t=0;for(let j=0;j<b;j++)t=2*t+seq[(i+j)%P];return t});
  const h=new Uint32Array(2**b);for(const v of z)h[v]++;
  const expected=P/2**b;if(h.some(e=>e!==expected))throw Error("cycle");
  for(const start of [0,1,Math.floor(P/3),P-1])for(const count of [1,Math.floor(P/3),P-1]){
   const g=new Uint32Array(2**b);for(let j=0;j<count;j++)g[z[(start+j)%P]]++;
   if(g.some(x=>Math.abs(x-count/2**b)>expected))throw Error("partial");
   partial++;
  }tests++;
 }
}
console.log({tests,partial});
```
