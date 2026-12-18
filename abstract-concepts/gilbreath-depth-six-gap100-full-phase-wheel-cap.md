# Full-phase wheel cuts the depth-six gap-100 run bound to eleven windows

For actual consecutive prime gaps at most 100, starting at a prime above 11, at most **eleven consecutive depth-six windows** can have positive-range saturation. The [period-sum argument](https://github.com/eliottcassidy2000/math/blob/3c226481e297bb1ae7544f6c03c0dc2af81c290f/research/littlewood-gilbreath-saturated-run-primorial-cap.md) gives fewer than 80 gaps from a single phase. Keeping all prefix residues gives at most 17 gaps, i.e. at most 11 depth-six windows. This is an unconditional bound via a finite certificate, not an unconditional prime realization at the upper bound.

A homogeneous overlap of six gaps would have common gap divisible by 2·3·5·7=210, excluded by the cap. Thus a saturated run uses one fixed alphabet of two positive even gaps u<v≤100. Its label word satisfies the depth-six XOR equation b_i+b_(i+2)+b_(i+4)+b_(i+6)=1 (mod 2). Applying two more differences gives period eight over the run. In any run of at least 18 gaps, the first period satisfies all eight cyclic equations, as all their input positions are present. There are 64 such labeled periods. For a start above 11 a word cannot have its prefix sums cover all residues modulo any of 3,5,7,11. The following exact search excludes every 18-gap prefix.

```js
const W = [3,5,7,11];
let max = -1, hits = [];
for (let b=0; b<256; ++b) {
  const bit = i => (b >> (i%8)) & 1;
  if (!Array.from({length:8}, (_,i)=>bit(i)^bit(i+2)^bit(i+4)^bit(i+6)).every(x=>x===1)) continue;
  for (let u=2; u<=100; u+=2) for (let v=u+2; v<=100; v+=2) {
    const seen=W.map(()=>new Set([0]));
    let S=0,g=0;
    for (let i=0;i<18;++i) {
      S+=bit(i)?v:u;
      W.forEach((p,j)=>seen[j].add(S%p));
      if (W.some((p,j)=>seen[j].size===p)) break;
      ++g;
    }
    if (g>max){max=g;hits=[];}
    if (g===max)hits.push([u,v,b]);
  }
}
if(max!==17 || hits.length!==14) throw Error(JSON.stringify({max,hits}));
```

Adding 13 leaves eight extremal words: period masks 142 and 226 (least-significant bit first) and alphabets (6j,24j) for j=1,2,3,4. Each 17-gap word survives every prime test, since there are only 18 sites and none of these words fails at 17 or any smaller prime. Every one fails modulo 7 at its next gap. A separate actual consecutive-prime sieve through 10,000,000 found only three individual saturated windows, with starts 2,815,247, 7,945,139 and 8,393,887, and no run of length two. The local wheel bound permits longer runs but does not assert they occur.

Structural links: [inverse-lift wheel tests](gilbreath-inverse-lift-finite-wheel-first-hits.md) distinguish a repeated label from a repeated physical gap; [coprime clock splitting](coprime-clock-positive-semigroup.md) warns that residue admissibility is a product constraint, not primality; [circular Pascal boundaries](circular-pascal-staircase-boundary-smith-compression.md) motivate keeping the named phase rather than only the period sum. This is a depth-six saturation result, not a test of nonmaximal failures at the leading wall.
