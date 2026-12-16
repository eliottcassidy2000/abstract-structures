# A quartet that the shift-30 pair graph cannot see

Use the half-offsets E={0,30,62,99,137,167,215,245,275,305,335,365}. These are the local twelve-endpoint extension of the [certified shift-15 work](https://github.com/eliottcassidy2000/math/blob/6cbe1a8f3e3bbda63a0f49b59f20d01f6c7d86ce/research/gilbreath-shift-fifteen-three-certified-ten-prime-packets.md); see the [exact tail fence](https://github.com/eliottcassidy2000/math/blob/0127d2be5676fbf7e46b5a8294654f8bafe974a5/research/gilbreath-shift-packet-primorial-fence-all-lengths.md). At 13 endpoints shift 30 already fails modulo 7. Do not confuse that obstruction with joint obstructions among optional interior sites at twelve endpoints.

For an odd prime p let H_p be the residue classes absent from E. Write the chosen forbidden class as r=-start/2 modulo p. Conditioning a uniform CRT class on the endpoints not being divisible leaves r uniform on H_p, independently across the wheel primes. A set S of optional sites survives the wheel with exact conditional probability

    product over wheel primes p of (1 - |H_p ∩ (S mod p)|/|H_p|).

This is a CRT density, not a prime-tuple prediction. It gives a named joint score, unlike an unweighted survivor count. The [atlas's one-hole test](https://github.com/eliottcassidy2000/abstract-structures/blob/3bcf36adfe2a600b80714caf3f1f0f2883840c92/abstract-concepts/gilbreath-aligned-crease-skips-survive-partial-prime-wheel.md) is its singleton-veto specialization; a whole transversal of the holes is the higher-order veto.

At p=3 and 7 the unique missing classes 1 and 3 force 157 interior sites composite in union, leaving 197 of the 354 odd interior offsets. At p=5 the two optional buckets contain 42 and 41 of those sites, giving 1,722 forbidden pairs. At p=11 the four remaining bucket sizes are 18,19,19,19, in order for residues 1,4,9,10. There are **85,472** four-site transversals with no forbidden p=5 pair. Every one is a minimal inadmissible set relative to the endpoints: with at most 15 total marks no odd prime above 13 can cover, and p=11 and 13 each need four distinct new residues. Exactly **42** also exhaust p=13, so **85,430** have p=11 as their only local obstruction. The sharp minimum half-span for a p=11-only quartet is **6**, attained by two quartets, e.g. {152,153,155,158}. Every proper subset passes every prime. Pairwise checks therefore miss this quartet completely. None of these checks realizes an eleven- or twelve-prime packet or proves Gilbreath.

Exact replay:
```js
const E=[0,30,62,99,137,167,215,245,275,305,335,365];
const U=Array.from({length:364},(_,i)=>i+1)
  .filter(x=>!E.includes(x)&&x%3!==1&&x%7!==3);
const B=[1,4,9,10].map(r=>U.filter(x=>x%11===r));
let count=0,both=0,best=Infinity,nBest=0;
for(const a of B[0]) for(const b of B[1])
for(const c of B[2]) for(const d of B[3]){
  const v=[a,b,c,d], R=v.map(x=>x%5), Q=v.map(x=>x%13);
  if(R.includes(1)&&R.includes(3)) continue;
  count++;
  if([3,5,9,12].every(r=>Q.includes(r))){both++;continue}
  const span=Math.max(...v)-Math.min(...v);
  if(span<best){best=span;nBest=0}
  if(span===best)nBest++;
}
if([U.length,count,both,best,nBest].join()!=="197,85472,42,6,2") throw Error();
```
