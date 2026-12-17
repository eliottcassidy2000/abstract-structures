# A delayed leading-wall failure after one residue-preserving gap edit

The [prime omission census](https://github.com/eliottcassidy2000/math/blob/652f2863102277ee2542afd37fc52eabed34a6f7/research/gilbreath-leading-wall-one-omission-census-and-two-omission-reset.md) finds no delayed first break after one omission in its tested range. A one-gap additive edit differs: keep 2,3, all primes through 31, and add 12 to every subsequent prime label. The labels retain their mod-4 classes and all gaps except 31→37 are unchanged. The next labels are 49,53,55. Their leading entries are 1,1,3. This is a synthetic increasing tape, not a prime counterexample.

The same reset bookkeeping is revealing. At label 49, all drivers fit the suffix test and the next gap is 4. At 53 the driver 8 has suffix budget 6, despite a full cap of 44. The next gap 2 lies inside that cap and still breaks the wall. The pre-break edge, from newest label toward the leading cell, is (53,4,14,2,10,0,8,2,2,0,0,0,1). So a delayed failure can happen after exactly one arithmetic change, whereas the earlier near-prime omission witness needed two skipped primes. This strengthens a limitation of the cap, not the arithmetic evidence for/against Gilbreath.

Among one-gap increases on the prime prefix through 997 that are positive multiples of four, the smallest increase allowing a delayed first failure is 12; the unique site at that amount is the gap 31→37. The break's underlying prime index is the one labeled 43 before shifting. At +4,+8,+12 there are 2,6,12 first failures respectively, with exactly one delayed first failure. Among strictly positive edited gaps, the decreases −4,−8,−12,−16 leave 91,32,9,2 admissible edit sites and no wall failures within the prefix. These are finite facts only.

~~~js
let P=[];for(let n=2;n<=997;n++)if(P.every(p=>n%p))P.push(n);
let result=[];
for(const T of [4,8,12,-4,-8,-12,-16]){
 let f=[],admissible=0;
 for(let j=2;j+1<P.length;j++){
  if(P[j+1]-P[j]+T<=0)continue;
  admissible++; let edge=[];
  for(let i=0;i<P.length;i++){
   let x=P[i]+(i>j?T:0);
   for(let k=0;k<i;k++){let prev=edge[k];edge[k]=x;x=Math.abs(x-prev);}
   edge[i]=x;
   if(i>j&&x!==1){f.push([P[j],P[j+1],P[i],x,i-j-1]);break;}
  }
 }
 result.push([admissible,f.length,f.filter(v=>v[4]>0)]);
}
if(JSON.stringify(result)!==JSON.stringify([[165,2,[]],[165,6,[]],[165,12,[[31,37,43,3,2]]],[91,0,[]],[32,0,[]],[9,0,[]],[2,0,[]]]))throw Error("census");
~~~

Compare the [previous interior single-gap shock](https://github.com/eliottcassidy2000/abstract-structures/blob/3b8038403abc31b0f8fdb2808aeb7315c347bcdb/concepts/exact-vs-noisy-traces/gilbreath-prime-window-single-gap-shock-threshold.md) and the [append-only tournament cooldown](https://github.com/eliottcassidy2000/translations/blob/3cafeb504956ef4f1de0d4b99319853d0d54e0ff/dirichlet-grh/append-only-single-shock-exact-cooldown.md). Here, unlike the tournament score cooldown, a one-time shock can become visible only after two successful appends. This does not imply primes can supply such a shock.
