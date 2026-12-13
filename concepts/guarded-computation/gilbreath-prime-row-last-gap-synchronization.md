# Where the last half-gap becomes irrelevant on actual prime prefixes

Apply the [midpoint section test](https://github.com/eliottcassidy2000/abstract-structures/commit/27d3a98b87d0bdda3ec026448929912f47fa764d) to the *actual* prime-gap array. Index half-gaps from the gap 3 to 5 by j=0, and write X(t,i) for iterated absolute differences from that row. On each finite prefix ending at half-gap j, change only that half-gap by +2. On the last diagonal the two sections use the same driver c_t=X(t,j-1-t) for 0≤t<j: that cell's light cone ends at j-1. Their initial midpoint is X(0,j)+1. The first c_t equal to the midpoint is an exact synchronization certificate. It proves the two input prefixes have equal apex (and identical subsequent left-wall history if continued with the same earlier drivers); no modular data can substitute for that integer equality.

**Finite result.** For the first 3,500 true half-gaps, all j≥3 synchronize before or at the apex; the first three do not. The longest observed synchronization time is 52, at j=2808 (prime 25471 starts that gap). More broadly the whole same-parity shelf from the true half-gap through true half-gap plus 4, 8, 16, 32, or 64 has respectively 7, 15, 28, 47, 109 unsynchronized positions in the same bank; the remaining positions synchronize by times at most 56, 64, 83, 115, 190, respectively.

## Replay
```js
const N=3500,p=[], composite=new Uint8Array(50000);
for(let i=2;p.length<N+2;i++) if(!composite[i]){
  p.push(i);
  for(let j=i*i;j<composite.length;j+=i) composite[j]=1;
}
const x=Uint16Array.from({length:N},(_,i)=>(p[i+2]-p[i+1])/2);
const rows=[x];
for(let t=1;t<N;t++) rows.push(Uint16Array.from({length:N-t},
  (_,i)=>Math.abs(rows[t-1][i]-rows[t-1][i+1])));
for(const delta of [2,4,8,16,32,64]){
  let unresolved=[],last=[0,0,0];
  for(let j=0;j<N;j++){
    let a=x[j],b=a+delta,t=0;
    for(;t<j&&a!==b;t++){
      const c=rows[t][j-1-t];
      const lo=c<a?a-c:c>b?c-b:(c-a)%2;
      const hi=Math.max(Math.abs(a-c),Math.abs(b-c));
      a=lo;b=hi;
    }
    if(a!==b)unresolved.push(j);
    else if(t>last[0])last=[t,j,p[j+1]];
  }
  console.log(delta,unresolved.length,last);
}
```

**What a proof would use.** A finite scan is not Gilbreath, and the synchronization property alone does not certify binary apexes: it compares alternate last gaps to the actual one without selecting a known-good reference. But it isolates a possible reduction: find a parity-compatible reference half-gap with a proved binary apex, then show the same-parity shelf connecting that reference to the true gap collapses along the unchanged driver. This requires an arithmetic bound on the true driver or a proof of contact, not just the existence of a small finite-state chart. The absolute-shtuka analogy is restricted to transporting a full integral family and identifying when its sections actually coincide.
