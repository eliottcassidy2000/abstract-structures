# 2,898 columns in the full optimistic Gilbreath restart ledger

With the anchor deadline 4,692,519, initial time 16 and total drop 8,191, **153 layers reach width 2,898** in the full optimistic max-plus restart recursion. The 2,898th column finishes at 4,690,778; the next would finish at 4,693,825. Together with [Shannon's 2,901 universal ceiling](https://github.com/eliottcassidy2000/math/blob/61fdd6b3ad48dcbd44fb447329ac64475866be70/research/shannon-gilbreath-arbitrary-quotas-universal-row-path-ceiling-2901.md), the optimum for the exact optimistic ledger is in [2,898,2,901]. This improves [Hardy's 2,894 lower witness](https://github.com/eliottcassidy2000/math/blob/d59749c70cd3d5348fbe4802924469eda8930df1/research/hardy-gilbreath-block-compressed-quota-ledger-2894.md). Neither bound applies to the stronger nonrestarting ledger, and the lower witness uses independently best-case local baseline windows, **not** the actual prime-derived source. [Neményi's actual 2,780 finite certificate](https://github.com/eliottcassidy2000/math/blob/af3bef77b0ddec9169d7f4f7e27e0a588c018d81/research/nemenyi-gilbreath-2780-uneven-terminal-height-quotas.md) is distinct.

## Two adjacent rows produce a better seed, but not a stricter ceiling

Write g(j,q) for the all-period optimistic stopwatch; S(q) for the sum across the row and G(q) for its rightmost stopwatch. One can take the quotas in increasing order for the **full** ledger by [the adjacent-row exchange](https://github.com/eliottcassidy2000/math/blob/395cfa0ba5c7a5a1aa8a7573f16ce76299be7d7e/research/littlewood-gilbreath-pascal-quota-sorting-and-actual-counterexample.md).

For two consecutive rows a≤b, a path entering the first on the left and leaving the second on the right has maximal length
```
B(a,b)=S(b)+max_k ( g(k,a)+sum_{j<k}(g(j,a)−g(j,b)) ).
```
This includes the shared column in both rows. In the backwards suffix DP retain minimum right-column cost r at total suffix drop s and **first suffix quota b**. A smaller r dominates at any fixed (s,b): all existing suffix tests already passed, and every new rightward continuation increases with r. When adding a≤b impose both
```
Q−s−a+S(a)+r ≤ deadline−16
Q−s−a+B(a,b)+r−G(b) ≤ deadline−16
```
before relaxing the state (s+a,a) to r+G(a). The second subtracts G(b) because B traverses b already. Every path used here is mandatory in the full grid. Thus an infeasibility in this relaxed DP would be rigorous for the full ledger (after using sorting). However the two-row relaxation in fact remains feasible at 2,901. It yields the following witness, and the full replay shows precisely where it fails. One would need more general paths to rule out any of the last three widths.

## Full verification of the quota witness

```js
const plan=[1,8,8,8,8,10,10,11,12,12,13,14,15,16,16,16,16,16,17,18,18,19,20,20,21,22,23,24,24,25,26,27,28,28,29,30,31,32,32,32,32,32,32,32,32,32,32,32,32,35,36,37,37,38,39,40,40,41,42,43,44,44,45,46,47,48,48,48,49,50,51,52,53,54,54,55,56,57,58,59,60,61,62,63,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,65,66,67,68,68,69,70,71,72,72,73,73,74,75,76,77,78,79,80,80,80,81,82,82,83,84,85,86,87,88,88,89,90,91,92,93,94,95,96,96,96,96,96,97,98,99,100,100,101,102,103];
function rad(j,L){
 if(L<=0||j>=L)return 0;
 if(!j)return L;
 const R=2**Math.ceil(Math.log2(j)),h=R/2,k=Math.floor(L/R),d=L%R;
 const B=Math.floor(k/2)*R+(k%2)*d;
 return j===R?B:B+rad(j-h,k%2?Math.max(0,h-d):Math.max(0,d-h));
}
function g(j,q){
 let lo=j,hi=j+2*q;
 while(hi-lo>1){let mid=(lo+hi)>>1;if(rad(j,mid)<q)lo=mid;else hi=mid;}
 return hi;
}
const T=new Int32Array(2901);
for(const q of plan){
 let t=16;
 for(let j=0;j<T.length;j++)T[j]=t=Math.max(t,T[j])+g(j,q);
}
if(plan.length!==153||plan.reduce((a,b)=>a+b)!==8191||
    T[2897]!==4690778||T[2898]!==4693825||T[2900]!==4699919)throw Error('replay');
console.log(T[2897],T[2898],T[2900]);
```

## Three independent archive draws

- [Von Staudt–Clausen denominator example](https://github.com/eliottcassidy2000/math/blob/b7c7bb4edd4069d4e4ec1b74951b2d8ebd4de481/07-reflections/bernoulli-hurwitz.md): divisors of the exponent provide a short candidate list before primality is checked; analogously finite S(q) cuts off the candidate quota alphabet before the actual path test. Use the denominator identity here, not the archive's proposed quaternion interpretation.
- [Determinant/permanent tournament transfer](https://github.com/eliottcassidy2000/math/blob/3d12a3a7d9ac62448ce55735f8e81e4de8cde2fb/04-computation/io_transfer_bridge.py): the transfer needs a cut mark (endpoints) to join path fragments. In the quota DP, retaining the first suffix row as a cut mark is exactly what makes the new two-row test evaluable.
- [Dyadic aliquot frontier](https://github.com/eliottcassidy2000/math/blob/132679c7ea8c92d8a5bf679d7affccb8d61ee303/05-knowledge/results/aliquot_dyadic_frontier_20261014e.md): eliminating the unbounded third exponent conditional on two others is not a global exclusion. Likewise this sharper mandatory-path test separates bounded exact optimization from a full infinite arithmetic claim.
