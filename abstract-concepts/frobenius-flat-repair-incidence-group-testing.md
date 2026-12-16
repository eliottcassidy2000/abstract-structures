# Incidence in a flat quartic repair fiber is exactly cut group testing

Starting point: [the flat repair histogram classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee908d0dd5f3d2da2e8a00c4d6c9de96e68173b0/notes/quartic-repair-flat-histograms-mixed-radix-lattices.md) and [the F₂ excluded-quadratic correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9ee613ee0b88912e76221d6b7d598ac260261824/notes/quartic-frobenius-one-repair-per-rank-mixed-radix.md). This is an exact read budget for the named finite same-prime repair fiber, not a cross-prime or Lean claim.

Use operator dimension r=2^s−1 and the flat histogram: exactly one repair W_j of each ambient rank 2j. The mixed-radix factors are powers of two. Thus the hidden composition of s is a cut set C in the gaps {1,…,s−1} of an s-bit word. Gap j is between bit positions j−1 and j, numbered from the low end. Decode an index j into consecutive blocks of binary digits separated by the cuts. Each block selects a level of one primary chain. The read W_u⊆W_v is true iff every block of u is numerically ≤ the corresponding block of v.

## What any query reads, and how to realize any pool

In a comparison (u,v), call a differing bit bad if (u,v) has (1,0) there and good if it has (0,1). For each bad bit at position ℓ its block must reach the next good bit above it. There is no hope if no such good bit exists. Otherwise collect the union K of the gaps from each bad position to its next good position. Inclusion is then **exactly** the test C∩K=∅. Indeed a block passes iff its highest differing bit is good, or there is no difference. The read does not distinguish which cut caused a negative answer.

Conversely, for a desired pool K, break its gap indices into maximal runs [a,b]. Put a bad bit in position a−1 and a good bit in position b for each run. Put zeros in both indices elsewhere. The runs give distinct comparison bits, and this realizes exactly that pool. In particular a singleton gap j is tested by W_(2^(j−1))⊆W_(2^j). So ordinary deterministic group testing is the precise query model here, not an analogy about information content.

## Sharp budgets with and without a lie

Over F₅ all 2^(s−1) cut sets are realized. Without lies, s−1 singleton queries recover the lattice; fewer binary queries cannot distinguish all those types even with feedback. If the cut set is known sparse, ordinary binary splitting applies to the pools, while for zero or one unknown cut the exact budget is ceil(log₂ s) via distinct binary labels. Over F₂ the first gap is prohibited unless it is absent anyway (a first radix two with a second factor would require the forbidden quadratic). Hence the unrestricted eligible gap count is n=s−2 for s≥2, versus n=s−1 over F₅.

For s≥3 and n≥1, **one adversarial false bit, with no physical comparison reread, needs exactly 2n+1 reads in the adaptive worst case.** Three distinct physical queries for a singleton are available: use the basic bad/good pair, then either put a common 1 in an unused bit position or make that unused position good. These variations do not change its pool. Read every singleton twice using distinct pairs, and if the lone inconsistent pair appears, read it a third way. This gives the upper bound.

For the lower bound, follow the truthful transcript of the all-cut lattice. Against that cut set and the set missing just one eligible cut j, only the pool {j} distinguishes them. Every singleton pool must be asked at least twice along the truthful all-cut transcript; otherwise the alternative could give that transcript with one lie. If an algorithm used at most 2n reads, that transcript would consist of exactly two singleton tests per cut. Flip the final answer. It now fits both the all-cut lattice (lie at the last test) and the lattice missing that last cut (lie at its earlier singleton test). One more read is necessary. The physical no-reread condition is essential only for realizing distinct versions of a pool: at s=2 over F₅ there is only one informative physical comparison and one lie cannot be corrected without rereading it.

## Exhaustive check of the query dictionary

```js

function oracle(S,u,v,s){let d=1;for(let j=1;j<=s;j++)if(j===s||((S>>(j-1))&1)){let rad=(1<<j)/d;if(Math.floor(u/d)%rad>Math.floor(v/d)%rad)return false;d=1<<j;}return true;}
function query(K,s){let u=0,v=0;for(let j=1;j<s;){if(!((K>>(j-1))&1)){j++;continue;}const a=j;while(j+1<s&&((K>>j)&1))j++;u|=1<<(a-1);v|=1<<j;j++;}return [u,v];}
function pool(u,v,s){
 let K=0;
 for(let j=0;j<s;j++)if(((u>>j)&1)&&!((v>>j)&1)){
  let z=j+1;while(z<s&&(((u>>z)&1)||!((v>>z)&1)))z++;
  if(z===s)return -1;
  for(let d=j+1;d<=z;d++)K|=1<<(d-1);
 }
 return K;
}
let count=0;for(let s=1;s<=6;s++){
 for(let S=0;S<(1<<(s-1));S++)for(let u=0;u<(1<<s);u++)for(let v=0;v<(1<<s);v++){
  let K=pool(u,v,s);if(oracle(S,u,v,s)!==(K>=0&&!(S&K)))throw Error("alias");count++;
 }
 for(let K=0;K<(1<<(s-1));K++)if(pool(...query(K,s),s)!==K)throw Error("pool");
}

console.log(count);
```

This prices incidence reconstruction of the ranked lattice after the histogram is known; it does not identify the irreducible polynomial labels, the actual coordinate embedding, or a lift to higher Witt precision.
