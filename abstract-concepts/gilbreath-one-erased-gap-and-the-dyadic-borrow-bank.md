# A single missed gap can make a cool dyadic window hot

This is a finite consecutive-prime obstruction to replacing a rare third gap by either abundant gap, plus an exact comparison-site count on the next binary digit. It does not bound the infinite prime-2 wall.

## Census

Use positive half-gaps beginning at 3, and all consecutive prime windows with last prime below 100 million. A window qualifies if it has exactly three gap values, exactly one with multiplicity one, and the other two each occur at least twice. A hot apex is at least two in half-gap units. Of 5,761,453 half-gaps scanned, at depth 8 there were 198 qualifying windows: 59 hot, of which 47 have an interior exception. In seven the actual apex is hot, but replacing the singleton by either of the two other values gives apex zero. In 40 the converse holds: both replacements are hot but the actual window is cool. There were no qualifying windows at the sampled depths 16, 32, and 64. This is a count only at those depths and through that bound.

The seven replacement failures are:

| First prime | Half-gap word | Index of singleton (zero-based) | Actual apex |
|---|---|---:|---:|
| 6311297 | 3, 3, 1, 3, 3, 3, 11, 1, 3 | 6 | 4 |
| 17867539 | 9, 6, 9, 6, 6, 6, 8, 6, 9 | 6 | 2 |
| 28087831 | 3, 6, 6, 3, 6, 14, 6, 6, 3 | 5 | 2 |
| 37044893 | 3, 6, 6, 3, 6, 3, 1, 6, 3 | 6 | 2 |
| 41667337 | 3, 2, 6, 6, 3, 3, 3, 6, 3 | 1 | 2 |
| 74752541 | 3, 1, 11, 3, 3, 3, 1, 3, 3 | 2 | 4 |
| 84186281 | 3, 3, 12, 7, 3, 3, 12, 3, 3 | 3 | 2 |

In particular this is not a failure simulated by skipping primes. Both endpoints in each of these seven words equal the same frequent value. For a genuine two-valued word, after scaling the first difference to 0 or 1, all subsequent rows are linear mod 2; Lucas at a power-of-two depth then gives exactly the absolute endpoint difference. Hence both replacement apices are provably zero, not merely observed.

## What to read beyond parity

Write a nonnegative integer x as low bit p(x) plus twice its high part. For an absolute-difference gate define its borrow bit b(x,y) to be 1 precisely when the children have opposite parity and the smaller child is odd. Then the second binary digit of the output is XOR of the two second digits and this borrow bit. This is ordinary subtraction of the smaller from the larger. The first digit follows XOR regardless of all comparisons.

At depth d=2^s, the second apex digit equals the XOR of the two initial endpoint second digits and the borrow bits at sites (r,i) with 1<=r<=d and i a bit submask of d-r. Here r is the row where the gate writes its output; the formula is Pascal propagation of the inhomogeneous XOR recurrence. Only gates with odd first digit can have a nonzero borrow. This is a comparison-bank identity, not a claim that the comparisons are available from primality, residues or endpoint values. In particular an apex divisible by four may still be hot, as at 6311297.

## Size of the exact eligible bank for one odd site

If j is the only odd input, then a candidate (r,i) survives precisely when j-i is a nonnegative bit submask of r as well. The count for an interior j is

    2d - d / 2^v2(j).

It is d for either endpoint. Thus even a lone erased mark can have almost 2d distinct comparison addresses on the next bit, yet no first-bit effect at an interior dyadic apex. The count is the size of the eligible bank, not a lower bound on the number of independent queries on real prime data.

**Proof of count.** Let L_m(z) have coefficient one on all nonnegative submasks of m. Include r=0 temporarily and form P_d(z)=sum_{r=0}^d L_r(z)L_{d-r}(z). Even r contributes P_{d/2}(z^2). For odd r=2h+1 the two high parts h and d/2-1-h have complementary binary digits. For each such r the product is (1+z)(1+z+...+z^{d-1}). Thus an odd interior j contributes d. At an even interior j the recurrence is d plus the coefficient at j/2 for d/2; iterate down to an odd site. An endpoint coefficient is d+1 by the same recursion from d=1. The r=0 term contributes once at the endpoints and zero at interior addresses, proving the formula.

Example from the census: the half-gaps starting at prime 23444089 are (21,3,3,2,21,21,3,3,3). Subtracting 1 from all entries leaves every positive-depth row unchanged, and gives one odd input at index 3. There are 8 eligible gates. Exactly six borrow bits are on, at (1,2),(1,3),(3,0),(3,1),(5,3),(7,1). The endpoints' second bits differ, giving apex 2 mod 4, with actual apex 14. This certifies a hot apex without reading its full magnitude, but does not forbid hot comparison patterns.

## Replay (JavaScript)

Two checked pieces are included: integer sieve and exact apex, and independent comparison-bank replay for 263 one-spike addresses and 8,000 integer words.

```js
const census = (N)=>{let c=new Uint8Array((N>>1)+1),g=[];for(let p=3;p*p<=N;p+=2)if(!c[p>>1])for(let j=p*p;j<=N;j+=2*p)c[j>>1]=1;let prev=0;for(let p=3;p<=N;p+=2)if(!c[p>>1]){if(prev){const h=(p-prev)/2;if(h>=512)throw Error('resize histogram');g.push(h);}prev=p}
let out={N,gaps:g.length};for(let d of [8,16,32,64]){let hist=new Int32Array(512), distinct=0,p=3, n=0,hot=0,erasedHot=0,newHot=0,rescued=0,max=0,minSpan=Infinity,examples=[],silent=[],first=null,ext=0,interior=0,ex=[];for(let i=0;i<=g.length-d-1;i++){if(i){let x=g[i-1];if(--hist[x]===0)distinct--;}for(let j=i?i+d:0;j<=i+d;j++){let x=g[j];if(hist[x]++===0)distinct++;}if(distinct===3){let vals=[];let k=-1;let span=0;for(let j=0;j<=d;j++){let x=g[i+j];span+=2*x;if(hist[x]===1){if(k>=0){k=-2;break;}k=j}else if(!vals.includes(x))vals.push(x);}if(k>=0&&vals.length===2){n++;let w=g.slice(i,i+d+1), orig=w.slice(), diff=(w)=>{for(let l=w.length-1;l>0;l--)for(let j=0;j<l;j++)w[j]=Math.abs(w[j+1]-w[j]);return w[0]};const a=diff(w);if(!first)first=[p,orig,k,a];if(a>1){hot++;if(k===0||k===d)ext++;else interior++; if(a>max){max=a;examples=[p,orig,k,a]} if(span<minSpan){minSpan=span;ex=[p,orig,k,a,span];}}const ah=vals.map(v=>Math.abs((k===0?v:orig[0])-(k===d?v:orig[d])));if(ah.some(a=>a>1))erasedHot++;if(a>1&&!ah.some(x=>x>1)){newHot++;silent.push([p,orig,k,a,ah]);}if(a<=1&&ah.every(x=>x>1))rescued++;}}p+=2*g[i];}out[d]={n,hot,erasedHot,newHot,rescued,ext,interior,max,minSpan,examples,silent,first,ex};}return out};
const verify = ()=>{function cmp(w){let d=w.length-1, b=(w[0]>>1&1)^(w[d]>>1&1),odd=0;for(let r=1;r<=d;r++){let a=[];for(let i=0;i<w.length-1;i++){if((i&(d-r))===i && ((w[i]^w[i+1])&1)){odd++; b^=Math.min(w[i],w[i+1])&1;}a.push(Math.abs(w[i]-w[i+1]));}w=a;}if(b!==(w[0]>>1&1))throw Error("bad comparison formula");return odd}
let t=20261221;let rnd=()=>((t=(Math.imul(1664525,t)+1013904223)>>>0)>>>16)%43;
for(let d of [1,2,4,8,16,32,64,128]){for(let j=0;j<=d;j++){let w=Array(d+1).fill(0);w[j]=1;let m=j===0||j===d?d:2*d-d/(j&(-j));if(cmp(w)!==m)throw Error("bad count");}for(let k=0;k<1000;k++)cmp(Array.from({length:d+1},rnd));}return "263 single-spike addresses and 8,000 arbitrary words";};
console.log(verify());
console.log(JSON.stringify(census(100000000)));
```

## Structural transfer

Euler's [ten-site forbidden cut layer](https://github.com/eliottcassidy2000/math/blob/a6fcdb3e6c09eaccb725b88cb50257ee63b486d8/research/two-hidden-pairs-ten-sites-excluded-layer-fourier-proof.md) kills a residual mode by furnishing certified zeros that the comparison families alone do not see. In this triangle the missing piece is different: exact nonzero borrow gates on the intersection of the forward parity light cone and backward Pascal read. A potential Gilbreath proof has to constrain these actual comparison signs (or a more informative higher-digit state), not replace exceptional gaps unconditionally. Rule 90 is exact here only for the lowest bit and the propagation of each inhomogeneous source, not for the decision whether to inject it.
