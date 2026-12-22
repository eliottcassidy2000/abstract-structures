# Eight actual prime-gap masks in a common phase modulo 30

The [actual-prime three-switch cube](https://github.com/eliottcassidy2000/math/blob/2bd7c7f8d343a2f1d6addd5a1e388104e60bc966/research/cauchy-gilbreath-actual-prime-three-pair-marginal-bank.md) can now be realized with **every start congruent to 29 modulo 30**. Masks 0, 2 and 5 have been replaced so that the external phase is also fixed.

| switch word (decimal mask) | first prime | apex |
|--:|--:|--:|
|0|8663106269|0|
|1|151160879|6|
|2|2953555079|6|
|3|62306969|0|
|4|796953329|6|
|5|3948305729|0|
|6|447040409|0|
|7|1377921899|6|

For each mask w, the gap sequence has three ordered pairs, one of (12,18) or (18,12) according to each bit of w, and the final gap is 12. The even and odd mask-parity banks agree on every distribution of two named individual gaps, even if the start phase is reported alongside each pair. Each pair of gap locations sees at most two switch bits; fixing at most two bits leaves equally many completions of either parity. Since the first difference row takes values 0 and 6, the apex equals 6 times the XOR of the input labels at the odd coefficients in Pascal row 6, namely positions 0,2,4,6. Thus all apexes in one bank are 0 and all in the other are 6. These are actual bulk consecutive-prime windows, not a failure of the prime-2 conjecture.

## Trial-division certificate

The replay checks every integer in each 102-wide interval, not just designated primes.
```js
const starts=[8663106269,151160879,2953555079,62306969,796953329,3948305729,447040409,1377921899];
function prime(n){
  if(n%2===0)return n===2;
  for(let p=3;p*p<=n;p+=2)if(n%p===0)return false;
  return n>1;
}
starts.forEach((n,w)=>{
  if(n%30!==29)throw Error("phase");
  const got=Array.from({length:103},(_,i)=>i).filter(i=>prime(n+i));
  const want=[0];
  for(let j=0;j<3;j++)want.push(30*j+(w>>j&1?18:12),30*(j+1));
  want.push(102);
  if(got.join()!==want.join())throw Error([w,got,want]);
});
```

## Which finer common residues are viable?

Write V for the union of all eleven possible kept sites. For starts beyond the primes dividing a fixed modulus M, a common phase r is necessary only if `gcd(r+v,M)=1` for all v in V. At 7 and 11 this forces phases 4 and 1, respectively. The only possible common phases modulo 2310 are **221, 529, 991, 2069**, by testing the eleven residues at primes 2,3,5,7,11. That list is a local constraint, not a census of actual primes at those phases.

Conditional on Dickson's prime-tuples conjecture, the coprimality test is also sufficient for any M. Fix a separate prime greater than 102 and prime to M to kill each common off-target even site. Use three further distinct such primes to kill the one omitted midpoint of each pair, changing only that guard's residue when its bit changes. Fixed CRT phases remain the same across the cube; large guards never hit two distinct offsets. At every prime outside the combined modulus, the desired eight sites must still be admissible. For primes through 11 this follows by direct inspection of V (at 2,3,5,7,11 the allowed residues are respectively {1}, {1,2}, {1,4}, {4}, {1}); for a larger prime the sites cannot exhaust the residues. Hence Dickson gives infinitely many consecutive-prime windows in each of the eight individual guard classes. This conditional argument is not used in the mod-30 certificate above.

## Archive lenses reused
- [Catalan unit gap and torus-knot fixed field](https://github.com/eliottcassidy2000/math/blob/d6c3e077145f8f31cc540d59bd4bda6d1fb54dd1/05-knowledge/results/catalan_torus_knot_fixed_field_20261129/README.md): imposing the actual unit equation is stronger than matching residues. Likewise the arithmetic phase only screens windows; trial division certifies consecutiveness.
- [Reflected tetrahedra and octahedral parity sheets](https://github.com/eliottcassidy2000/math/blob/d6c3e077145f8f31cc540d59bd4bda6d1fb54dd1/research/littlewood-octahedral-slab-reflected-tetrahedra-cube-tower.md): fixing the same center class leaves genuinely different internal sheets; the same start phase here leaves the parity of the three switch bits undetermined.
- [Recamán packed-tournament erasures](https://github.com/eliottcassidy2000/math/blob/d6c3e077145f8f31cc540d59bd4bda6d1fb54dd1/research/cauchy-recaman-packed-tournament-many-erasure-sharp-rank.md): local deletions are controlled by a global marked comparison. Here checking any two named positions cannot see the full three-way switch parity even when the external phase agrees.
