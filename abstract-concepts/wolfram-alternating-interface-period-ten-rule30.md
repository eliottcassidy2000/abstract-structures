# Moving interfaces: all 256 rules and a nonalternating Rule 30 curtain

**Exact finite-state reduction, infinite-time conclusions for the stated seeds.** Start with the [all-rule decimation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/c8edd5973af5c97d57f51df8b975e64bb9468cac/abstract-concepts/wolfram-256-rule30-gilbreath-decimation-controls.md), the [Rule 30 exact defect front](https://github.com/eliottcassidy2000/math/blob/a6c61ff7f53a972dfd671f71550858bf5edffe12/research/rule30-transparent-staircase-exact-defect-front.md) and the [free-input XOR obstruction](https://github.com/eliottcassidy2000/math/blob/216763611453c0bc427b0689d33fe184b08016dd/research/littlewood-gilbreath-xor-commutation-all-depths.md). This is an orbit-restricted comparison, not a closed XOR quotient on all inputs.

## Two boundary sites, not one

Compare two seeds identical on x<0. One has a 1 at x=0 followed by zeros; the other has the repeating tail 10 from x=0. Ask for equality at all x<t at time t. In moving coordinates k=x−t, update at k uses the old cells k,k+1,k+2 via f. On the first board the pair (e,z) at k=0 and k≥1 updates to (f(e,z,z),f(z,z,z)). On the second, the two alternating phase bits (a,b) update to (f(a,b,a),f(b,a,b)). As long as the two negative rays agree, write (u,v) for their common bits at k=−1,−2. The next values on the first board are f(u,e,z),f(v,u,e); on the second they are f(u,a,b),f(v,u,a). Both must agree. All k≤−3 then agree by locality. Thus only the last two bits of the initial common left half need to be specified. A one-boundary-bit test is false (e.g. rule 5, where k=−2 fails at time 4 despite k=−1 still agreeing then).

Out of all 256 tables, **96** preserve the whole strict negative moving ray with an all-zero left half. **70** do so for every common left half; the remaining **26** depend on the left half. The other 160 have first split at times 2,3,4 in counts **120,31,9**, respectively, for the all-zero left half. Rule 30 passes for a zero left half, Rule 86 does not on this *right*-tail test, although they have the same single-seed center by reflection. Among the eight nonlinear tables factoring through the pair of adjacent XORs (equivalently invariant under simultaneous complement of the three inputs), 66 and 189 pass for all left halves; 24 and 231 pass for the zero left half but not every left half; 36,126,129,219 fail for the zero left half at time 2.

## A nonalternating curtain with the same Rule 30 center forever

Use Rule 30 in the moving frame f(u,a,b)=u XOR (a OR b). With the original zero left half, the baseline e=1,z=0 and u=t mod 2. For *any* replacement right half with leading 1, the strict-ray test reduces exactly to two requirements at every time: (a,b)≠(0,0), and a=1 at even times. The first keeps k=−1 equal; the second keeps k=−2 equal when u=0, while at odd t the common u=1 masks a entirely. The second requirement cannot be dropped.

In particular a primitive period-10 right half (read k=0,1,… from low bits to high) with mask 973, i.e. **1011001111** repeated, passes: its exact ring orbit is
```
973 → 58 → 549 → 446 → 833 → 177 → 973.
```
The two low bits in the six states, as packed numbers, are 1,2,1,2,1,1; the even-time ones are 1. The all-zero left half with this nonalternating right tail therefore has exactly the single-impulse stationary center at every time (for t>0, x=0<t, and at t=0 both start with 1 there). The masked comparison can be pinned to this phase: if *every* spatial phase had a nonzero two-bit read for both t=0 and t=1, no pair 00 could occur initially, and no pair 11 could either, since with no initial 00 each member of 11 flips to 0. So only the alternating tail passes that **phase-uniform nonzero-pair test** (not the even-time leading-bit test in both phases). This is a marked local constraint rather than a blanket cancellation, much like retaining the pinned rows and columns in the [Gilbreath Ferrers comparison model](https://github.com/eliottcassidy2000/math/blob/722856b20cd3b3c1c10c52de1bd6d872f02e3717/research/heraclitus-gilbreath-ferrers-wedge-fiber-spectrum.md).

Searching every periodic right half of supplied period at most 17, the only nonalternating passes have period 10: masks 515,549,757,833,867,973,1021. At every even tested length there is the alternating mask too. The orbit test is exact for each seed searched, but the census is only for those lengths. These curtains neither predict the common center nor answer any of the [three prizes](https://www.rule30prize.org/).

## Replay

```js
function split(r,u,v){
 const f=(a,b,c)=>(r>>(4*a+2*b+c))&1;
 let a=1,b=0,e=1,z=0,t=0;
 const seen=new Set;
 for(;;){
  const s=[a,b,e,z,u,v].join("");
  if(seen.has(s)) return 0;
  seen.add(s);
  let U=f(u,e,z),V=f(v,u,e);
  if(f(u,a,b)!==U || f(v,u,a)!==V) return t+1;
  [a,b,e,z,u,v]=[f(a,b,a),f(b,a,b),f(e,z,z),f(z,z,z),U,V];
  t++;
 }
}
const counts={};
for(let r=0;r<256;r++){
 const hit=split(r,0,0);
 const key=hit || ([split(r,0,1),split(r,1,0),split(r,1,1)].some(Boolean)?"seedOnly":"all");
 counts[key]=(counts[key]??0)+1;
}
if([counts.all,counts.seedOnly,counts[2],counts[3],counts[4]].join()!=="70,26,120,31,9") throw Error("classification");
function curtain(x,p){
 const rot=b=>(b>>>1)|((b&1)<<(p-1));
 const seen=new Set;
 for(let t=0;;t++){
  const k=2*x+(t&1);
  if(seen.has(k))return true;
  if(!(x&(p===1?1:3))||(!(t&1)&&!(x&1)))return false;
  seen.add(k);
  x^=rot(x)|rot(rot(x));
 }
}
const n=[];
for(let p=1;p<=17;p++){
 let count=0;
 for(let x=1;x<(1<<p);x+=2) if(curtain(x,p)) count++;
 n.push(count);
}
if(n.join()!=="0,1,0,1,0,1,0,1,0,8,0,1,0,1,0,1,0") throw Error("curtain census");
```
