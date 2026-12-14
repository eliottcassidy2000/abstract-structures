# One live sign survives full mod-64 matching on actual primes

The [mod-8 collision](https://github.com/eliottcassidy2000/math/blob/c57aafea51543587a7e4f1c54d2c415dbbf52b07/research/gilbreath_actual_prime_matched_two_rails_three_way_20261214.md) and [seven-prime mod-32 collision](https://github.com/eliottcassidy2000/abstract-structures/commit/e6e3628b06cece0c81a71c193e57eb8d74aca979) admit a six-prime refinement. Consecutive prime windows

    21882551, 21882557, 21882593, 21882607, 21882611, 21882613
    53970487, 53970557, 53970593, 53970607, 53970611, 53970613

read the same ordered residues mod 64: 55, 61, 33, 47, 51, 53. In depth zero their half-gaps are 3, 18, 7, 2, 1 and 35, 18, 7, 2, 1. The depth-three cells are 2, 2 and 0, 2; the apices are 0 and 2. Exactly one live mod-four correction bit differs: row 1, offset 0. Here the varied half-gap is at the *left* end, unlike the cited seven-prime mod-32 example. A scan through 100,000,000 considered 351,258 eligible six-prime windows (both depth-three cells in {0,2}) and detected no opposite apices within one mod-128 or finer residue key. That exclusion is finite and only for this shape. The earlier six-prime mod-32 match begins at 715849 and 965801 and also has one live difference.

## Conditional arbitrarily fine collisions, at the same shape

Fix any modulus M≥2 and choose L a positive multiple of 60M. Set U=L/2+1 and take a positive integer A with 2A+U≡0 modulo 15. Consider two prescribed five-half-gap words

    (A, A+U, A, A+U, A+2)
    (A, A+U, A, A+U, A+2U).

They agree on the first four gaps and the terminal discrepancy is L. The first difference rows are (U,U,U,U−2) and (U,U,U,U); after the next round they are (0,0,2) and (0,0,0). Thus at depth three the two rows are (0,2) and (0,0), and the apices differ. Only the terminal comparison at depth one (offset three) differs in the live odd sign marks: there it changes sign and is odd; every later difference is even. If the bases match modulo M, their complete prime-site residue tapes match.

The two six-site tuples admit a **common** base class modulo M avoiding every prime divisor of M. For p≥7 there are at most six distinct offsets modulo p because the final offsets differ by 2L. For p=2 the offsets are all even. For p=3 or 5 the first five offsets alternate between 0 and 2A and the common terminal residue is 2(A+2)≡3U (since L≡0 mod 15); at p=3 it is 0, and at p=5 there are at most three distinct offsets. This also proves ordinary admissibility of each tuple separately for primes not dividing M, using at most six offsets when p≥7.

To turn admissible candidate sites into *consecutive* primes, independently for each shape force every undesired offset between the leftmost and last site to be composite using a fresh auxiliary prime larger than the diameter and coprime to M. These congruences do not obstruct any required offset. CRT gives a base progression preserving the chosen mod-M class. The required affine linear forms on that progression are admissible (test separately primes dividing and not dividing its common step). **Dickson's prime-tuples conjecture** then gives infinitely many realizations of each shape. This arbitrarily fine extension is conditional; only the displayed finite witnesses are unconditional. None is anchored at prime 3.

## Finite replay

Here a mark at child row t, offset j is live for apex depth 4 iff j is a submask of 4−t. It is active for left-minus-right z iff z<0 and z is odd. In the scan, the first opposite hit for each key suffices to certify existence; the recorded match counts are numbers of windows with an earlier opposite hit, not numbers of unordered pairs.

```js
function shortScan(X){
 const b=new Uint8Array((X>>1)+1);for(let p=3;p*p<=X;p+=2)if(!b[p>>1])for(let n=p*p;n<=X;n+=2*p)b[n>>1]=1;
 const hit=[new Map(),new Map(),new Map(),new Map()];let best=hit.map(()=>null), totals=hit.map(()=>0),e=0;
 const p=[];for(let n=3;n<=X;n+=2)if(!b[n>>1]){
  p.push(n);if(p.length<6)continue;
  let a=new Array(5);for(let j=0;j<5;j++)a[j]=(p[j+1]-p[j])/2;
  const signs=[];for(let t=1;t<=4;t++){const u=[];for(let j=0;j<a.length-1;j++){const z=a[j]-a[j+1];u.push(Math.abs(z));if(((4-t)&j)===j&&z<0&&(z&1))signs.push(t*8+j);}a=u;
   if(t===3&&(a[0]>2||a[0]%2||a[1]>2||a[1]%2)){a=[];break;}}
  if(a.length){e++;for(let k=0;k<hit.length;k++){const M=32<<k;let key=0;for(let j=0;j<6;j++)key=key*M+((p[j]>>1)&(M-1));
   let f=hit[k].get(key);if(!f)hit[k].set(key,f=[null,null]);const s=a[0]/2; if(f[1-s]){totals[k]++;const prior=f[1-s],delta=prior.signs.filter(x=>!signs.includes(x)).concat(signs.filter(x=>!prior.signs.includes(x)));if(!best[k]||delta.length<best[k].delta.length)best[k]={mod:2*M,tapes:[prior.p,p.slice()],apex:[2*(1-s),2*s],delta};}f[s]??={p:p.slice(),signs};}}
  p.shift();
 }return {e,best,totals};
}
const found=shortScan(100000000);
if(found.e!==351258 || found.totals.join()!=="2,0,0,0" ||
   JSON.stringify(found.best[0].tapes)!=="[[21882551,21882557,21882593,21882607,21882611,21882613],[53970487,53970557,53970593,53970607,53970611,53970613]]" ||
   found.best[0].delta.join()!=="8") throw Error("collision checksum");
```
