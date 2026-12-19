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

## Two added primes: buying early saves modulus, not columns

With the same old phase kept fixed, the exact optimum with **two new primes is 23 cold columns**, whether the second purchase can be proactive or must wait for the next failure. Reaching this optimum costs less proactively:

| Rule | New guard prime : blocked offset | Final marked offset | Next failure | Full even modulus |
|---|---|---:|---|---:|
| proactive | 17 : 134 and 19 : 146 | 282 | 284 modulo 23 | 300,690,390 |
| wait for failure | 17 : 134 and 23 : 216 | 272 | 282 modulo 19 | 363,993,630 |

The proactive repair deliberately marks **less** near the start (it skips 146 while 146 is still admissible). That changes which residue system closes later. The two drawings have the same number of cold columns but different span and different modulus. Without allowing ordinary gap 16, both optimizations stop at **15** cold columns; in particular a second guard does not buy a sixteenth column under cap 14.

### Exhaustive proof for arbitrarily large added primes

Use a finite horizon (H=300), and check that every enumerated branch fails strictly before it. One added guard must target 134; otherwise the forced mark 134 is already inadmissible. With that first prime fixed, the next added prime, if it improves anything, must first change either one of the first-only forced marks or its first failing mark. An earlier omission already covered by the first wheel has no effect unless the new guard also hits one of these sites, in which case enumerate it using that site's residue. In the wait-only model, only target the first failing mark and require all prior marks to remain allowed.

An odd prime (q>(H-b)/2) targeting even offset (b) cannot hit a later even offset through (H). If it also hits earlier sites, choose the earliest *affected* site (b') on the first-only continuation instead. At (b') either the prime is within the explicit range or only the one hit is relevant. Earlier forbidden hits of the original prefix disqualify a guard; the large representatives can never hit the original prefix as well. Hence two distinct primes above (H) provide all otherwise unattained singleton masks. They also provide the cheapest possible singleton choices *within the representatives*; the displayed winners use smaller primes than either representative, so replacing a large prime cannot beat those winning product bounds.

The replay below finds 972 representative proactive branches and 46 wait-only branches, all failing by offset 284. Both maximizing branches have no hot apex. To price cap 14, cap the cold-prefix counter at the first accepted step larger than 14.

```js
const H=300, size=A=>A.length;
const P=[];for(let p=3;p<=H+11;p+=2)if(!P.some(q=>q*q<=p&&p%q===0))P.push(p);
const A=[0,2,6,12,20,26,30,36,42,44,50,56,60,62,72,74,84,86,90,96,104,110,114,116,126,132], orig=[3,5,7,11,13,31].map(p=>[p,(p-269567%p)%p]);
const first=A.at(-1)+2;
function scan(a,G){a=a.slice();let cold=0,live=true;
for(let x=a.at(-1)+2;x<=H;x+=2){
 if(G.some(([p,r])=>x%p===r))continue;
 let e=P.find(p=>p<=a.length+1&&new Set([...a.map(z=>z%p),x%p]).size===p);if(e)return {a,x,e,cold};
 a.push(x);
 let w=a.slice(1).map((v,i)=>(v-a[i])/2);
 while(w.length>2)w=w.slice(1).map((v,i)=>Math.abs(v-w[i]));
 if(w[1]>1||Math.abs(w[0]-w[1])>1)live=false;if(live)cold++;
}
return {a,x:0,e:0,cold}
}
const ok=(A,G,p,b)=>!G.some(([q])=>q===p)&&A.every(y=>(b-y)%p);
const opt1=P.filter(p=>p<=(H-first)/2||p===307).filter(p=>ok(A,orig,p,first));
const candidates=[];
for(const p1 of opt1){
 const g=[...orig,[p1,first%p1]],r=scan(A,g);
 const S=r.a.slice(A.length).concat(r.x);if(!r.x)throw Error("long first");
 for(const b of S)for(const p2 of P.filter(p=>p<=(H-b)/2||p===311))if(ok(b===r.x?r.a:A,g,p2,b)){
  const f=scan(A,[...g,[p2,b%p2]]);
  if(!f.x)throw Error("long second");
  const row=[p1,p2,b,f.a.length-A.length,f.a.at(-1),f.x,f.e,f.cold,b===r.x];
  candidates.push(row);
 }
}
for(const serial of [false,true]){
 const c=candidates.filter(x=>!serial||x[8]);
 c.sort((a,b)=>b[7]-a[7]||a[0]*a[1]-b[0]*b[1]);
 console.log(serial,c.length,c[0]);
}
```
