# One Gilbreath tape makes every corner an adaptive query

**Intake:** [curried Pascal horizons](curried-pascal-zero-defect-horizon.md), [the cap-12 cutoff](https://github.com/eliottcassidy2000/math/blob/4b450d756d04e157ccdd85cde98afd227f72b594/research/gilbreath-cap-twelve-sharp-binary-cutoff.md), and [the fixed-bank result](https://github.com/eliottcassidy2000/math/blob/29f06069acfecf077ec155525b03ad068be2644e/research/gilbreath-cap12-four-corner-fixed-read-optimal.md).

**Proved (finite congruence model).** On raw-gap-cap-12 residue-admissible tapes, with only label mod-4 colours exposed, cut 68 has worst-case deterministic adaptive complexity eight. With normalized-gap parity exposed instead, its complexity is four. Zero-error randomization cannot save queries on the witness. The difference from the fixed-bank argument is that *one* tape must make all the local alternatives simultaneously available for comparison (not simultaneously realized).

Let the first label be −5; the following 69 half gaps are
```
424362345166356364654213656313654321662345154635466546353343216626426
```
At the eight label corners 0,1,4,5,64,65,68,69 there are respective moves +6,−2,+6,−6,−2,+2,+2,−10. Apply each separately. The base has apex 0 and every moved tape has apex 1. All nine are within cap and admissible. Each move flips exactly one mod-4 colour, so along the base transcript an exact algorithm has to query all eight. For gap parities, the moves at labels 0,4,65,69 have disjoint change sets {0}, {3,4}, {64,65}, {68}, forcing four even adaptively. The upper bounds are the respective Lucas XORs. This proof makes no claim that the moves can be combined independently.

On this nine-tape colour promise alone, a randomized algorithm allowed worst-case error ε<1/2 has optimal worst-case budget ceil(8(1−2ε)/(1−ε)). On the base, answer zero with probability at least 1−ε. On each such execution with at most q reads, at least 8−q neighboring alternatives produce the same transcript and therefore a wrong answer. Averaging over them gives error at least (1−ε)(1−q/8) on one alternative. Conversely, choose q distinct corner positions uniformly; announce 1 on detecting a changed colour, otherwise return 0 with probability 1−ε. The lower bound applies to the entire admissible domain too; the matching randomized algorithm is only for this promise.

```js
const w="424362345166356364654213656313654321662345154635466546353343216626426";
const a=[-5];for(const d of w)a.push(a.at(-1)+2*Number(d));
const J=[0,1,4,5,64,65,68,69], ds=[6,-2,6,-6,-2,2,2,-10];
const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67];
const gap=b=>b.slice(1).map((x,i)=>(x-b[i])/2-1);
const ok=b=>b.length===70&&gap(b).every(x=>Number.isInteger(x)&&x>=0&&x<=5)
  &&P.every(p=>new Set(b.map(x=>(x%p+p)%p)).size<p);
function apex(b){let y=gap(b);while(y.length>1)y=y.slice(1).map((x,i)=>Math.abs(x-y[i]));return y[0];}
if(!ok(a)||apex(a)!==0)throw Error("base");
for(let k=0;k<8;k++){const b=[...a];b[J[k]]+=ds[k];
  if(!ok(b)||apex(b)!==1||b.some((x,i)=>((x-a[i])%4!==0)!==(i===J[k])))throw Error(k);}
```

Primes larger than 70 automatically leave a residue vacant. These are nine admissible templates, not nine asserted actual prime occurrences. Separate Dickson realizations could preserve the comparisons by prescribing a common translation phase mod 4 and deleting intervening composite positions separately.
