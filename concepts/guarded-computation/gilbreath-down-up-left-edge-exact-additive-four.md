# Exact down/up left-edge count: the additive excess is four

**Proved for every K≥10.** In an increasing integer catalogue of K labels, suppose that the first left-edge comparison is strictly down on **every** quadruple. The maximum number of quadruples whose second left comparison is up is exactly
```
binom(K−1,3) + binom(K−3,3) + 4.
```
This closes the [previous +4 to +28 bracket](https://github.com/eliottcassidy2000/math/blob/7d1ea1d97d1fe8694059835654723ab1c4d89484/research/gilbreath-down-up-left-edge-count-bounded-additive-excess.md). In particular the sharp fraction is 8/K−24/K²+144/K⁴+O(K⁻⁵). This is only a counting result for catalogues, not for a prime sieve or the anchored prime wall.

## Reflect the interior and distinguish the two kinds of turns

Remove the largest original label; reflect and negate the remaining n=K−1 labels and translate so x₀=0. Every triple of the original interior could be extended by the removed label. Thus the first-down hypothesis is equivalent to hereditary increasing gaps in the reflected interior, or x_(j+1)≥2x_j+1 for all j≥1. The interior down/up counts are the negative third signed differences in that reflected catalogue. The prior [source-adjacency law](https://github.com/eliottcassidy2000/math/blob/206207ca4637f494dd0b0f5a1d4d669093b851fd/research/ramanujan-gilbreath-hereditary-reversal-sparse-sharp-density.md) puts them on (a,b,k,k+1). They pass when
```
3x_b − x_a < t_k,      t_k = 3x_k − x_(k+1) ≤ x_k − 1.
```

There are binom(n−2,3) baseline candidates b≤k−2. Let L_k count those candidates that fail. Let G_k count the extra passes with b=k−1, so 0≤G_k≤k−1. The interior excess over baseline is the sum of G_k−L_k. At most binom(K−1,3) quadruples use the largest original label.

### First key: gains never occur at consecutive pivots

A gain at k−1 gives x_k < 3x_(k−1)−3x_(k−2)+x_a for a≤k−3. A gain at k instead gives x_k > 3x_(k−1)−x_b+1 for b≤k−2, by the displayed bound on t_k. These inequalities are incompatible. This statement is about *extra gains*, not all turns. It is a different slice of the [hereditary first-reversal incompatibility](https://github.com/eliottcassidy2000/abstract-structures/blob/28e203027663eafcbbd3631ccba7944bbd259d2d/concepts/guarded-computation/gilbreath-first-reversals-form-an-independent-set.md).

### Second key: pay all but the first four gain groups and two possible singletons from actual losses

If G_k=m≥2, the least earlier index that gains is i=k−1−m, because 3x_(k−1)−x_a decreases strictly in a. Therefore t_(k−1)<x_i. At h=k−1 all baseline candidates with second index at least max(1,h−m) are losses. For h≥5 these pay every one of the m gains: if m≤h−2 there are m−1 groups of at least two losses; for m=h−1 or h all binom(h−1,2) are losses and suffice.

If G_k=1, then t_(k−1)<x_(k−2). If 3x_(k−3)≥x_(k−2), the pair of earlier indices (0,k−3) is a loss at h=k−1 and pays the gain locally. Otherwise t_(k−3)<0, so **every** baseline candidate at h=k−3 is a loss. Use one of those as a far payment when h≥5. There is at most one far request per h; if it occurs, binom(h−1,2)≥h+1 pays it even if all h gains at k=h+1 demand local payments too. No loss is charged twice.

Thus gains with k≥6 are all paid by losses at h≥5, except for a possible far singleton at each of k=6 and k=7. Denote those unpaid indicators by f₆,f₇. The interior excess is at most
```
G₂+G₃+G₄+G₅+f₆+f₇ − L₃ − L₄.
```
Nonzero terms in this sequence are nonconsecutive. At k=4, G₄≥2 forces L₃≥1 by the same local payment count. At k=5, G₅=2 forces L₄≥2, and G₅≥3 forces L₄≥3. If G₅>0, then G₄=f₆=0; use G₂+G₃≤2, G₅−L₄≤1, and f₇≤1. If G₅=0 and G₄>0, then G₃=0; use G₂≤1, G₄−L₃≤2 and f₆+f₇≤1. If both G₄,G₅ are zero the bound is at most three. In all cases the excess is at most four.

## Attainment

The earlier bracket's reflected prefix (0,1,3,11,23,73,147,370,741) has seven gains and three losses, checked below. Extend indefinitely by x_(j+1)=2x_j+1. Each new pivot has threshold x_j−1 strictly above 3x_(j−2), so loses no baseline candidate. Undo the reflection and append an original final label sufficiently far right. All quadruples using it are down/up: their first comparison never sees the terminal label, and the final gap makes their second comparison positive in the stated direction. Thus both contributions attain the upper bound, proving the equality.

A useful distinction: using a distant endpoint is an existence construction for an integer catalogue. The [square-sum prefix archive](https://github.com/eliottcassidy2000/math/blob/5593eaf8d5f76246eb78f2c93e02a8ba526f970a/00-navigation/S124.md) has a similar named-prefix versus available-suffix distinction, but is not a transfer to prime realization.

```js
function tally(x){
 const by=[];let score=0;
 for(let k=2;k+1<x.length;k++){
  const t=3n*x[k]-x[k+1];let g=0,l=0;
  for(let a=0;a<k-1;a++)if(3n*x[k-1]-x[a]<t)g++;
  for(let b=1;b<=k-2;b++)for(let a=0;a<b;a++)if(3n*x[b]-x[a]>=t)l++;
  by.push([k,g,l]);score+=g-l;
 }
 return [score,by];
}
const x=[0n,1n,3n,11n,23n,73n,147n,370n,741n];
const p=tally(x);
if(p[0]!==4)throw Error("lower witness");
for(let n=10;n<=80;n++){x.push(2n*x.at(-1)+1n);if(tally(x)[0]!==4)throw Error("tail");}
const earlyLoss4=[0,0,2,3,3],earlyLoss3=[0,0,1,1];
for(let h=5;h<=100;h++){
 const slots=(h-1)*(h-2)/2;
 if(slots<h+1)throw Error("far+near capacity");
 for(let m=2;m<=h;m++){
  let pay=0;for(let b=Math.max(1,h-m);b<=h-2;b++)pay+=b;
  if(pay<m)throw Error("near capacity");
 }
}
let max=-Infinity;
for(let g2=0;g2<=1;g2++)for(let g3=0;g3<=2;g3++)
for(let g4=0;g4<=3;g4++)for(let g5=0;g5<=4;g5++)
for(let f6=0;f6<=1;f6++)for(let f7=0;f7<=1;f7++){
 const A=[g2,g3,g4,g5,f6,f7];
 if(A.some((v,i)=>i&&v&&A[i-1]))continue;
 max=Math.max(max,A.reduce((s,x)=>s+x,0)-earlyLoss3[g4]-earlyLoss4[g5]);
}
if(max!==4)throw Error("prefix bound");
console.log(p);

```

## The exact starting label and all small K

The same bound is attained already at **K=9**, and there are only five smaller cases with any possible quadruple. For K=4,…,9 the exact totals are **1, 5, 13, 27, 48, 80**; equivalently their baseline excesses are 0,1,2,3,3,4. The respective reflected interior witnesses are:

```
0,1,3
0,1,5,11
0,1,3,11,23
0,1,5,11,37,75
0,1,5,11,37,75,151
0,1,5,11,37,75,190,381
```

For the upper bounds it suffices to truncate the early-pivot proof: at most two consecutive pivot slots ending at 3 contribute at most 2; allowing pivot 4 adds the independent choice of 2 and 4, but gains of size 3 at pivot 4 already pay one loss at pivot 3; allowing pivot 5 cannot raise the ceiling of 3, because three or four gains there pay the three losses at pivot 4. Pivot 6 reaches 4 as shown. Doubling the last displayed row with the +1 tail extension keeps the excess four at every larger K. Thus the exact equality B(K)+4 holds for all **K≥9**.
