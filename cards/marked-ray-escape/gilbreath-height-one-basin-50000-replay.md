# Full height-one basin through 50,000 actual half-gap updates

Independent extension of the [32,000-prefix basin check](https://github.com/eliottcassidy2000/math/blob/dbd974d8603f861be1ceaf1e2356bfc808d6dbe9/research/weil_gilbreath_top_safe_interval_and_last_dominant_driver_20261214.md) and the [exact suffix budget formula](https://github.com/eliottcassidy2000/math/blob/a4908fdaa3a70ea905474865d663562e81a4ce16/research/gilbreath_exact_suffix_budget_full_height_one_basin_20261214.md). Work in half-gap units: the right-edge drivers come from the difference array of half-gaps between odd primes, with the initial gap 1 handled separately. At index n=0 append the half-gap from 3 to 5.

In the first 50,000 actual appends ending at prime **611,969**, every half-driver is at most the sum of those after it plus one, and every new half-gap is at most the sum of all old drivers plus one. Thus each prefix tested admits the full safe interval from zero to that sum plus one. This stronger claim checks *every* trial input in the interval, not just the genuine next prime.

Among n=32,000 through 49,999 the minimum radius was **15,825 half-gap units**, at n=32,031. The greatest used fraction of that interval in the new segment was **50/16,907**, at n=33,606 after prime 396,733. This benchmark supplies no asymptotic lower bound for the suffix budget.

```js
const N=50000, M=620000, sieve=new Uint8Array(M+1), primes=[];
for(let p=2;p<=M && primes.length<=N+1;p++) if(!sieve[p]){
  primes.push(p); for(let j=p*p;j<=M;j+=p)sieve[j]=1;
}
const edge=new Int32Array(N);
let bad=0, maxApex=0, lateMin=Infinity, lateAt=-1, closest=null, ratio=-1;
for(let n=0;n<N;n++){
  const b=(primes[n+2]-primes[n+1])/2;
  let sum=0, deficit=0;
  for(let i=n-1;i>=0;i--){const z=edge[i]; deficit=Math.max(deficit,z-sum); sum+=z;}
  if(deficit>1 || b>sum+1)bad++;
  if(n>=32000 && sum+1<lateMin){lateMin=sum+1;lateAt=n;}
  if(n>=32000 && b/(sum+1)>ratio){ratio=b/(sum+1);closest=[n,primes[n+1],b,sum+1];}
  let x=b;
  for(let i=0;i<n;i++){const y=edge[i];edge[i]=x;x=Math.abs(x-y);}
  edge[n]=x;maxApex=Math.max(maxApex,x);
}
if(bad || maxApex!==1 || primes.at(-1)!==611969 || lateMin!==15825 ||
   lateAt!==32031 || closest.join()!=="33606,396733,50,16907") throw Error("census");
console.log({N,last:primes.at(-1),bad,maxApex,lateMin,lateAt,closest});
```
