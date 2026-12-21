# Forty-two interior gap sites withstand three erasures; four defeat every bank

Use the [strict interior and positive divisor model](https://github.com/eliottcassidy2000/math/blob/3f525a72791960e6b2db6cd7d06f4011a81ccea8/research/fermat-gilbreath-hundred-panels-interior-composite-marks.md) for the fixed 100-panel replay. Read every prime factor at a chosen site; an erasure removes its position mark and all its factors. No prime-site anchor is allowed. This extends [one-erasure](https://github.com/eliottcassidy2000/math/blob/a280a4063f9d06ec98b4745fbea7f3da12324ba5/research/hardy-gilbreath-interior-gap-marks-one-erasure.md) and [two-erasure](https://github.com/eliottcassidy2000/math/blob/8906291de1e35016f2f8c6694edda6b4a25985f9/research/gauss-gilbreath-interior-marks-two-erased-sites.md) site bounds. **The exact fixed cost at three erasures is 42 sites. Four erasures are impossible even if every interior site is supplied.**

For each wrong candidate tape, each report either rejects it alone or forces a start residue at each stated divisor. In the latter case all reports coexist precisely when no pair forces different phases at a shared prime. Thus the minimum erasure count that revives a given tape is its number of single-report vetoes plus the minimum vertex-cover size of the pair-conflict graph on the remaining sites. This retains the true CRT consistency tests and has no heuristic probability step. It applies separately to each panel of the fixture.

## Three deletion witnesses give the whole fixed lower bound

In the overlap, each of the following sets can be deleted from the full reporting catalogue to leave an opposite-apex tape (suppress common prefix 435000):

```
591 643 735 737
581 643 705 765 767
681 685 687 689 693 695 699 701 705 707
```

A bank robust against three losses must meet each set in at least four sites: otherwise deleting its intersection leaves that same competitor. The first and second sets share only 643, the second and third only 705, and the first and third are disjoint. Adding their demands gives 12 with at most two duplications, so at least 10 distinct overlap sites are needed. The eight isolated panels need four apiece, giving 42.

An attaining overlap bank is `435591 435643 435689 435693 435695 435705 435735 435737 435765 435767`. The eight isolated lists below have individually sufficient reports at every listed address (both gap mark and all factors):
```
185545 185547 185549 185553
360561 360583 360603 360623
407187 407189 407199 407209
790251 790273 790275 790279
1053327 1053349 1053371 1053393
1240201 1240211 1240225 1240235
1301481 1301599 1301717 1301835
1446095 1446109 1446143 1446237
```

## Why four losses cannot be fixed
In the panel ending 435817 the actual apex is 2. The first deletion set admits a tape with apex 6 and offsets:
```
0 4 10 12 18 24 34 60 64 78 82 88 90 94 102 120 150 172 178 180 192 204 210 220 258
```
Those four sites are its only individual vetoes; all other forced phases are mutually compatible. Reading more divisors cannot help because the calculation already includes every positive prime factor at every permitted interior site. This is a rival under the finite observation model, not a consecutive-prime counterexample.

## Three archive lenses
- [Two–three mechanism survey](https://github.com/eliottcassidy2000/math/blob/768ef7a6b88554e1045c3a7e0c89b858115c0b0e/05-knowledge/results/two_three_closure_golden_pentagon_20261206/SURVEY.md): here the first genuine arity change is a demand of four hits on three overlap deletion sets, not a coincidence of integers.
- [Finite norm-triangle obstruction](https://github.com/eliottcassidy2000/math/blob/768ef7a6b88554e1045c3a7e0c89b858115c0b0e/05-knowledge/results/plane_binary_transfer_20261020/proofs/finite_norm_triangle_bridge.md): a coarse test can miss a realized local obstruction. Here a unary veto count misses inconsistent shared-prime phases; the added graph is the missing test.
- [Square-sum birth edges](https://github.com/eliottcassidy2000/math/blob/768ef7a6b88554e1045c3a7e0c89b858115c0b0e/research/first-42-mechanism-atlas-square-sum-collatz-projective.md): a backward-neighbor set is useful because it gives the actual incidence support, not its cardinality alone. Our three concrete supports similarly prove the bound by their intersection pattern.

## Exact replay
Take the [one-erasure replay](https://github.com/eliottcassidy2000/math/blob/a280a4063f9d06ec98b4745fbea7f3da12324ba5/research/hardy-gilbreath-interior-gap-marks-one-erasure.md), including its construction of G and its helpers through extra, but stop before const n=A.length. Append:

```js

const W=A.map(z=>variant(z,P,z.qs)), E=W.map((v,i)=>W.map((w,j)=>j>i?extra(v,w):0n));
const B=Array.from({length:146},(_,i)=>1n<<BigInt(i));
function canDelete(edges,k){if(!edges.length)return true;if(!k)return false;const [a,b]=edges[0];return canDelete(edges.filter(e=>!e.includes(a)),k-1)||canDelete(edges.filter(e=>!e.includes(b)),k-1);}
function safe(S,num=3){for(const b of B){let n=0,R=[];for(let i of S){if(W[i].mask&b)n++;else R.push(i);}if(n>num)continue;
 const ed=[];for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)if(E[Math.min(R[i],R[j])][Math.max(R[i],R[j])]&b)ed.push([R[i],R[j]]);
 if(canDelete(ed,num-n))return false;
}return true;}

const cuts=[[435591,435643,435735,435737],[435581,435643,435705,435765,435767],[435681,435685,435687,435689,435693,435695,435699,435701,435705,435707]], bank=[435591,435643,435689,435693,435695,435705,435735,435737,435765,435767];
for(const c of cuts){
 const S=A.map((v,i)=>[v.x,i]).filter(([x])=>!c.includes(x)).map(([x,i])=>i);
 if(safe(S,0))throw Error("expected live rival after cut");
}
if(!safe(bank.map(x=>A.findIndex(z=>z.x===x))))throw Error("bad overlap bank");
const I=[[185545,185547,185549,185553],[360561,360583,360603,360623],[407187,407189,407199,407209],null,null,[790251,790273,790275,790279],[1053327,1053349,1053371,1053393],[1240201,1240211,1240225,1240235],[1301481,1301599,1301717,1301835],[1446095,1446109,1446143,1446237]];
for(let a=0;a<I.length;a++)if(I[a])for(const x of I[a]){
 const z=O[a].find(o=>o.x===x);
 if(variant({...z,idx:{[a]:z.i}},[a],z.qs).mask!==(1n<<BigInt(G[a].C.length))-1n)throw Error("bad isolated backup");
}
```
