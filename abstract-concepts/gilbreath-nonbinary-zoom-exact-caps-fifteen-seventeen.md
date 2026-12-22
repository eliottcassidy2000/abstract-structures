# Exact raw caps at B=15 and B=17

Extending [Neményi's B=12 literal witness](https://github.com/eliottcassidy2000/math/blob/4b2487aec76fbc9a1e3f4eb035404b0ac80479b7/research/nemenyi-gilbreath-paired-zoom-exact-cap-twelve.md), we obtain **F(15)=27 and F(17)=31** for unrestricted finite integer tapes, not actual prime realization.

The all-length upper bound F(B)≤2B−3 holds at both rungs by the [all-odd two-forbidden carrier](https://github.com/eliottcassidy2000/math/blob/82f48a40054497e476fa85dcb9df0dfaeb754bc7/research/erdos-gilbreath-offline-zoom-two-forbidden-all-odd-moduli.md). For the lower bounds, interleave B before, between and after the displayed middle symbols. The witness lengths are 45 and 87. At the insufficient cap the last symbol cannot produce even one copy; at the upper cap the same witness lifts. The search kept small attainable sets after consecutive two-symbol blocks, but the **certificate below literally enumerates every ordered pair** and has no beam or reflection assumption. No shortest-witness claim.

```js
const data=[
 [15,26,[11,9,8,11,9,12,8,12,8,12,10,5,9,4,8,5,8,5,8,5,5,6]],
 [17,30,[14,13,10,10,11,10,10,10,10,10,10,10,10,13,11,13,10,5,10,5,9,5,10,14,10,5,9,5,15,9,13,9,15,9,13,9,15,5,9,6,5,8,7]]
];
function replay(C,w){
 const H=Array.from({length:C+1},(_,i)=>i), n=C+1;
 let P=H.flatMap(a=>H.map(b=>[a,b])), counts=[];
 for(const q of w){
  const mid=new Set(),next=new Set();
  for(const [a,b] of P)for(const c of H)
    if(Math.abs(Math.abs(a-b)-Math.abs(b-c))===q)mid.add(b*n+c);
  for(const j of mid){const b=Math.floor(j/n),c=j%n;
    for(const d of H)if(Math.abs(Math.abs(b-c)-Math.abs(c-d))===q)next.add(c*n+d);
  }
  counts.push([mid.size,next.size]);P=[...next].map(j=>[Math.floor(j/n),j%n]);
 }
 return counts;
}
for(const [B,C,small] of data){
 const w=[B,...small.flatMap(q=>[q,B])];
 const lo=replay(C,w),hi=replay(C+1,w);
 if(lo.at(-1)[0]!==0||hi.at(-1)[0]===0)throw Error(B);
 console.log(B,w.length,lo.slice(-5),hi.at(-1));
}
```

Related transfer: this arbitrary-length result cannot certify any shape on the prime wall; the previous two-overlap reconstruction proves what a read bank would determine, not that actual primes supply its required data.

Three archive mechanisms: [efficiency as proof](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/efficiency-becomes-proof-kps4.md) suggests compiling the two-symbol transition once but retaining an independent literal verifier; [Mode-A peeling and the bounded core](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/flushing-out-the-lrc-induction-is-the-tournaments-mode-a-peel.md) suggests removing the unnecessary dummy last symbol only after verifying the one-copy boundary; [incoming operations and the cheapest hostile](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/incoming-signals-as-operation-generators-root-20260823.md) suggests changing the grammar from an online adversary to an explicit offline rejection word.
