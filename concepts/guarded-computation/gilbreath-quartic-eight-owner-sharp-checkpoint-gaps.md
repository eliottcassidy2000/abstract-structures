# The quartic eight-owner switch: sharp checkpoint run lengths

The [joint switch theorem](https://github.com/eliottcassidy2000/math/blob/deb4b6d11e381fd53c96c1d680450f42717969fa/research/gilbreath-quartic-eight-core-four-conflict-alias-switch.md) gives 81 maximal universally stopped palettes on f(j)=j^4+3j and the wheel 3,5,7,11,13. It does not measure how long one has to wait. The [eight-intercept certificate](https://github.com/eliottcassidy2000/math/blob/86a2304ce85261fb83d4eaefa179ea7ddacd3d8e/research/gilbreath-quartic-alias-conflicts-eight-intercept-certificate.md) tests legality, not that waiting time.

For each maximal setting let G be the least integer such that every window of G consecutive indices, for every integer intercept, contains a simultaneous obstruction to **all** offsets. Its exact distribution:
```
G              1155   7007   10010  12012  15015
maximal settings  1      2       6     18     54
```
The longest possible wheel-evading window is G−1. Thus a run of prime checkpoints all >13 has length at most G−1 even with arbitrary offset choices, on precisely this polynomial-and-palette model. A sharp wheel witness is not a prime realization. For windows required to contain two obstruction positions (e.g. accommodating one exceptional checkpoint), the corresponding counts at lengths 2310,10010,15015,30030 are 1,2,24,54.

The all-aliased core with no extra request has gap 1155. The smallest gap with one new offset is 7007, attained by +62 or −28. For the singleton request +66 at intercept 58, exactly one obstruction occurs in the whole period, at j=14592 mod 15015; the full period is necessary. By the same census, every legal maximal setting with four new offsets needs the full period.

## Exact computation and the lost mark

Run through shifts s modulo M=15015 that cover the eight originals. An unaliased owner just needs an ordinary wheel hit. Every aliased owner needs a hit in the base bank {3,5,7,11}, since two distinct mod-13 digits cannot both be killed at 13. Conversely any base hit kills all its aliases, independently of which nonzero mod-13 difference was chosen. Each extra offset needs an ordinary wheel hit. This fixes the list L_E of good s for each maximal request mask E: every owner not in E is aliased.

Now retain the full inverse image of each s−b under f modulo M, and take the union over L_E. Measure the cyclic distance to the next hit and the second next hit, including the wraparound. The largest distances over all intercepts are exactly the uniform window lengths. For example the integers after one hit through just before the next are a sharp first-window counterexample of length G−1. Reducing b modulo 2145 suffices for *existence* because f is a permutation mod 7. It does not preserve the chronological order of hits; for the gap test we retain b mod 15015.

```js
const D=[0,2,6,8,30,32,36,38],N=[60,62,66,68,-30,-28,-24,-22];
const P=[3,5,7,11,13],M=15015, R=Array.from({length:M},()=>[]);
for(let j=0;j<M;j++)R[((j*j%M)**2+3*j)%M].push(j);
const covers=(s,d,P)=>P.some(p=>(s+d)%p===0);
const S=Array.from({length:M},(_,s)=>s).filter(s=>D.every(d=>covers(s,d,P)));
const H1={},H2={},out={};
for(let e=0;e<256;e++)if(!((e&15)&(e>>4))){
 const L=S.filter(s=>D.every((d,i)=>(e>>i&1)?covers(s,N[i],P):covers(s,d,P.slice(0,4))));
 let G=0,G2=0,min=Infinity,max=0;
 for(let b=0;b<M;b++){
  const J=[];
  for(const s of L)for(const j of R[(s-b+M)%M])J.push(j);
  J.sort((a,b)=>a-b); const n=J.length; if(!n)throw Error([e,b]);
  min=Math.min(min,n);max=Math.max(max,n);
  if(e===4&&b===58&&J.join()!=="14592")throw Error("one-hit witness");
  for(let i=0;i<n;i++){
   const d=k=>J[(i+k)%n]+M*Math.floor((i+k)/n)-J[i];
   G=Math.max(G,d(1));G2=Math.max(G2,d(2));
  }
 }
 H1[G]=(H1[G]??0)+1; H2[G2]=(H2[G2]??0)+1; out[e]=[G,G2,min,max];
}
console.log(H1,H2,out[0],out[2],out[32]);
```

## Connections from the archive

- [Fixed residue banks miss LRC rows](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2161-fixed-modulus-banks-miss-primitive-defect-seven-lrc-rows.md): residue witnesses alone can miss a real phase. Here no new modulus is needed for the named model, but forgetting the mod-7 ordering still loses the exact window length.
- [Fixed-residue hypercube detector](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_shtuka_hypercube_optimal_fixed_detector_20261210.md): named intersected constraints outperform a scalar count. Distinct quartic request masks with one request have gap 7007, 10010, 12012, or 15015, despite identical request cardinality.
- [Alternating binomial ladder](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/amm12592_alternating_ladder_construction.py) uses ordered finite differences, not anonymous atom counts. Its analogue here is to record the next and second-next hit separately. Having a guaranteed hit somewhere gives no one-outlier guarantee at the same length.
