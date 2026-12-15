# A one-bit horizon for flagged XOR packets

In the [fresh XOR-packet experiments](https://github.com/eliottcassidy2000/math/blob/bc009310850cdc959e0190e1e6f3274ec12f5acc/research/reconnection-pure-circuit-tv-tie-breaks-at-two.md), flagged erasure and quiet replacement tie at one packet but differ at two. Instead of quiet replacement, ask how long **any one-bit compression of the flagged packet** can be lossless for testing. Each intact parity has null probability s/2, and the erased category has null probability 1−s. Write the three categories as +, 0, −; their likelihood ratios are 1+ρ, 1, 1−ρ, where 0<s<1 and 0<ρ<1.

Put λ=−log(1−ρ)/log(1+ρ). With one fixed binary channel used separately on each independent packet, exact total-variation preservation holds for some channel if and only if
```
m − 1 ≤ λ.
```
The bit “did an intact minus arrive?” achieves the entire range. Equivalently the last lossless number of packets is floor(λ)+1. If λ is not an integer, the same horizon holds even when the one-bit query may be chosen from previous outputs. This asks for best binary compression of the flagged experiment; the bit above is not quiet replacement.

## Proof by strict likelihood signs in observation fibers

For any observation channel, total variation is preserved exactly when no output fiber contains both a strictly positive and a strictly negative value of likelihood minus one, with positive conditional mass. This is equality in the conditional triangle inequality; likelihood exactly one can be grouped either way.

Under the bit “intact minus?”, if no minus arrived the full ratio is at least one. If at least one arrived the maximum possible full ratio is (1−ρ)(1+ρ)^(m−1), which is at most one precisely in the claimed range. Thus the bit retains the optimal decision, even though it does not retain every numeric likelihood.

Every binary read must put some two of +,0,− in a common output support. This includes randomized reads. Merging + and − loses even with all other packets neutral. Merging − and 0 loses as soon as there are two packets: append a +, giving (1−ρ)(1+ρ)<1 versus 1+ρ>1, and pad with neutrals if needed. If the common output supports + and 0, take one − and m−1 occurrences of 0, and compare to one − and m−1 occurrences of +. Under a fixed repeated channel these two words share an output transcript and lie on strictly opposite sides precisely when m−1>λ. This proves the upper bound even for a randomized fixed per-packet kernel.

For an adaptive bank with noninteger λ, if the first bit merges + and 0, append one − and floor(λ) occurrences of +, with any remaining packets neutral. This *same suffix* puts the two histories on opposite sides of one and permits the same future output transcript under every adaptive choice. The other two merges already used common suffixes. At integer λ the last construction can land on a likelihood tie, so the adaptive boundary case is not asserted here. At ρ=1 the minus likelihood is zero, and the intact-minus bit preserves TV at all lengths. At s=0 or s=1 the three-symbol positive-support premise does not apply.

## A weak-bias consequence

For 0<ρ<(√5−1)/2, one has 1<λ<2. In that range the erasure flag and parity together can be compressed to **one bit per packet with no TV loss for two packets**, but three force a strict loss even against feedback. This is compatible with the one-packet tie breaking at two for quiet replacement: the lossless bit deliberately keeps the negative extreme rather than inventing a fair sign on erased packets. It is also different from the [one-bit repeated named-survival test](https://github.com/eliottcassidy2000/math/blob/384eb2ee59afe9766863e2280867d60691797871/research/nine-clock-two-arc-tournament-likelihood-and-100-gap.md), which has different likelihood ratios.

## Exact replay

```js
function tv(P,Q,n){
 let z=0;
 function go(m,p,q){
  if(!m){z+=Math.abs(p-q);return;}
  for(let i=0;i<P.length;i++)go(m-1,p*P[i],q*Q[i]);
 }
 go(n,1,1);return z;
}
// s=1/2 and rho=1/2, probabilities on denominator 8.
const P=[3,4,1],Q=[2,4,2];
for(let n=1;n<=4;n++){
 let best=0;
 for(let i=0;i<3;i++)best=Math.max(best,tv([P[i],8-P[i]],[Q[i],8-Q[i]],n));
 if((best===tv(P,Q,n))!==(n<=2))throw Error(n);
}
```
