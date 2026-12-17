# The deep-binary one-error optimum reaches q=5 at depth three

At modulus 8q for **every odd prime q≥5**, the exact minimum number of fixed physical masks at distance three is **10(q+1)+9**, attained at the sharp height **2q**. This completes the small primes missing from the [deep-binary theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/af5be561286dc375c0d8bf7868222f6187d74b86/research/project03-one-error-deep-binary-times-large-odd-prime-exact-count.md) and its [six-full-column improvement](https://github.com/eliottcassidy2000/abstract-structures/blob/706c6f634b69f205c6b469559e6722b58ecfcb41/research/project03-six-full-columns-at-height-from-prime-17.md). The missing ingredient is that low-height columns need not read both children: they only have to offer opposite child choices across each selected pair.

## Lower bound (including q=5)

There are three top branches of two panels each. Write b=q+1, p for the number of pure column probes, t for the number of panels using only one pure leaf, and f for the number of branches having this defect in both panels. Each defective panel forces both mixed cells in every column. The original branch capacity argument gives indexed count at least
```
(6+t)b + (3−f)(2b−p−2) + p.
```
Add the exact `12−t` pure leaves, rather than just the looser global floor of six. For t>0 and b≥6 the resulting lower bound strictly exceeds 10b+9. In the four cases f=0,1,2,3, after using p≤b and t≥2f, the differences from 10b+9 are bounded below respectively by
```
t(b−1)−3,  (t−1)b−t−1,  (t−2)b−t+1,  2b−3.
```
Thus all twelve pure leaves are forced.

In a branch with at least one pure panel separator, the original deficiency inequality gives at least `4b−p−2` mixed probes. Add that pure separator for a total at least `4b−p−1`. A branch **without** a pure panel separator satisfies the same combined floor: it must buy at least three mixed probes in every column, since using just the two baseline cells leaves the two omitted children at distance two. If a pure column probe is absent and this branch buys exactly three mixed probes, the third probe cannot be a top-branch hit (both omitted children would receive the same hit). A proper panel hit raises the contribution of at most one row to two; an added cell raises none to two. Thus at least three of the four rows are deficient. Since each row can be deficient in at most one column, this saving relative to four probes in a missing-pure-column can occur at most once. Therefore the branch without a pure separator also costs `4b−p−1` or more. Summing gives `12+3(4b−p−1)+p≥10b+9`.

## Reach the floor without six full columns

Use the same branch construction as before, with two disjoint designated columns per branch. In those columns each panel needs the option to choose one child in the first column and the opposite in the second. For q=5,7,11,13 a direct height-2q check verifies that the three branches can use slope pairs **(4,5), (2,3), (0,1)** respectively. These slopes describe normal vectors; taking annihilators is a bijection on column labels. All remaining columns require only one cell per panel, available at height 2q by [the parent-height theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c1297a1a0d5fb8892c82d8720dcc3828d2d75d48/sources/hardy-project03-dyadic-odd-height-one-error.md). The old distance proof now works verbatim. For q≥17 the six full columns give the earlier upper bound. The six-column test is sufficient, not necessary: q=5 only has two full columns at this height.

The [position-specific path seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md), the [complementary slope-palette test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b3fb8666c0a2a81153f8288af02222553a453886/sources/project03-arbitrary-closed-projective-limit-palettes.md), and the [actual mixed-fault bank](https://github.com/eliottcassidy2000/math/blob/c98d89c5400df0a5f3da37d090561a7a1c788892/research/lonely-runner-sixteenth-physical-complements-exact-erasure-budget.md) all point to the same distinction: joint compatibility of the two reads can hold when neither column has every capability.

```js
const mod=(x,m)=>(x%m+m)%m;
for(const q of [5,7,11,13]){
 const H=2*q,A=Array.from({length:6},()=>Array(q+1).fill(0));
 for(let x=-H;x<=H;x++)for(let y=-H;y<=H;y++){
  if(!(x&1)&&!(y&1))continue;
  const X=mod(x,q),Y=mod(y,q);if(!X&&!Y)continue;
  const row=(x&1)?mod(x*y,8):mod(y*x,8);
  const panel=(x&1)?row%4:4+(row%4)/2, child=row>=4?1:0;
  let j=q;if(X){j=0;while(j*X%q!==Y)j++;}
  A[panel][j]|=1<<child;
 }
 const pairs=[[4,5],[2,3],[0,1]];
 [[0,2],[1,3],[4,5]].forEach((G,i)=>{
  const [a,b]=pairs[i];
  for(const g of G)if(![1,2].some(c=>(A[g][a]&c)&&(A[g][b]&(3-c))))throw Error([q,g,a,b]);
 });
}
```
