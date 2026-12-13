# One million initial prime prefixes: last-gap integral synchronization

This extends the [3,500-prefix check](https://github.com/eliottcassidy2000/abstract-structures/commit/5148e037b9c934db9cb60d8bc1f557d7f1b6baf9) and contrasts with [translated prime-block barriers](https://github.com/eliottcassidy2000/math/commit/0a5aa04bc85d3edb5d957d6e9512f635f5b1cd81). Replace the final half-gap of each initial prefix from prime 3 by its parity, separately in each prefix. For the first million half-gaps the entire parity-to-height shelf collapses before or at that prefix's apex. The latest collapse is at tick 140, at zero-based gap 983013 starting at prime 15203977. The last prime used is 15485917. This is a computation about integral sections, not a new record for verifying the base conjecture.

The key change from the earlier replay is a single streaming row of the unchanged triangle. All target diagonals read that common row before it advances; none writes its alternate values into it. Once a shelf collapses the target can be discarded forever. Storing one row and two endpoints per active target replaces the quadratic space of materializing the full triangle. The anchor is enforced exactly: if a still-active target runs out of ticks at its own apex, record failure rather than letting it borrow a later driver from a translated chart.

```js
const N=1000000,L=16000000,p=[],comp=new Uint8Array(L);
for(let n=2;n<L&&p.length<N+2;n++)if(!comp[n]){
  p.push(n); for(let j=n*n;j<L;j+=n)comp[j]=1;
}
if(p.length!==N+2) throw Error("short sieve");
const row=Uint16Array.from({length:N},(_,i)=>(p[i+2]-p[i+1])/2);
const a=Uint16Array.from(row,x=>x%2),b=row.slice(),active=[];
for(let j=0;j<N;j++)if(a[j]!==b[j])active.push(j);
let last=[0], failures=0;
for(let t=0;t<512&&active.length;t++){
  let w=0;
  for(const j of active){
    if(j<=t){failures++;continue;}
    const c=row[j-1-t],lo=c<a[j]?a[j]-c:c>b[j]?c-b[j]:(c-a[j])%2;
    b[j]=Math.max(Math.abs(a[j]-c),Math.abs(b[j]-c)); a[j]=lo;
    if(a[j]!==b[j])active[w++]=j;
    else if(t+1>last[0])last=[t+1,j,p[j+1]];
  }
  active.length=w;
  for(let i=0;i<N-t-1;i++)row[i]=Math.abs(row[i]-row[i+1]);
}
console.log({last,failures,unresolved:active.length,lastPrime:p.at(-1)});
```

**Deterministic certificate worth targeting.** If a driver segment uses only zero and one, its zeros do nothing and its ones apply the same fold. A same-parity shelf with upper height B≤1 is already a singleton. Otherwise exactly B−1 successive ones (ignoring intervening zeros) are sufficient to collapse it, and B−1 is sharp uniformly for shelves having upper height B: use the top adjacent pair [B−2,B]. Thus an anchored binary-driver window with enough ones before its apex gives a proof of a section merge, with no information about the order of its zeros needed. Such a window has not been shown to exist uniformly for the primes. Nor does a single last-gap synchronization by itself justify replacing earlier gaps in the same prefix or prove Gilbreath.


[Exact capped-midpoint rules and unbounded anchored wait](https://github.com/eliottcassidy2000/math/commit/db9559f80627998d27f08c4dc13f561fa4b0321c): a driver bounded by two has a sharp crossing test at cumulative weight B−2. An overshoot merges immediately; landing exactly waits for one further 1. A driver bounded by three has an exact four-state cap, with universal shortest nonzero reset 2,1. The first-merger census finds 104,841 driver values above three, including an actual driver 69. Independently, the consecutive-prime cliffs force arbitrarily long initial stretches without merging even for prefixes anchored at prime 3. This refutes a fixed time bound, not merging before each own apex.
