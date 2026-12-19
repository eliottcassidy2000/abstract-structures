# The cheapest repair buys fourteen cold columns; the longest buys fifteen

Start at the [depth-21 translated first-hit seam](https://github.com/eliottcassidy2000/abstract-structures/blob/2450afef4097498f7f831cbb85dcb5bdc6058b09/abstract-concepts/gilbreath-pinned-noisy-span-sharp-third-report.md). Keep its uniquely minimal guard phase (269567\bmod930930) fixed, and keep both appended sites 126 and 132. The old guard expires at the forced site 134, which completes the residue classes mod 17. Adopt the [one-prime restart rule](https://github.com/eliottcassidy2000/math/blob/5d9be9d7050d951d079f16e488fe6d8dc65e83c3/research/cauchy-gilbreath-expired-wheel-least-single-prime-repairs.md): an added prime (q) must guard 134 but no marked offset. All unguarded even offsets inside the growing span must be marked, until one completes a residue system.

* **Cheapest:** (q=17), phase (13302587\bmod15825810). Adds **14** columns through offset 212, then 216 fails modulo 23.
* **Longest with one new prime:** (q=41), phase (12371657\bmod38168130). Adds the same 14 columns and **one more** at offset 224. It guards 216 because (216=134+2\cdot41); the next forbidden mark is 236 modulo 17.
* **All others:** exactly **14** columns. Among unused primes from 17 through 41, only 17, 29 and 41 can legally guard 134. A prime (q\ge43) cannot remove any subsequent even offset through 216, since its next guarded site is at least (134+2q>216). Smaller admissible 17 and 29 are checked directly. This proves a global one-purchase maximum and uniqueness, not merely a finite scan.

The common 14 offsets are `140,146,152,156,162,174,176,180,182,194,200,204,210,212`. Both newly completed apices (left start, and one-column right translation) are binary throughout. The old first positive hot depth remains 21 because the old rows have not changed. All 15 appended gaps are at most 12. If keeping **at most three gaps above eight in total**, only the first five new columns survive: the prefix has already spent all three, and the next old-wheel unguarded site after 162 is 174. No number of extra primes with the *old phase frozen* can open a new required site at 164, 166, 168 or 170. Adding guards only removes sites. Thus there cannot be a sixth column under that gap-exception budget, even by a different strategy of merely adjoining primes to the original phase; the original phase also forces the sixth marked location, if earlier marks are skipped, to lie no lower than 174.

## Replay

```js
const start=[0,2,6,12,20,26,30,36,42,44,50,56,60,62,72,74,84,86,90,96,104,110,114,116,126,132];
const old=[3,5,7,11,13,31].map(p=>[p,(p-269567%p)%p]);
const prime=p=>p>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,i)=>i+2).every(d=>p%d);
function apex(w){while(w.length>1)w=w.slice(1).map((x,i)=>Math.abs(x-w[i]));return w[0];}
function grow(O,guards) {
 O=O.slice(); const added=[];
 for(let b=O.at(-1)+2;;b+=2) {
  if(guards.some(([p,s])=>b%p===s))continue;
  for(let p=3;p<=O.length+1;p+=2)
   if(prime(p)&&new Set([...O.map(x=>x%p),b%p]).size===p)return {O,added,b,p};
  O.push(b);added.push(b);
  const w=O.slice(1).map((x,i)=>(x-O[i])/2);
  if(apex(w)>1||apex(w.slice(1))>1)throw Error('hot apex');
 }
}
for(const q of [17,29,41])
 console.log(q,grow(start,[...old,[q,134%q]]));
```

As an extended check, repeatedly adjoining the cheapest legal repair gives **132** more cold columns after 132, before the next unpaid failure at 1124. Consecutive purchases (17,23,19,29,41,37,47,61) buy (14,9,31,26,6,4,38,14) columns. The 47 purchase is cheaper than the obstructing prime 61 at offset 770. This iterative run lets the old gap-exception budget go; it is a finite admissible tape, not an actual consecutive-prime realization or a bound at prime 2.
