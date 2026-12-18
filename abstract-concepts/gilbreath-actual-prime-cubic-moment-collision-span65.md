# Three exact moments and every comparison sign miss the apex on actual consecutive primes

The reflected [shortest jointly admissible width-seven pair](https://github.com/eliottcassidy2000/abstract-structures/blob/0ba179908232e9306a0e0a45f38888f60a5b1b1f/abstract-concepts/gilbreath-cubic-moment-tied-joint-wheel-minimum-65.md) has **both sides realized**, unconditionally. In each row these are eight consecutive primes:

```
8222928667 8222928689 8222928733 8222928739 8222928761 8222928767 8222928793 8222928797
38952037 38952059 38952101 38952113 38952127 38952139 38952163 38952167
```

In half-offset coordinates the rows are
```
0 11 33 36 47 50 63 65    apex 7
0 11 32 38 45 51 63 65    apex 1
```
The four shared pins are (0,11,63,65). The first three moments of the unpinned offsets are 166, 7094, 311416 on both rows. The entire comparison tape, using right minus left, is `+-+-+- / +-0++ / +-+- / +-- / +- / +` in both rows, with exactly one tie. No subset of those comparisons repairs these three moments on the full corpus of consecutive prime windows. This does not exhibit a zero-free comparison collision, nor does it contradict the prime-2 Gilbreath boundary conjecture.

## Independent elementary certificate

Test every integer in the two intervals by trial division. This verifies both primality and the absence of any intervening primes. Large-number primality software was used only to locate the second window, not to certify it.

```js
const starts=[8222928667,38952037];
const expected=[
  [8222928667,8222928689,8222928733,8222928739,8222928761,8222928767,8222928793,8222928797],
  [38952037,38952059,38952101,38952113,38952127,38952139,38952163,38952167]
];
function isPrime(n) {
  if(n<2||n%2===0) return n===2;
  for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;
  return true;
}
for(let i=0;i<2;i++){
  const x=starts[i], primes=Array.from({length:131},(_,j)=>x+j).filter(isPrime);
  if(String(primes)!==String(expected[i]))throw Error("not consecutive");
  const o=primes.map(p=>(p-x)/2), free=o.slice(2,6);
  if(String([o[0],o[1],o[6],o[7]])!=="0,11,63,65")throw Error("pins");
  if(String([1,2,3].map(k=>free.reduce((s,y)=>s+y**k,0)))!=="166,7094,311416")
    throw Error("moments");
  let g=o.slice(1).map((v,j)=>v-o[j]), t=[];
  while(g.length>1){
    const a=g.slice(1).map((v,j)=>v-g[j]);
    t.push(a.map(v=>v===0?"0":v>0?"+":"-").join(""));g=a.map(Math.abs);
  }
  if(t.join("/")!=="+-+-+ -/+-0++/+-+-/+--/+-/+".replace(" ","")||g[0]!==[7,1][i])
    throw Error("tape");
}
```

## How the search found the missing partner

The modulo-3,5,7 tests for the apex-7 reflected shape already restrict its starting prime to 37 or 127 modulo 210. Sieve these two progressions by small primes using each of the eight offsets; then test survivors for all marked primes and no unmarked prime in the interval. This continues the width-seven [negative search through 100 million](https://github.com/eliottcassidy2000/math/blob/e72bb13d769e85f38dbca46ef75299b9a4b615d2/research/hardy-gilbreath-width-seven-actual-prime-cubic-moment-scan.md) by targeting a single partner shape rather than retaining all windows at higher range. No minimal-start claim is needed.

The [span-150 wheel separation](https://github.com/eliottcassidy2000/math/blob/8593dbc7bf4abbc1d96d219020652bdb835e6256/research/weil-gilbreath-span-150-joint-prime-wheel-and-density.md) has a different threshold. For the present span-65 pair the least locally compatible starting distance is **150** in the original prime coordinates: the only overlap-compatible positive half-shift through 65 is 65, whereas the two uniquely omitted residues at 3 and 5 require the half-shift to be divisible by 15. Half-shift 75 passes the remaining wheels (test 7,11,13; larger primes cannot be covered by sixteen marks). This bound holds in either order and under simultaneous reflection. It is only a local bound; the verified pair above uses a much larger separation.
