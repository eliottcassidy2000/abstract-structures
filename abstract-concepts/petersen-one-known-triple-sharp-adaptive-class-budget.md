# One known three-candidate read drops the Petersen class budget to seven

In the [Petersen class-read model](https://github.com/eliottcassidy2000/abstract-structures/blob/2628fc834b3807f3c9c09bfedfa585147541c50/abstract-concepts/three-to-five-moore-pentagon-edge-read-fault-budget.md), the ten candidates are split by two complementary pentagons, with their perfect matching pairing opposite classes. Exactly one candidate is hidden. A bit reports membership in its named support, each physical bit may be queried once, and one reply may be wrong. Replace **any one** of the fifteen edge supports by the union of its two endpoints and **any known third candidate**. The sharp adaptive class budget is then **seven**, in every case. The fixed budget is **seven** exactly when the triple is monochromatic and its two complementary vertices in that same pentagon are adjacent; otherwise it is **eight**.

This answers the one-read relaxation raised by the [literal third-strip obstruction](https://github.com/eliottcassidy2000/math/blob/a9ba8957ee08017ea4ec5b79aad9880b48dec6c1/research/collatz-petersen-third-strip-exclusion-through-32.md). It does not show that a physical placement with only one contaminated read exists, or that several contaminated supports can be made to work in the same square.

## Fixed budgets

Eight always work without using the changed read: if a cycle edge was changed, take all five edges of the other pentagon, and three covering the damaged cycle using its remaining four edges. If a spoke was changed, the original optimum already ignores it.

For a fixed bank to correct one bit, every opposite-class pair needs distance at least three. Sum the required distances over the five matched spoke pairs. An unchanged cycle edge contributes two, an unchanged spoke contributes zero, and the changed read contributes at most three. Thus six are impossible. A seven-read solution requires six cycle edges and one triple meeting three distinct spoke pairs, with every matched pair at distance exactly three.

Write the degrees of the chosen reads at a matched pair as a_i,b_i. If the triple is mixed and hits three distinct matched pairs then a_i+b_i=3 for all i. Suppose the triple hits A_i and B_j. Their required distance gives a_i+b_j≥5, or a_i≥a_j+2. But the reverse cross pair A_j,B_i cannot both be in the three-element support, and no chosen ordinary edge crosses classes, so a_j+b_i≥3 implies a_j≥a_i, contradiction.

For a monochromatic triple the cross-class supports are always disjoint. All cross distances at least three together with the matched equalities force the degree to be constant on each color. In the triple's own class its total degree is odd, so the common degree is odd. It cannot be three: that needs fifteen incidences, while the four remaining cycle edges plus the triple supply at most eleven. Thus that class has degree one, and its remaining two vertices must be covered by a single ordinary cycle edge. The other pentagon uses all five edges. This gives exactly the claimed criterion.

## Adaptive replay

Rotate cyclic indices and use the class exchange A_i ↦ B_(2i), B_i ↦ A_(2i) modulo five. These permutations preserve the class question and reduce the modified edge to either A_0A_1 or A_0B_0. Check each of the eight possible extra candidates for each representative. The exact no-error/one-error mask recursion gives failure at depth six and success at depth seven in all sixteen cases. The extra support is *known* when choosing the decision tree.

```js
const edge=[];
for(let i=0;i<5;i++)edge.push([i,(i+1)%5],[i,i+5],[i+5,(i+2)%5+5]);
const base=edge.map(([a,b])=>(1<<a)|(1<<b));
function test(i,v){
  const masks=base.slice(); masks[i]|=1<<v;
  const memo=new Map();
  function win(q,a,b,d){
    const possible=a|b;
    if(!(possible&31)||!(possible&992))return true;
    if(!d)return false;
    const key=q+32768*(a+1024*(b+1024*d));
    if(memo.has(key))return memo.get(key);
    for(let j=0;j<15;j++)if(q>>j&1){
      const s=masks[j], r=q^(1<<j);
      if(win(r,a&~s,(b&~s)|(a&s),d-1)&&
         win(r,a&s,(b&s)|(a&~s),d-1)){
        memo.set(key,true);return true;
      }
    }
    memo.set(key,false);return false;
  }
  if(win(32767,1023,0,6)||!win(32767,1023,0,7))throw Error([i,v]);
}
for(const i of [0,1])for(let v=0;v<10;v++)if(!(base[i]>>v&1))test(i,v);
```
