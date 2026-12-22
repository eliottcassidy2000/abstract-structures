# Five-row Ferrers repairs have a bounded exceptional core

For a five-row binary board of width b, write E(b) for the largest possible minimum Ferrers edit cost over all such boards. This is the unweighted local star tariff in [Hardy's two-sector #151 distance theorem](https://github.com/eliottcassidy2000/math/commit/32ecabdc529a94e86dbfdce1c1fe4c90dc1c9b92), not the global Erdős problem. Use Riemann's permutation average: every weight-two or weight-three column contributes 7/5, every singleton or co-singleton 4/5, and constant columns zero. A complete weight-two or weight-three layer has ten columns and costs fourteen for every row order.

**Finite periodic core.** Every optimal board wider than 5082 has a removable complete layer (all ten weight-two subsets, or all ten weight-three subsets). Thus E(b+10)=E(b)+14 whenever b+10>5082. This does not compute every one of the ten eventual defects, but bounds the search for them.

Write P_ab for multiplicity of pair ab, Q_ab for its complementary triple, S_a and T_a for singleton and missing-one-site triple-complement multiplicities (i.e. T_a counts columns of weight four with missing site a). Let f(π) be the cost for order π, F its minimum, and Δ=7b/5−F. Concatenating whole middle layers with the explicit remainder banks below gives Δ≤7/5. Let U count all non-middle columns. The permutation average is at most 7b/5−3U/5, hence U≤2 (constants can be included in this sharper or weaker bound). The total of f(π)−F over the 120 row orders is at most 120Δ.

For an order abcde the savings from a weight-two column, relative to two, are one when its pair contains a or is bc, plus one when it is ab. A singleton saves one exactly if its site is a. The complementary savings are read backwards and are unchanged when a,b exchange. Put w_a=deg_P(a)+S_a. The signed cost difference for swapping the first two positions is therefore, up to overall sign,
```
δ_c=w_a−w_b−(P_ac−P_bc).
```
Fix a,b. For each of the three possible c this difference occurs in two disjoint pairs of orders (the two orders of d,e). Their excess over F is at least 2|δ_c|. Consequently Σ_c |δ_c|≤60Δ≤84. Summing the signed expressions gives 2(w_a−w_b)+(S_a−S_b), so |w_a−w_b|≤43. Each |δ_c|≤84, hence multiplicities on incident pairs differ by at most 127. Arbitrary pairs are linked by at most two incident-pair steps, giving a spread bound 254. By reversing the row order the same bound holds for Q. If neither full layer is present then each has a zero multiplicity, so there are at most 10·254+10·254+2=5082 columns. Removing a full layer subtracts fourteen identically from every order. Conversely a full layer can always be added, giving the recurrence.

## Degree eleven

The 5-by-6 tariff is exactly seven. Lower witness is the six masks [1,6,10,13,19,28], with rows zero indexed from the least significant bit. To attain eight, the permutation average forces every column to be in a middle layer: even one non-middle would reduce the mean from 8.4 to ≤7.8. There are only binom(25,6)=177100 unordered 6-multisets of the 20 middle masks. Exact replay below excludes eight. Thus Hardy's local degree-ten detour limit 14 (4 by 6 reaches seven edits) remains **14 at degree eleven**: the relevant full rectangles are 1×10, 2×9, 3×8, 4×7, 5×6; the first three are bounded by six, and the latter two are exactly seven. Filling unspecified arcs can only increase the minimum feedback cost and suffices to cover Hardy's two partial sectors. This is local reconfiguration, not the distributed #151 extension.

```js
const perms=[];
function perm(x,y){if(!y.length)perms.push(x);else for(const i of y)perm([...x,i],y.filter(j=>j!==i));}
perm([],[0,1,2,3,4]);
const cost=Array.from({length:32},(_,m)=>Uint8Array.from(perms.map(p=>{
  let s=0,peak=0,k=0;for(const i of p){const b=m>>i&1;k+=b;s+=2*b-1;peak=Math.max(peak,s);}return k-peak;
})));
const rows=[[],[1],[3,12],[1,6,24],[3,12,21,26],[3,3,12,20,24],[1,6,10,13,19,28],[3,5,6,9,10,20,24],[13,7,21,14,3,22,26,25],[3,12,6,10,9,18,17,20,24]];
const test=B=>Math.min(...perms.map((_,i)=>B.reduce((x,b)=>x+cost[b][i],0)));
if(rows.map(test).join()!=="0,0,2,3,5,6,7,9,10,12")throw Error("remainder");
const allowed=Array.from({length:32},(_,i)=>i).filter(x=>[2,3].includes(x.toString(2).split("1").length-1));
const sum=new Uint8Array(120);let checked=0;
function all(d,j){if(d===6){checked++;if(sum.every(x=>x>=8))throw Error("unexcluded board");return;}
 for(let k=j;k<allowed.length;k++){let c=cost[allowed[k]];for(let i=0;i<120;i++)sum[i]+=c[i];
 all(d+1,k);for(let i=0;i<120;i++)sum[i]-=c[i];}}
all(0,0);if(checked!==177100)throw Error("census");
```

Archive splices:
- [Nonunit determinant return slopes](https://github.com/eliottcassidy2000/math/commit/6f88adce42e99cae7cafbc367c74ef45b8e5bd8c) remove a forced common scale before reading the residual clock. Full layers here remove a uniform cost before comparing orders.
- [Half-period marked defects](https://github.com/eliottcassidy2000/math/commit/5e863ca6cd9dff0776dd01f5f325bb46872b331e) use a finite defect budget to control a long object. Here an exact at-most-two count of non-middle columns comes from averaging; the marked transposition budget then prices nonuniformity.
- [March fractal codec and tiling-square audit](https://github.com/eliottcassidy2000/math/commit/d60aac1532e1557c88edaf49f6dcbb42a16d067f) separate the weight layer from information inside it. Here the average cannot distinguish the choice of middle columns; the three swapped orders locate the within-layer discrepancy.
