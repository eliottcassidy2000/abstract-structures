# The next distance thresholds of the covariant nine-flag bank

Use the explicit [Paley bank and physical rotation](https://github.com/eliottcassidy2000/math/blob/65581ae10d60b2f1dcb7341e3909fc4cfd20cac5/research/erdos-nine-flag-paley-rotation-forces-nine-checks.md) on 18 legal rows. Keep all ten original coordinates or delete the isolated coordinate. Added Boolean functions must transform by permuting named check addresses; reports fail independently. A fair function has nine ones. Here d is the required **total** Hamming distance, so d=7,9,11 correspond to three, four, five wrong reports.

| d | full, unrestricted | full, all fair | isolated deleted, unrestricted | isolated deleted, all fair |
|---:|---:|---:|---:|---:|
| 7 | 9 | 9 | 9 | 9 |
| 8 | 9 | 9 | 9 | 9 |
| 9 | 9 | 9 | 9 | 10 |
| 10 | 9 | 10 | 10 | 11 |
| 11 | 18 | 18 | 18 | 18 |

In particular the jump to two nine-orbits happens at the fifth wrong report, not the fourth; fairness first costs one extra address for four wrong reports after the isolated puncture.

## Orbit reduction

There are two row orbits of length nine, represented by indices 1 and 2 under multiplication by 5 mod 19. An orbit of nine checks is specified by its two binary seed words of length nine. Evaluate at any translated row by rotating the corresponding word. Fairness of the whole orbit is equivalent to the two seed weights adding to nine. The pair distance checks reduce to four relative shifts within each row orbit and nine shifts across the two orbits.

With fewer than nine new addresses the cube of the rotation acts trivially on the entire bank, so an original distance-four pair separated by that cube remains at distance four. For one full nine-orbit, the exact attainable distance is:
* full: 10 unrestricted, 9 fair;
* punctured: 9 unrestricted, 8 fair.

An extra fixed-address check has no effect on within-row-orbit distances; the best choice distinguishes the two row orbits and is fair. There are no address orbits of size two. Thus for widths 10 and 11 beyond a mandatory nine-orbit, adding one or two such shore checks is optimal. The sixteen-bit certificate is not needed: the replay simply enumerates the 512² seed-word pairs and tests 17 row-pair types. For the unrestricted punctured d=10 upper bound use seed masks (53,27) and the shore check.

At d=11, take the original distance-four pair separated by the cube of rotation. A nine-orbit adds at most six: the shift by three splits its coordinates into three cycles of length three, and each contributes at most two disagreements. Shorter orbits add none. Thus at least two nine-orbits are needed. One fair orbit with punctured distance eight (seed masks 5,127) and one fair orbit rereading the nine cycling coordinates give punctured distance at least eleven; they also work with the isolated coordinate retained.

## Archive connections

- [March connected 6-uniform count](https://github.com/eliottcassidy2000/math/blob/9df5801f0611ec34405a84f5c90a7820ffff63c2/04-computation/b_connected_6uniform.txt): connected components and total cardinality are separate statistics; here use the actual orbit lengths, not the number of addresses alone.
- [August nonsofic citation audit](https://github.com/eliottcassidy2000/math/blob/7cc417d8d49881f0c184b24daf964858b5bbb206/07-reflections/nonsofic-brief-is-not-the-cited-paper-klein-S428.md): a result for a restricted action need not carry to the whole action. Here the order-three subgroup certifies failure only for short check orbits, not for the first full orbit.
- [November Zeckendorf physical selectors](https://github.com/eliottcassidy2000/math/blob/bcc0e9020866843be0e6c7774ffdf07888aa45e1/05-knowledge/results/session313_zeckendorf_target_selection_20261113/README.md): a numeric label must be implemented by an actual named register. Here two seed words implement a whole physical rotation orbit.

## Replay (JavaScript)
```js
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const qr=new Set(Array.from({length:18},(_,i)=>(i+1)**2%19));
const C=Array.from({length:19},(_,i)=>i).filter(i=>!qr.has(i));
function row(r){return C.reduce((x,c,j)=>x|(+qr.has((19+c-r)%19)<<j),0)}
const rows=[1,2].map(r=>Array.from({length:9},(_,i)=>{let x=row(r);r=r*5%19;return x;}));
const tests=rows.flatMap((E,a)=>rows.flatMap((F,b)=>b<a?[]:Array.from({length:b==a?4:9},(_,i)=>[a,b,i+(b===a?1:0)])));
function dist(S,l,a,b,t){let x=S[b],z=t%l;return pc(S[a]^(x>>z|((x&((1<<z)-1))<<(l-z))))}
function floors(mask){return tests.map(([a,b,t])=>pc((rows[a][0]^rows[b][t])&mask))}
function bank(S,l){return tests.map(([a,b,t])=>dist(S,l,a,b,t))}
function best(mask,fair,shore){
 const F=floors(mask);let ans=-1;
 for(let u=0;u<512;u++)for(let v=0;v<512;v++){
  if(fair&&pc(u)+pc(v)!==9)continue;
  let low=100;
  for(let i=0;i<tests.length&&low>=ans;i++){
   const [a,b,t]=tests[i];
   low=Math.min(low,F[i]+dist([u,v],9,a,b,t)+(a!==b?shore:0));
  }
  ans=Math.max(ans,low);
 }
 return ans;
}
for(const [mask,want] of [[1023,[10,9,10,10]],[1022,[9,8,9,10]]]){
 const got=[best(mask,false,0),best(mask,true,0),best(mask,true,1),best(mask,true,2)];
 if(String(got)!==String(want))throw Error([mask,got]);
}
const P=bank([5,127],9), F=floors(1022);
if(pc(5)+pc(127)!==9 || F.some((x,i)=>x+P[i]+x<11))throw Error('two nine-orbit bank');
```
