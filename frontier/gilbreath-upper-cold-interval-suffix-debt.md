# Exact upper cold interval from the right-diagonal suffix debt

Extends the [endpoint parity transfer](https://github.com/eliottcassidy2000/abstract-structures/blob/146dfca9a9025e0d47884b6815323e0b01bc1a06/frontier/gilbreath-exact-parity-interval-endpoint-repair.md). On a single variable endpoint, there is an exact inverse index, analogous to the [named rank/unrank distinction](https://github.com/eliottcassidy2000/math/commit/4a5252465bfcd44902ce47a90cb441a0295b002b) in the all-odd carry sector. The companion [correlated-span method](https://github.com/eliottcassidy2000/math/commit/6b8bb2cf9b019babc2e8b6b4f8ba6c6bd5b31c47) instead preserves uncertainty across many input coordinates.

Fix the old right diagonal c_0,...,c_(m−1), in base-to-apex order, with c_i≥0 integers. For a new endpoint x≥0 apply x←|x−c_i| in that order. Put S=Σ c_i. Fix input parity p and let q∈{0,1} be (p+S) mod 2, its output parity. Call an x cold when its final value is ≤1. The largest cold x is S+q: forward subtraction all the way gives q, and all larger x give x−S>1.

**Exact result.** Let d_i=c_i−Σ_(j>i)c_j. If every d_i≤q+1, the *entire* cold set in parity p is [p,S+q]_2. Otherwise take the largest i with d_i>q+1. The rightmost cold component is exactly [S−q−2Σ_(j>i)c_j, S+q]_2, and there is at least one missing parity point below it (unless the domain is separately clipped above that point). This identifies the component, not every lower component.

Proof: invert the folds in reverse order from the target {q}. The uppermost component of a set in a parity lane, [l,u]_2, always contributes [c+l,c+u]_2 on the upper branch. Reflection contributes below c. The branches meet or are adjacent in their lane precisely when l is the least nonnegative value of its lane (l=0 or 1), or there is no reflected branch because c is below that least value. In the former case the new lower endpoint is max(p_new,c−u), with p_new=(c+l) mod 2. Other components cannot reach the upper component: above c the map is translation, and reflected pieces are all below c. If the lower endpoint is not minimal, the upper component simply translates, and its lower endpoint never becomes minimal at later reverse steps. Before the first failure we have u=q+Σ_(j>i)c_j; minimally starting again is equivalent to d_i≤q+p_new, where p_new=(q+d_i) mod2. Since d_i is integral, this is exactly d_i≤q+1. At the first failure the lower endpoint is c_i−u; all remaining earlier c_j then add to this value. This yields the formula. If the failure does occur, lower endpoint is greater than its parity minimum and its immediate previous parity point is missing by maximality.

For a specified anchor (not necessarily in the rightmost component), an equally simple inverse index finds its entire cold component: record its forward orbit once and lift the one containing component at each reverse step, using the branch containing the anchor. If the branches touch, take their union, clipped to nonnegative values. This is linear in the retained diagonal length and needs no binary search.

## What would suffice for Gilbreath

On the half-gap tape starting (5−3)/2, if D=max d_i≤1, the new endpoint can be *any* nonnegative integer x≤S+1 and the next half-gap apex is ≤1. Indeed the only value above S in that range is S+1, with q=1. Thus two inequalities on genuine consecutive-prime data suffice: right-diagonal debt ≤1 and next half-gap ≤S+1. Neither follows here. On the first 3,000 genuine appends the nonempty diagonals all had D=1, and each actual next gap is inside its parity's entire cold interval. This explains why the earlier local ±2 check worked so often: the allowed interval is usually far larger. The stronger inequality is not an immediate induction from successful apexes: the synthetic tape (1,2,3) has successive prefix apexes 1,1,0, but its right diagonal (3,1,0) has debt 2. Appending half-gap 1 to this tape then gives apex 2.

The replay checks 4096 anchored components against brute force and the exact uppermost formula on all 3000 genuine prefixes:
```js
function component(C, x, T=1){
 let Y=[x];for(const c of C)Y.push(Math.abs(Y.at(-1)-c));
 let l=Y.at(-1)%2,u=T-((T-l)%2+2)%2;if(Y.at(-1)>u)return null;
 for(let j=C.length-1;j>=0;j--){
  const c=C[j],p=Y[j]%2;
  if(l<=1){l=Math.max(p,c-u);u=c+u;}
  else if(Y[j]>c){l=c+l;u=c+u;}
  else {const nc=Math.max(p,c-u);u=c-l;l=nc;}
 }
 return [l,u];
}
let state=1801; const rng=m=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return (state>>>13)%m;};
for(let q=0;q<4096;q++){
 let C=Array.from({length:rng(10)},()=>rng(12)),x=rng(31),T=rng(9),p=x%2;
 const pred=t=>C.reduce((t,c)=>Math.abs(t-c),t)<=T;
 let l=x,u=x;while(l-2>=p&&pred(l-2))l-=2;while(pred(u+2))u+=2;
 const r=component(C,x,T);if(JSON.stringify(r)!==JSON.stringify(pred(x)?[l,u]:null))throw Error(JSON.stringify([C,x,T,r,l,u]));
}
let N=3000, primes=[];for(let x=2;primes.length<N+2;x++)if(primes.every(p=>p*p>x||x%p))primes.push(x);
let old=[], pass=0,full=0, by={}, witness=[], sample=[];
for(let k=0;k<N;k++){
 let g=(primes[k+2]-primes[k+1])/2,S=old.reduce((a,b)=>a+b,0),q=(g+S)%2;
 let acc=0,fail=null,D=-Infinity;
 for(let j=old.length-1;j>=0;j--){
   const d=old[j]-acc;D=Math.max(D,d);
   if(d>q+1&&fail===null)fail=[k-j,old[j],acc];
   acc+=old[j];
 }
 const p=g%2,low=fail===null?p:S+q-2*(q+fail[2]);
 const span=component(old,S+q);
 if(span[0]!==low||span[1]!==S+q)throw Error(JSON.stringify([k,span,low,S+q]));
 if(fail===null)full++;
 if(g>=low&&g<=S+q)pass++;
 if(k>10&&fail!==null&&witness.length<8)witness.push([k+1,primes[k+2],g,D,q,low,S+q,fail]);
 by[D]=(by[D]??0)+1;
 let next=[g];for(let c of old)next.push(Math.abs(next.at(-1)-c));old=next;
}
console.log({pass,full,by,witness});
```

## Archive links

- [October Collatz inverse source floor](https://github.com/eliottcassidy2000/math/blob/918482bac8f6ecf2344667d5b52b72e0c33c3833/05-knowledge/results/collatz_source_refinement_floor_20261005.md): one named inverse branch has a floor that survives refinements, not a global orbit guarantee. Here the chosen branch holds a full parity interval until the precise debt failure.
- [November canonical two-end terrace decoder](https://github.com/eliottcassidy2000/math/blob/6aba8bb73e395e813a7ce038cfd04043c24d7d72/05-knowledge/results/chanpak_frame_decoder_pressure_20261114/decoder.py): an integer-square test decodes named ends, rather than summing over all internal realizations. Here the order statistic is the first reverse failure, not the total debt alone.
- [July dense-order shuffle closure](https://github.com/eliottcassidy2000/math/blob/ef663d49466200474f568e3d03922a3f53fae524/07-reflections/dlo-shuffle-closure-cofinality-obstruction-klein-S428.md): reversing blocks can change how their ends join, despite unchanged internal pieces. The fold has an exact analogue at its center: reflected intervals merge if there is no skipped parity point and split otherwise.
