# On the odd cap-seven alphabet, four difference steps expose an exact Rule 90 row

Let consecutive primes all exceed 5 and consider a run with full gaps in {2,6,10,14}. Write h_i for the half gaps, and set a_i=(h_i−1)/2 in {0,1,2,3}. For Δa_i=|a_(i+1)−a_i|, **every entry of Δ⁴a is 0 or 1**, wherever the five required gaps exist. The fourth step is sharp even on actual consecutive primes. Thus from step four onwards the *integer* difference rows of the original prime **gap** sequence are exactly four times a binary Pascal/Rule 90 row, not merely congruent to one.

More explicitly, for t≥4 within the run,
```
Δ^t(full gaps)_i = 4 · XOR_{j⊆bits(t)} (a_(i+j) mod 2).
```
The input bit marks half gaps 3 and 7, not raw half-gap parity (all raw bits here are odd). No conjecture about finding long prime runs is needed. This describes the interior of the gap array, not the prime-2 leading wall of Gilbreath.

## The tiny local wheel certificate

A block of half gaps w=(h₀,…,h_t) has cumulative offsets S={0,h₀,h₀+h₁,…}. Since its marked primes all exceed 5, S cannot fill every class modulo 3 or modulo 5: multiplication by two and translation only permute residue classes. These two necessary restrictions suffice. For each depth, the complete list of surviving local stencils whose apex is >1 is:

| Depth in the normalized half-gap row | Surviving hot stencils |
| ---: | --- |
| 0 | 5, 7 |
| 1 | 15, 37, 51, 73 |
| 2 | 337, 733 |
| 3 | 3337, 3373, 3733, 7333 |
| 4 | none |

The depth-four enumeration can also be stated as a two-exception rule: mod 3 alone leaves only 33337 and 73333 hot; mod 5 eliminates both, since their six offsets cover all five residues. This is a certificate on at most 1,024 five-gap stencils, not a scan with a finite height cutoff. After the fourth step differences of binary values are XOR over the integers; parity before that step also commutes with difference, since sign vanishes mod 2. Finally full gaps equal 4a+2, so after any positive depth the full-gap row is four times the normalized row.

The consecutive prime block **6047, 6053, 6067, 6073, 6079, 6089** supplies sharpness. It has half gaps 37335. The normalized row 13112 goes to 2201, then 021, then **21**, then 1. It uses only gaps {6,10,14}, so that subalphabet also needs four steps. Subalphabets lacking 3 or 7 on the half-gap rail already cool after two steps, because the two depth-two exceptions require both. Those secondary statements are uniform upper bounds. For two actual normalized depth-four cells of opposite values, use the neighboring windows 131,137,139,149,151,157 (half gaps 31513, result 0) and 137,139,149,151,157,163 (half gaps 15133, result 1). Raw parity cannot distinguish them.

```js
const A=[1,3,5,7], hot=[], S=[[]];
const diff=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
let row=S;
for(let t=0;t<=4;t++){
 row=row.flatMap(w=>A.map(h=>[...w,h]));
 const hot3=[],hot35=[];
 for(const w of row){
  const off=[0];for(const h of w)off.push(off.at(-1)+h);
  if(new Set(off.map(x=>x%3)).size===3)continue;
  let z=w.map(h=>(h-1)/2);while(z.length>1)z=diff(z);
  if(z[0]<=1)continue;
  hot3.push(w.join(''));
  if(new Set(off.map(x=>x%5)).size<5)hot35.push(w.join(''));
 }
 if(t===4&&hot3.join()!=="33337,73333")throw Error("mod-three exceptions");
 hot.push(hot35);
}
const want=[["5","7"],["15","37","51","73"],["337","733"],["3337","3373","3733","7333"],[]];
if(JSON.stringify(hot)!==JSON.stringify(want))throw Error("local wheel");
const isPrime=n=>n>1&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(d=>n%d);
const p=[6047,6053,6067,6073,6079,6089];
if(!p.every(isPrime)||p.some((v,i)=>i&&Array.from({length:v-p[i-1]-1},(_,j)=>p[i-1]+1+j).some(isPrime)))throw Error("actual window");
```

**Archive bridge.** The [sharp cap-seven admissible wheel](https://github.com/eliottcassidy2000/math/blob/35414d9291b568f4ca8dde12603a9a72eb558a69/research/gauss-gilbreath-full-cap-seven-odd-alphabet-ceiling-68.md) bounds total run length. The [quarter-wall parity ledger](https://github.com/eliottcassidy2000/math/blob/a08e5f8b25f04e4ea15017f3add9a6ce17de425d/research/lagrange-gilbreath-68-gap-quarter-wall-parity-switch-ledger.md) tracks what a binary observer can distinguish over extremal words. The two small wheels here identify precisely where the higher input bit becomes sufficient for the entire integer trajectory. The result does not transfer to the leading wall or to other gap alphabets without another cooling argument.

## Even half gaps, and the limit of the four-step argument

The companion rail with half gaps {2,4,6} (full gaps {4,8,12}) also cools in exactly four steps. Here normalize a=(h−2)/2. The same mod-3 and mod-5 checks give respectively the hot stencils by depth: `6`; `26,62`; `266,662`; `2666,6266,6626,6662`; none. To replay make just the changes A=[2,4,6] and (h−2)/2 in the enumeration above. Actual consecutive primes **358447, 358459, 358471, 358483, 358487, 358499** give half gaps 66626. The normalized rows are 22202 → 0022 → 020 → **22** → 0, so both the hot third row and the cold fourth row are visible in one window. This second rail also has exact integer Rule 90 from depth four on, with the bit selecting half gap 4.

Adding full gap 18 to the odd rail prevents any extension of the same four-step theorem. In addition to [Riemann's different depth-eight witness](https://github.com/eliottcassidy2000/math/blob/ee4146fc2468058ac7944bf73e83177902365d0d/research/riemann-gilbreath-odd-cap-nine-integer-rule90-break.md), consecutive primes **297371, 297377, 297391, 297397, 297403, 297421, 297439, 297457, 297467, 297469** give half gaps 373399951. With a=(h−1)/2 they give `131144420 → 22030022 → 0233020 → 210322 → 11310 → 0221 → 201 → 21 → 1`. The final 2 in the depth-seven row corresponds to 8 on the full-gap scale. This is a lower bound on any possible cooling depth for the enlarged alphabet, not an assertion that depth eight works uniformly there.
