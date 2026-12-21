# Mixed shores can save two named middles

For every D≥63, remove
```
H = {1,2,5,7,8,12,13,14,15,16,17,18,19,20,21}
```
from the uniform raw menu [0,D]. Its full two-difference square takes **five actual middles** using both shores, but **seven** if all non-endpoint middles must lie on the high shore. This disproves the proposed all-size one-saving bound left open by the [first mixed-shore census and reflection transfer](https://github.com/eliottcassidy2000/math/blob/218985bc2667c88b16b6a3b11942da3cc823be34/research/shannon-gilbreath-hole-menu-two-shore-exact-threshold-budget.md). No minimality of 21 among two-saving examples is claimed.

The endpoints 0 and D are forced. Remaining cells have short distance h and long distance D−k for h,k∈H. A high middle D−u covers the whole column k iff k−u≥0 and k−u∉H. A low middle u with u∉H covers all columns k≥u for each row h for which u+h or u−h belongs to the menu. These tests follow by considering the two possible points a distance D−k from the middle; D≥3·21 keeps short high-shore targets in the untouched part of the menu.

**Mixed construction.** Use {0,D,D−1,D−2,11}. High offsets 1 and 2 cover every hole before 11. All holes h satisfy either 11+h∉H or 11−h≥0 and 11−h∉H. The low middle 11 covers every column at or after 11. To see optimality, a three-middle bank fails by the [missing difference test](https://github.com/eliottcassidy2000/math/blob/273891ccbbf492fded61f356ff63dcfc3b119b73/research/weil-gilbreath-one-sided-hole-exact-three-port-difference-test.md), since r=min H=1 and 2−1=1 occurs. A four-middle bank with two high shifts must spend them on offsets 1 and 2 (forced by columns 1 and 2), leaving 14. If either extra shift is low, both columns 1 and 2 still need those same two high shifts, since there is no positive available low middle ≤2. Therefore there is no four-middle bank.

**High-only optimum.** Offsets 1 and 2 leave precisely 14,…,21. No pair of offsets covers that residual interval. In the following table, u lists all extra offsets that can cover column 21. To cover the interval with just two extra shifts, some other offset would have to cover every entry in one row of the second column. Direct substitution of k−u in the menu rules this out.

| u | Columns still missing |
|--:|:--|
|10|15,17,18|
|11|16,18,19|
|12|14,17,19,20|
|15|14,16,17,20|
|17|14,15,16,18,19|
|18|14,15,16,17,19,20|
|21|14,15,16,17,18,19,20|

The offsets {1,2,4,7,10} do cover every column. The short replay below checks both certificates, independent of the randomized search that found the example.

```js
const H=[1,2,5,7,8,12,13,14,15,16,17,18,19,20,21];
const S=new Set(H),ok=x=>x>=0&&!S.has(x);
const cover=(U,A)=>A.every(k=>U.some(u=>ok(k-u)));
const R=H.filter(k=>!cover([1,2],[k]));
if(R.join()!=="14,15,16,17,18,19,20,21")throw Error("residual");
for(let a=1;a<=21;a++)for(let b=a;b<=21;b++)
 if(cover([a,b],R))throw Error("two high shifts");
if(!cover([1,2,4,7,10],H))throw Error("high bank");
if(!ok(11)||!cover([1,2],H.filter(k=>k<11))||
   !H.every(h=>ok(11+h)||ok(11-h)))throw Error("mixed bank");
```

## Transfers

- [Zeckendorf hole menus](https://github.com/eliottcassidy2000/abstract-structures/blob/ee276d627d856745266ece7b8ce50bf305b88986/abstract-concepts/gilbreath-one-sided-holes-named-port-budget.md): the surviving 11 is a boundary mark, not a statistic of total hole population. Early occupied sites force two local coordinates, while the low port acts on the entire later block.
- [Two-terminal Mondrian compilation](https://github.com/eliottcassidy2000/math/blob/7a21104a54ef853ed4909b9de4b5ea2ade8ec353/research/mondrian-two-terminal-area-compilation-and-rational-lifts.md): a suitable port can compile an entire patch; restricting which side it enters changes the cost without altering the output relation.
- [Projective tetrahedral repairs](https://github.com/eliottcassidy2000/math/blob/a36a4700bc2e54371448179ecd726b44f93f90e3/05-knowledge/results/fermat_tetrahedral_pair_repairs_projective_weighting_20261211.md): treating both shores as interchangeable misses which marks are forced. The arithmetic obstruction here is witnessed by the individual residual columns, not by the rectangular aggregate.

This is an exact formal-menu result, not a statement about consecutive-prime gaps.
