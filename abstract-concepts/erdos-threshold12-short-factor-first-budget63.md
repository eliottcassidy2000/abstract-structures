# Threshold-12 fourth anchor: the first nontrivial odd short-factor budget is 63 in a finite scan

[Hardy's large-height gate](https://github.com/eliottcassidy2000/math/blob/c3868ef174c9453590b4e972edb3411c8fd983a6/research/hardy-erdos935-short-factor-exclusion-bounded-discard-10e272.md) leaves the first workable short-factor discard budget open. Through W≤10^9 the joint odd short-factor gate has minimum **63**, attained by W=8, for either singleton predecessor menu {1} or {5} (retaining no factors is allowed). This is a finite minimum, not a lower bound beyond the search.

The exact {8} anchor means W⁴ with W=u³b⁵, b squarefree. Enumerate these roots directly. For each odd prime-power exponent v in odd(W±1), the minimal discarded exponent is v−e where e is the largest member of {0,12,24,…} ∪ {12+s,24+s,…} at most v, with s=1 or 5. The two odd parts are coprime, so their minimal discard factors multiply. At W=8 they are 7 and 9. For the **whole predecessor** 8⁴−1=4095=3²·5·7·13, all exponents are below 12, so its exact full discard is 4095, not 63. The short-factor test does not check the other neighbor.

```js
const M=1e9,S=new Set(), sf=(x)=>{
 for(let d=2;d*d<=x;d++)if(x%(d*d)===0)return false;
 return true;
};
for(let b=1;b**5<=M;b++)if(sf(b))
 for(let u=1;u**3*b**5<=M;u++) S.add(u**3*b**5);
S.delete(1);
function shortDiscard(n,s){
 while(n%2===0)n/=2;
 let d=1;
 for(let p=3;p*p<=n;p+=2)if(n%p===0){
  let v=0;do{n/=p;v++;}while(n%p===0);
  const tail=v%12;
  d*=p**(v>=12+s&&tail>=s?tail-s:tail);
 }
 return d*n;
}
for(const s of [1,5]){
 let least=Infinity, roots=[];
 for(const w of S){
  const c=shortDiscard(w-1,s)*shortDiscard(w+1,s);
  if(c<least){least=c;roots=[];}
  if(c===least)roots.push(w);
 }
 if(S.size!==1774||least!==63||roots.join()!=="8")throw Error(s);
}
```
