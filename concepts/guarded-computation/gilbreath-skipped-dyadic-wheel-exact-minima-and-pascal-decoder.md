# Four exact width-eight wheel minima beyond the ordinary log transversal

In the fixed two-block, both-first-hit width-eight wheel model with independently chosen full continuations, the exact number of branches for the four named nontransversal primes is:

| p | Splitting levels (moduli) | Counting-bound branches | Exact minimum |
|---:|:---|---:|---:|
| 48049 | 4, 8, 16 | 6004 | 6005 |
| 61441 | 4, 8, 16 | 7678 | 7679 |
| 144737 | 2, 8, 16 | 18090 | 18091 |
| 488417 | 2, 16, 32 | 61050 | 61051 |

The minimum is over all prefix ratios. This does not assert that every ratio attains it, that the minimizer is unique, or that any tape occurs on consecutive primes.

## Construction and obstruction

Write p−1=8m and D={1,…,8}. The [binary convolution formulation](https://github.com/eliottcassidy2000/math/blob/4e5dce400fef97a4052bb5086d081cacc0542a05/research/gilbreath-width8-exact-wheel-cover-binary-convolution.md) requires an exact partition at m−2 branches because 17+8(m−2)=p; fewer branches cannot cover. K=0 mod p makes every full continuation coincide, giving at most 25 positions. Otherwise normalize the seam to zero, scale the prefix by K, and reflect both prefix and continuations. Its nonzero offsets must be the 16 distinct nonzero numbers (16−i)c+v_i for i=0,…,15, c=C/K, with v as in the replay.

Let F be the integer log polynomial for D. At each listed modulus Q its coefficient counts in log classes a and a+Q/2 agree, so F vanishes at primitive Q-th roots. The all-ones polynomial on the nonzero group vanishes there too. The exact partition therefore forces the prefix polynomial to vanish, equivalently the same balance for the prefix: the minimal polynomial is X^(Q/2)+1. The replay tries every c. At 48049 and 488417 none pass. At 61441 four pass but all fail binary solubility. At 144737 four pass and are binary-soluble, but their respective minimum supports are 71740, 71758, 71658, 71620, all above 18090. Independently at that prime, the exponent 93175 has sum of d^93175 over d in D equal to zero mod p, while the four candidate prefix sums are respectively 1262, 135539, 53252, 83053.

For the upper bound, project logs to Z/2^h where 2^h exactly divides p−1. At each splitting level every occupied residue has both children; at nonsplitting levels each has exactly one child. For these four primes this follows from the three balance levels: there are a total of eight stencil logs; three guaranteed branchings exhaust their possible number, so any additional branching would require more than eight. Take the complementary tile to be all bit sums on nonsplitting positions. To hit a desired target, read bits from low to high, carrying the sum: on a splitting level choose its unique stencil child with the required bit, elsewhere choose the unique complement bit. Free lifts in the odd component give a tiling of the whole nonzero group. Scale the tiling so one of its tiles is the last prefix block −5D at c=0, then drop that tile. This leaves m−1 continuations. Use the [usual positive chart and neutralization](https://github.com/eliottcassidy2000/math/blob/84f8d114bb9ea179fcd29bcec6ec5e2f78530d6b/research/littlewood-gilbreath-full-wheel-minimum-all-prefix-ratios.md) with C=2p, K=2p+6 and positive marks in the desired residue classes (using CRT for the phase condition).

## Weighted repeated-root code decoder

Over F2, set H=X^(p−1)+1 and G=gcd(F,H). A binary solution exists exactly when G divides the required indicator Y. A Bézout coefficient for F gives a particular candidate B, checked by convolution. If G=(X+1)^k, set T=2^ceil(log2 k), e=T−k. Because (X+1)^k divides H, T divides p−1. Every homogeneous correction is periodic with period T: its period polynomial P is any polynomial of degree below T divisible by (X+1)^e. This follows from H/G=(1+X^T+X^(2T)+…)(X+1)^e. Each period position has two costs, the number of ones in that class of B or the complement.

Fold P=A+X^L B'=(A+B')+(X+1)^L B', L=T/2. If e≥L, the halves must coincide and each option's costs add, leaving exponent e−L. If 0<e<L, only the XOR of the halves must be divisible by (X+1)^e; for each XOR value retain the cheaper of its two possible assignments and recurse. At e=0 choose the cheaper bit independently. After class counts this uses O(T) arithmetic operations, without listing the 2^k homogeneous corrections. The decoder does not assume that all stencils have a pure-power gcd.

## Archive translations

- [Fano/Hamming incidence](https://github.com/eliottcassidy2000/math/blob/eaad1ba816c75d9b7e173a196e0fb7edc8f614e8/05-knowledge/results/fano_hamming_forbidden.out): ask for a low-weight representative of a solvable syndrome, not just a consistent syndrome.
- [rhombic covering angle](https://github.com/eliottcassidy2000/math/blob/1ad66d3662d542cf186220f3eb5be5fdbad944e9/05-knowledge/results/hexagonal_covering_angle_optimization_klein.out): optimize over actual realizable covering shapes; here the binary splitting levels construct a tiling, while the spectral tests alone do not.
- [tournament two-adic valuation](https://github.com/eliottcassidy2000/math/blob/490da01fbbe56e821701ba3b5262205dfef01090/05-knowledge/results/session149_tournament_spectrum_20261103/divisibility/PROOF.md): separate and test the precise layers of two-adic cancellation rather than keeping only parity.

## Exact replay (JavaScript)

```js
const degree=x=>{if(!x)return -1;const s=x.toString(16);return 4*(s.length-1)+(31-Math.clz32(parseInt(s[0],16)));}, bit=i=>1n<<BigInt(i);
function mod(a,b){const db=degree(b);for(let da;(da=degree(a))>=db;)a^=b<<BigInt(da-db);return a;}
function logs(p){for(let g=2;g<p;g++){let L=new Int32Array(p).fill(-1),i=0,x=1;while(L[x]<0){L[x]=i++;x=x*g%p;}if(i===p-1)return [g,L];}}
function base(p){
 const [g,L]=logs(p), n=p-1, D=Array.from({length:8},(_,i)=>L[i+1]);let f=0n;for(const z of D)f|=bit(z);
 let a=bit(n)|1n,b=f;while(b){const r=mod(a,b);[a,b]=[b,r];}
 let k=degree(a), t=1n;for(let j=0;j<k;j++)t^=t<<1n;
 const levels=[];
 for(let pow=2;pow<=n&&n%pow===0;pow*=2){
  const C=Array(pow).fill(0);for(const z of D)C[z%pow]++;
  if(C.every((u,i)=>u===C[i^(pow/2)]))levels.push(pow);
 }
 const v=[44,43,43,42,42,41,41,40,40,35,30,25,20,15,10,5], ratios=[];
 for(let c=0;c<p;c++){
  const z=v.map((u,i)=>((16-i)*c+u)%p);
  if(z.includes(0)||new Set(z).size!==16)continue;
  if(levels.every(pow=>{const C=Array(pow).fill(0);for(const x of z)C[L[x]%pow]++;return C.every((u,i)=>u===C[i^(pow/2)]);}))ratios.push(c);
 }
 return {p,g,L,D,f,gcd:a,k,pure:a===t,levels,ratios};
}

function div(a,b){let q=0n;const db=degree(b);for(let da;(da=degree(a))>=db;){let d=da-db;q^=bit(d);a^=b<<BigInt(d);}return [q,a];}
function mul(a,b){if(degree(a)<degree(b))[a,b]=[b,a];let r=0n;while(b){const z=b&-b;r^=a<<BigInt(degree(z));b^=z;}return r;}
function weights(a,b,e){
 if(e===0)return a.reduce((s,v,i)=>s+Math.min(v,b[i]),0);
 const n=a.length, h=n/2;
 if(e>=h)return weights(a.slice(0,h).map((v,i)=>v+a[i+h]),b.slice(0,h).map((v,i)=>v+b[i+h]),e-h);
 return weights(a.slice(0,h).map((v,i)=>Math.min(v+a[i+h],b[i]+b[i+h])),a.slice(0,h).map((v,i)=>Math.min(v+b[i+h],b[i]+a[i+h])),e);
}
function solve(p){
 const Z=base(p), {L,ratios,k,pure,f,gcd}=Z,n=p-1,T=2**Math.ceil(Math.log2(k));
 const v=[44,43,43,42,42,41,41,40,40,35,30,25,20,15,10,5];
 const H=bit(n)|1n;
 let a=H,b=f,s=0n,t=1n;
 while(b){const [q,r]=div(a,b);[a,b]=[b,r];[s,t]=[t,s^mul(q,t)];}
 const h=div(H,a)[0],s0=mod(s,h),R=[];
 for(const c of ratios){
  let y=bit(n)-1n;for(let i=0;i<16;i++)y^=bit(L[((16-i)*c+v[i])%p]);
  const [Y,remainder]=div(y,gcd);
  if(remainder){R.push([c,'no XOR']);continue;}
  if(!pure){R.push([c,'non-pure gcd']);continue;}
  const B=mod(mul(Y,s0),h);if(mod(mul(f,B)^y,H))throw Error('forward replay');
  const w=Array(T).fill(0);let i=0;
  for(const c of B.toString(16).split('').reverse()){const v=parseInt(c,16);for(let j=0;j<4;j++)w[(i+j)%T]+=(v>>j)&1;i+=4;}
  const u=w.map(v=>n/T-v),low=weights(w,u,T-k);
  R.push([c,low,w]);
 }
 return R;
}
const expected = [
 [48049,17,[4,8,16],[]],
 [61441,17,[4,8,16],[11985,16203,55320,61102]],
 [144737,3,[2,8,16],[29660,77776,93515,130725]],
 [488417,3,[2,16,32],[]]
];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
for(const row of expected){
 const {p,g,levels,ratios}=base(row[0]);
 if(!eq([p,g,levels,ratios],row))throw Error('balance replay '+p);
}
if(!eq(solve(61441).map(r=>r[1]),Array(4).fill('no XOR')))throw Error('linear replay');
if(!eq(solve(144737).map(r=>r[1]),[71740,71758,71658,71620]))throw Error('weight replay');
```
