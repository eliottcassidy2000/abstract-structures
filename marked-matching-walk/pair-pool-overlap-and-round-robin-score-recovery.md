# Pair pools overlap even when they share no pairs

The [single-pool information budget](https://github.com/eliottcassidy2000/math/blob/982ae1b5889ef2093ab8d4546ae90ef083f68809/research/reconnection-pooling-exact-information-budget.md) applies to one binned collision score. Here compute the joint budget when several summaries are made **from the same iid word**. This differs from [rotating the partition between draws](https://github.com/eliottcassidy2000/math/blob/8ece98298f0d85028c2db2236fb9668a82c6e5f4/research/reconnection-rotating-pools-projector-overlap.md). In particular two pairings that share no pairs have correlation tending to one-half as collision summaries, although keeping their two raw labels at each draw recovers the entire word.

## An exact cross-score identity

Let the iid labels have masses p_i>0. For partition P use kernel K_P(x,y)=1_{P(x)=P(y)}/p(P(x))−1 and score B_P=Σ_(u<v)K_P(X_u,X_v) for k draws. With another partition Q, write p_{gh} for the mass of the intersection of bins g,h. Then
```
Cov(B_P,B_Q) = binom(k,2) · [Σ_(g,h) p_{gh}²/(p_g p_h) − 1].
```
Terms with different unordered draw pairs vanish because the kernels are conditionally mean zero in either input. For one pair, expand the two centered kernels and condition on its common intersection cell. This proves the identity. The unpooled score is the singleton partition F, with Var(B_F)=binom(k,2)(q−1). Cov(B_F,B_P)=Var(B_P)=binom(k,2)(number of bins of P−1). Thus the linear projection of the full score onto a bank of pooled scores is determined exactly by its cross-score matrix, not by bin counts alone.

## Distinct pairings and the round-robin recovery

Take even q≥4 with uniform masses and pool into unordered pairs. Set u=q/2−1. The diagonal normalized variance is u. Between pairings P,Q sharing C pair edges it is q/4+C/2−1: each contingency intersection contains one point except those C shared pairs, which contain two. In particular edge-disjoint pairings have positive overlap once q>4. If keeping raw labels one would meet the two partitions and recover every individual label from edge-disjoint pairings; the projected summaries do something different.

For t pairwise edge-disjoint pairings, all covariances off the diagonal equal v=q/4−1, in units of binom(k,2). The vector of covariances with the full score has every entry u. The equal-weighted sum of the t summaries, multiplied by u/[u+(t−1)v], is therefore the least-squares estimate of the full collision score. It retains the exact variance fraction
```
t u² / [(q−1)(u+(t−1)v)].
```
For fixed t as q grows this tends to t/(t+1), in particular only two-thirds for two disjoint pair pools. This is a linear-score budget, not a claim about TV or optimal nonlinear inference from exact integer summaries.

At the other extreme choose all q−1 perfect matchings of a one-factorization of the complete graph (a round-robin schedule). The recovery becomes **pointwise**:
```
B_F = (1/u) Σ_(round-robin matchings P) B_P.
```
For equal labels every matching has kernel u. For different labels exactly one matching has kernel u and every other matching contributes −1; the sum is −u. This proves the identity before summing over draw pairs. At q=4 the three pairings are the three elementary tetrahedral pair choices; they are pairwise orthogonal as centered scores, and their sum is the full score. The [two-arc selector towers](https://github.com/eliottcassidy2000/math/blob/384eb2ee59afe9766863e2280867d60691797871/research/nine-clock-two-arc-tournament-likelihood-and-100-gap.md) give a complementary instance of a named signal retained by a construction but lost in a scalar read.

## Replay

```js
function check(q){
 const M=[];
 for(let a=0;a<q-1;a++){
  const bin=Array(q);bin[q-1]=bin[a]=0;
  for(let i=1;i<q/2;i++)bin[(a+i)%(q-1)]=bin[(a-i+q-1)%(q-1)]=i;
  M.push(bin);
 }
 for(let x=0;x<q;x++)for(let y=0;y<q;y++){
  const F=x===y?q-1:-1;
  let sum=0;for(const b of M)sum+=b[x]===b[y]?q/2-1:-1;
  if(sum!==(q/2-1)*F)throw [q,x,y,sum];
 }
 for(let i=0;i<M.length;i++)for(let j=0;j<M.length;j++){
  let s=0;for(let x=0;x<q;x++)for(let y=0;y<q;y++){
   s+=(M[i][x]===M[i][y]?q/2-1:-1)*(M[j][x]===M[j][y]?q/2-1:-1);
  }
  if(4*s!==q*q*(i===j?2*q-4:q-4))throw [q,i,j,s];
 }
}
for(const q of [4,6,8,10,16,24])check(q);
```
