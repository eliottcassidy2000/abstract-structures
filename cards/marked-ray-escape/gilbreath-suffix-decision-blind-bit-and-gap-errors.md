# Blind errors on the suffix decision need four bits or three gap registers

Keep the deepest 58-label cap-14 mode-2 trusted window (seven cells, depth 44, offset 3). [Full shape recovery with an unflagged wrong read](https://github.com/eliottcassidy2000/math/blob/8520ccfd19c3f852b03d8b84a28dfb4078cc22bc/research/gilbreath_cap14_blind_bit_and_register_corruption_20261214.md) must move to a different window. But the [six suffix-fold conflicts](https://github.com/eliottcassidy2000/abstract-structures/blob/08c4e44496c11a8bd1d552f4171dfeeb0ab80a8d/cards/marked-ray-escape/gilbreath-cap14-suffix-hazard-noisy-taps.md) can already be resolved here by one fixed checksum bit after **one unflagged wrong bit (four distinct taps)** or **one arbitrarily corrupted entire gap (three distinct full registers)**. This assumes the binary window itself is trusted; the checksum does not need to know the location or existence of the error or see the trusted window.

**Four bits.** Read tap IDs (47,48,62,84), where ID 3i+b reads bit b of half-gap i. In the six collision pairs, one endpoint always reads 1100; its partner reads one of 0001, 0111, 1011. Each alternative has Hamming distance three from 1100. Output one exactly on the radius-one ball around 1100, and zero otherwise. Any three taps would need opposite bits at *all three* coordinates of every one of the six pairs, since opposite endpoints must be at distance at least three. [Only tap 84 has that property](https://github.com/eliottcassidy2000/abstract-structures/blob/a7ebfb6a178923f1e0c09e521a1e1ceda29bfe2b/cards/marked-ray-escape/gilbreath-suffix-decision-mixed-bit-erasure-checksum.md), so three distinct bit taps are impossible. Unlike a known erasure, an unflagged wrong bit cannot choose a different linear rule after the error.

**Three full half-gaps.** At gap indices (17,20,21), let each register vote one if its value lies in, respectively, {2,5,6}, {1,3}, {2,5}. Take the majority of the three votes. On every one of the six conflicts one side gives three ones and the other three zeroes; one bad register cannot change the majority. Two registers are impossible because their radius-one balls intersect whenever both words differ in at most two registers. The first two votes coincide with [Gauss's optimal known-erasure witnesses](https://github.com/eliottcassidy2000/math/blob/09dc8d07394160ba1c5cdd8dd4b9ec8c6c0fc5fb/research/gilbreath_suffix_decision_gap_erasure_and_linear_checksum_20261214.md). The third turns an erasure selection into blind correction.

The checkout is just a marked endpoint certificate. From the published [suffix replay](https://github.com/eliottcassidy2000/abstract-structures/blob/08c4e44496c11a8bd1d552f4171dfeeb0ab80a8d/cards/marked-ray-escape/gilbreath-cap14-suffix-hazard-noisy-taps.md) form its six pairs `D` and half-gap arrays `G`, then use:

```js
const ht=(i,j)=>(G[i][Math.floor(j/3)]>>(j%3))&1;
const universal=Array.from({length:171},(_,i)=>i).filter(j=>D.every(([a,b])=>ht(a,j)!==ht(b,j)));
if(universal.join()!=='84')throw Error('three-tap lower bound');
for(const [a,b] of D){
 const pair=[a,b].map(i=>[47,48,62,84].map(j=>ht(i,j)).join(''));
 if(!pair.includes('1100')||!pair.some(w=>['0001','0111','1011'].includes(w)))throw Error('bit witness');
 const v=[a,b].map(i=>[+(new Set([2,5,6])).has(G[i][17]),+(new Set([1,3])).has(G[i][20]),+(new Set([2,5])).has(G[i][21])].join('')).sort().join('/');
 if(v!=='000/111')throw Error('gap witness');
}
```

This is fixed-suffix computation after dropping conflicts that do not change the decision. It cannot be used to evaluate an arbitrary predecessor without first resolving [the older-gap transport issue](https://github.com/eliottcassidy2000/math/blob/78faee0589e7900dc1eb0452d3b53a432535c10c/research/gilbreath_cap14_suffix_hazard_predecessor_transport_20261214.md).
