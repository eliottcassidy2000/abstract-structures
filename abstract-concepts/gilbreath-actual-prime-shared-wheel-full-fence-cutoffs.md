# Full compositeness fences for the three-switch prime cube

The [shared phase actual-prime cube](https://github.com/eliottcassidy2000/math/blob/44a61d9e94da597e25228fb4c93b162b650d1157/research/littlewood-gilbreath-actual-prime-three-switch-cube-common-mod2310.md) fixes n=221 mod 2310. Keep exactly the eight designated offsets of mask w in the interval [0,102]. Ask a different question: what is the least prime cutoff for assigning a CRT phase at unused primes so that every *other* offset is composite, while no designated offset is ruled out? Odd offsets are automatic; the fixed wheel handles the rest except the residual holes. The auxiliary phases may vary by mask, and each prime supplies at most one phase per mask.

| Prescribed phase | Residual holes per mask | Sharp prime cutoffs, masks 0 to 7 |
|---|---:|---|
| 179 mod 210 | 17 | 47,43,47,43,47,47,47,47 |
| 221 mod 2310 | 16 | 47,53,47,47,47,53,47,47 |

Thus fixing the extra phase at 11 removes one hole per mask, but raises the *uniform* full-fence cutoff from 47 to 53. The fixed residue is safe for the union of designated sites, and cannot choose one of the other covering residues at 11 for a particular mask. This is stronger than an optional-midpoints-only certificate, for which the cap at phase 221 is 19: every mask uses prime 19 in the optimum, but the backgrounds need larger primes.

For contrast, at the verified phase-221 *actual starts*, the largest least prime factor of an omitted site, over all eight intervals, is **132679** (mask 0, offset 86). Trial division also gives 10267,94559,52121,15199,6421,16267,3637 in mask order after mask 0. Thus a synthetic cap-53 CRT class is not a certificate that the already known actual windows fall in one of those cheap classes.

## Exact replay

At each prime not dividing M, list the masks of all residual holes in each legal residue class. Each such class is disjoint from the desired offsets. A cover assigns at most one such mask to the prime. The recursion branches on an uncovered hole with fewest currently possible guards; a cover must contain one of those guards. Dropping already-covered holes never loses a candidate because using a prime is the only constraint carried forward. The search exhausts failures and returns explicit guards for successes. Residues in the output are offset residues; CRT sets the start to their negatives. Take starts beyond all guarding primes.

```js
function cover(w,M,r,pCap){
const K=[0,30,60,90,102];for(let j=0;j<3;j++)K.push(30*j+12+(w>>j&1)*6);
const ps=[];for(let p=2;p<=pCap;p++)if(ps.every(q=>p%q))ps.push(p);
let H=Array.from({length:52},(_,i)=>2*i).filter(x=>!K.includes(x)&&ps.every(p=>M%p||(r+x)%p));
let rows=[];for(let p of ps)if(M%p){let cand=[];for(let v of new Set(H.map(h=>h%p)))if(!K.some(x=>x%p===v))cand.push([p,v,H.reduce((m,x,i)=>x%p===v?m|(1n<<BigInt(i)):m,0n)]);if(cand.length)rows.push(cand);}
let best=null;const options=H.map((_,i)=>rows.flatMap((row,j)=>row.filter(x=>x[2]&(1n<<BigInt(i))).map(x=>[j,x])));
function rec(todo,used,chosen){
 if(!todo){best=chosen.slice();return true;}
 let A=null;for(let i=0;i<H.length;i++)if(todo&(1n<<BigInt(i))){let a=options[i].filter(([j,x])=>!(used&(1n<<BigInt(j))));if(!a.length)return false;if(!A||a.length<A.length)A=a;}
 for(let [j,x] of A){chosen.push(x.slice(0,2));if(rec(todo&~x[2],used|(1n<<BigInt(j)),chosen))return true;chosen.pop();}
 return false;
}
rec((1n<<BigInt(H.length))-1n,0n,[]);return [H.length,best];
}
for(const [M,r,expected] of [
  [210,179,[47,43,47,43,47,47,47,47]],
  [2310,221,[47,53,47,47,47,53,47,47]]
]){
 for(let w=0;w<8;w++){
  const p=expected[w];
  if(cover(w,M,r,p-1)[1] || !cover(w,M,r,p)[1])throw Error([M,w,p]);
 }
}
```

The [phase-29 actual cube](https://github.com/eliottcassidy2000/abstract-structures/blob/b2912b96d0f13e03ba4ddebdd7aa4e51f255d913/abstract-concepts/gilbreath-actual-prime-three-switch-cube-shared-mod-30.md) fixes a weaker mark. At the intermediate phase 179 mod 210 a direct scan supplied two replacements, mask 1 at 2913585539 and mask 2 at 8205967739, but the corresponding mask 0 was not found in this scan through forty billion; that is not an impossibility claim. The independent mod-2310 construction suffices unconditionally for the stronger two-marginal obstruction, using its own common phase (221 mod 2310 reduces to 11 mod 210, not 179).

Archive lenses:
- [Phase projection in the December manuscript digest](https://github.com/eliottcassidy2000/math/blob/d6c3e077145f8f31cc540d59bd4bda6d1fb54dd1/research/erdos-dec21-paper-digest-triangle-certificates.md): independent local phase menus need a joint compatibility check; here one prime cannot spend two different residues on two separate holes.
- [Petersen two-chart inverse](https://github.com/eliottcassidy2000/math/blob/d6c3e077145f8f31cc540d59bd4bda6d1fb54dd1/research/petersen-six-matching-ten-port-exact-integer-inverse.md): the retained chart changes what is identifiable. Here adding a known phase reduces the uncovered-hole count while removing an entire choice from the feasible cover.
- [Repunit local-zero and sign inventory](https://github.com/eliottcassidy2000/math/blob/d6c3e077145f8f31cc540d59bd4bda6d1fb54dd1/05-knowledge/results/session28_modular_spectral_20261022/session28-recovery/REPUNIT-INVENTORY.md): fixing signed shape alone misses an arithmetic veto; here the needed veto is exact divisibility, not the two-valued gap histogram.

This proves full compositeness coverings for the unkept slots, not simultaneous primality of the chosen slots in the constructed classes or the Gilbreath leading wall.
