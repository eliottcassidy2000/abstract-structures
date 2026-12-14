# Cap ten: one deepest hot cell per run, and an exact collar

The [depth-30 classification](https://github.com/eliottcassidy2000/math/blob/02646fe2448a2a097c69754f0534769e617078bc/research/fermat_gilbreath_cap_ten_height_three_exact_depth_20261214.md) gives one height-three half-gap word up to reversal and none at deeper cells of a consecutive cap-ten block. Retain the *positions*, not just the cap or the fact that the word is admissible.

## The wheel fixes both boundaries

In ordinary prime units the forward word has offsets
```
0,6,14,24,32,42,50,56,60,62,66,72,80,90,92,102,104,114,122,132,134,144,146,156,164,174,182,192,200,210,212,216.
```
For a start P>41 the allowed start residues at p=3,5,7,11,13,17,19 are uniquely (2,2,2,3,4,16,2). These follow by complementing the negative offsets. At these seven moduli, the permitted even exterior offsets reachable from the two endpoints by steps at most ten are exactly:
```
left from 0:   -6,-10,-18,-24,-28,-34       (next possible: -46)
right from 216: 224,234,240,242,246,252,254,260,266,270,276,284 (next possible: 296).
```
This is checked by testing each even offset in the bounded interval; the two boundary gaps have length 12, so no cap-ten consecutive-prime run can cross them. The reversed word swaps the roles. Small starts through 41 were checked by trial division: each already has a gap larger than ten in its first 31 gaps.

Thus any such run containing a depth-30 height-three cell has at most **49 gaps** or 50 prime sites. Two height-three depth-30 windows in the same run could start at most 18 gaps apart. Comparing all suffixes and prefixes of the two oriented half-gap words, the smallest possible positive overlap shift is 24 (reverse followed by forward); none of the shifts 1–18 works. So there is **at most one** height-three depth-30 cell in the entire run. This is stronger than bounding its height independently at each start. It does not assert a bound for generally unbounded gaps.

Keeping all 18 exterior sites gives one full 50-site collar. It is admissible: for primes
`2,3,5,7,11,13,17,19,23,29,31,37,41,43,47`
its occupied residue counts are respectively
`1,2,4,6,10,12,16,18,21,27,28,33,33,37,37`,
all strictly smaller than the primes. Larger primes cannot be saturated by 50 sites. The gap list is already capped at ten. Hence **conditional on Dickson**, the 49-gap bound is sharp for actual consecutive primes: guard each unselected even offset between the extreme sites by a separate fresh prime larger than the total span, choosing a CRT phase that makes it composite. These guards do not divide any selected offset difference. At primes outside the guard modulus admissibility is inherited from the selected tuple. The mod-19 wheel boundaries ensure such a realized run cannot extend further with cap ten.

## No actual occurrence below a quadrillion

Neither orientation can start at a prime P≤10^15. This finite exclusion only needs primality of the 32 marked sites, not consecutiveness. The seven forced residues and odd parity give starts 796007 and 8903467 modulo 9699690. Add 23,29,31 by CRT: each orientation has 100 start classes modulo 200560490130. For P≤10^15 these give 498600 and 498604 integer candidates. In the forward case the last candidate is rejected by 211; in the reverse case the last rejection is by 199. The following short replay checks the covered range directly, with all integers below 2^53. A prime factor in the sieve is smaller than every surviving start at that stage, so there is no prime-equals-divisor exception.

```js
const S=[0,6,14,24,32,42,50,56,60,62,66,72,80,90,92,102,104,114,122,132,134,144,146,156,164,174,182,192,200,210,212,216];
const primes=Array.from({length:210},(_,i)=>i+2).filter(p=>{
  for(let j=2;j*j<=p;j++)if(p%j===0)return false;
  return true;
});
for(const [O,count] of [[S,498600],[S.slice().reverse().map(x=>216-x),498604]]){
 const ok=p=>Array.from({length:p},(_,r)=>O.every(x=>(r+x)%p!==0));
 let starts=[0],M=1;
 for(const p of primes.filter(p=>p<=31)){
  const good=ok(p);
  starts=starts.flatMap(a=>Array.from({length:p},(_,j)=>a+j*M).filter(x=>good[x%p]));
  M*=p;
 }
 if(starts.length!==100||M!==200560490130)throw Error("CRT");
 const tests=primes.filter(p=>p>31).map(p=>[p,ok(p)]);
 let n=0;
 for(const a of starts)for(let P=a;P<=1e15;P+=M){
  n++;
  if(!tests.some(([p,good])=>!good[P%p]))throw Error("escaped");
 }
 if(n!==count)throw Error("count");
}
```

The surviving locally admissible geometry, the unconditional finite exclusion, and the conditional prime realization are three separate statements. None controls the left wall for the infinite prime array.

[Depth-45 terminal height-two switch](https://github.com/eliottcassidy2000/math/blob/97f44b2eec04820f1976b4e7921c0dc9efc30361/research/gilbreath_cap_ten_two_depth45_terminal_switches.md): this is a separate terminal-height problem at the same gap cap. Exactly two all-prime-admissible words survive up to reversal, differing only by an interior site +210 versus +214. The raw words reconverge at difference row 3; neither orientation occurs at prime starts through 10^15.
