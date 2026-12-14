# Nested quotient cuts improve the high-error lower bound to slope 15/4

Retain the original ten large-prime Fermat slots plus 133547 and 135026, and demand recovery of the whole quotient (or full phase) from s wrong replies. The [triangle result](https://github.com/eliottcassidy2000/math/blob/e83cf6ae110b1c88bc7d859f6dc14e7fdf85a30e/research/fermat_phase_retained_xor_triangle_exact_six_20261214.md) gives a lower bound of 3s new slots. The [five-phase application](https://github.com/eliottcassidy2000/abstract-structures/blob/a15250a7d7697e1bc4620da86c47dfd4cc6f57a8/abstract-concepts/fermat-phase-quotient/five-phase-cut-high-error-lower-bound.md) improves that slope. The following single **nested** list supplies a larger staircase of certificates, without requiring any of these subsets to be optimal.

Ordered list of phase labels:
```
14,19,21,27,30,49,59,54,44,4,42,3,9,33,36,61
```
Their quotients are all distinct. Starting at prefix size k=7, the total initial distances on its internal pairs are
```
k :  7   8   9  10  11  12  13  14  15  16
D : 72 101 138 181 230 289 356 428 504 593
```
For each row, one more binary column pays at most floor(k²/4) by the cut-size bound; the final total must be at least binom(k,2)(2s+1). Take the largest of the resulting ceiling lower bounds and the triangle and five-phase bounds. This gives, for example:

- s=9: at least **28** additional slots (triangle alone: 27).
- s=12: at least **39** (triangle alone: 36).
- s=20: at least **68** (triangle alone: 60).
- s=100: at least **368** (triangle alone: 300).

In particular the 15-label row gives
```
m ≥ ceil((210s−399)/56) = ceil(15s/4−399/56).
```
The 16-label row has the same asymptotic slope, but a worse intercept. The retained marking therefore affects which nearly full prefix to read at finite budget. Under unique fixed-length binary decoding among sixteen classes, no uniform improvement to the coefficient 15/4 is possible for entirely *arbitrary* added binary queries: use every balanced cut on the sixteen quotient labels equally often and answer constant on each phase block. Each pair of labels is cut on exactly 8/15 of those columns, so taking a suitable number of whole blocks gives correction with (15/4)s+O(1) additions. This is an asymptotic benchmark in the arbitrary-query relaxation, not an assertion about attaining it with the distinct physical slots. It refers to the quotient; full-phase recovery must in addition separate phases inside each quotient.

## Replay

```js

function sqpow(a,n,p){let z=1%p;for(;n;n=Math.floor(n/2),a=a*a%p)if(n%2)z=z*a%p;return z;}
function board(p,o,n){
 const a=sqpow(2,sqpow(2,n-1,o),p),C=sqpow(2,2*n+3,p);
 return [a,C];
}
function bits(p,o,n,S){
 const [a,C]=board(p,o,n),F=(a*a+1)%p,r=new Uint32Array(Math.ceil(p/32));
 for(let k=0,x=(a+1)%p;k<p;k++,x=(x+C)%p)if(S[(x*x%p-F+p)%p])r[k>>5]|=1<<(k%32);
 return r;
}
function pop(x){x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24;}


const A=[513,724,2491,2255,1921,736,1336,1242,2493,79,911,453,1906,1517,31,2131,1623,2312,2096,2513,961],B=[230600,211838,113579,173483,50230,213198,267043,42555,155399,94949];

function words(p,o,L,Q){
 const sq=new Uint8Array(p);for(let i=0;i<p;i++)sq[i*i%p]=1;
 return Array.from({length:L},(_,i)=>{const[a,C]=board(p,o,i+8),F=(a*a+1)%p;return Q.reduce((z,k,j)=>{const x=(a+1+C*k)%p;return z|(sq[(x*x%p-F+p)%p]<<j);},0);});
}
const w1=words(2521,1260,1260,A),w2=words(274177,128,64,B),W=[];
for(let i=0;i<w1.length;i++)for(let j=i%4;j<w2.length;j+=4)W.push(w1[i]|w2[j]<<A.length);
if(W.length!==20160||new Set(W).size!==W.length)throw Error("CRT");



const L=[14,19,21,27,30,49,59,54,44,4,42,3,9,33,36,61];
const V=words(274177,128,64,[133547,135026]);
const d=(i,j)=>pop(w2[i]^w2[j])+pop(V[i]^V[j]);
function total(A){let sum=0;for(let j=0;j<A.length;j++)for(let i=0;i<j;i++)sum+=d(A[i],A[j]);return sum;}
const totals=Array.from({length:10},(_,j)=>total(L.slice(0,j+7)));
if(new Set(L.map(i=>i>>2)).size!==16||totals.join()!=="72,101,138,181,230,289,356,428,504,593")
 throw Error("nested cut certificate");

```

## Actual distinct physical columns

[The physical-slot bound and exact endpoint](https://github.com/eliottcassidy2000/math/blob/a20788c67636f3376146c93d75baaf48b67005c5/research/fermat_phase_physical_cut_cap_and_maximal_error_packing_20261214.md) subtract within-block cuts from the ordinary cut capacity. No raw slot reaches more than 994 cross-quotient separations, giving leading coefficient 1920/497 before using the histogram. The full possible error budget is 68,360. At that radius, the lag-14 pairs turn omissions into disjoint-mask packing, permitting exactly three omissions from the full physical bank.

**Distinct physical slots.** [Weight each physical phase lag before counting the cuts](https://github.com/eliottcassidy2000/math/blob/ebf7dbdaa27a1f9e940650e2960170814560c986/research/fermat_phase_weighted_physical_gap_cut_lower_bounds_20261214.md). An arbitrary balanced quotient question need not be realizable at either prime. The 32-lag census gives a slope 400/103 even allowing both banks, and exact top-score sums certify 1,936 additions at 500 wrong replies from the large bank alone, or 1,930 from both. This complements the earlier low-error witnesses; it is a finite certificate, not a claim that repeating or adding arbitrary columns realizes those costs.

**Another endpoint of the mixed omission staircase.** [Rung 25 closes at 401 omissions](https://github.com/eliottcassidy2000/math/blob/a1388809b3134e1ccb314ed1cce314af5e70c444/research/fermat_mixed_staircase_rung25_exact_401_omissions_20261214.md) with all small-prime slots kept and all twelve marked large slots retained. Fifty size-eight packets selected independently beat the shape of six whole orbits plus a single complementary packet pair. The explicit bank is distinct from [Hadamard's independent solution](https://github.com/eliottcassidy2000/math/commit/f10e1285e473577b32973ae75d070fbc43715c90) even after global rotations and reflections (their lag-4 maximum loads differ). The first break of the saturation formula is rung 26.

## Orbit packing beyond the first endpoint

[Local capacity proofs](https://github.com/eliottcassidy2000/math/blob/ef2bc8065e6d35c17a33d782ce096531c4a86553/research/fermat_local_omission_asymmetry_and_full_orbit_endpoints_20261214.md) give exact nonzero omissions 64,128,192,256 at capacities 18,36,56,76. In the unresolved capacity-three case any ten-pack must break all nontrivial dihedral symmetries and contain a cut heavier than 18. These are separate from the [mixed-prime proof](https://github.com/eliottcassidy2000/math/blob/2a11ae0053cb361007f677f05c8500bd763f0190/research/fermat_phase_mixed_rung25_exact_packets_20261214.md), which closes rung 25 at 401 omissions and lifts rung 26 to 410 against an upper bound of 416.
