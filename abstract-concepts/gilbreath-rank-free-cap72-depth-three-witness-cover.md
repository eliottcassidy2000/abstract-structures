# Rank-free cap 72 at depth three

On the finite interval of primes from 3 through 16,290,089, write the raw half-gaps as row zero and iterate absolute differences. The first three caps are exactly 74, 73 and 72. A single prime-witness chain with **120,736 jumps**, plus **25 proper-divisor checks**, proves all three upper bounds. It need not specify the ranks of its witness primes or whether its long jumps are actual gaps. This is a finite height input, not a leading-wall proof on its own.

## Certificate

The five marked jumps are (4652353,4652507), (8421251,8421403), (11113933,11114087), (13626257,13626407), (15203977,15204131). Between marked jumps greedily advance to the furthest prime within 148, not passing the next anchor. Segment counts: 34183,27936,20000,18725,11775,8112; add five. Every true half-gap at least 75 fits between the endpoints of a single marked jump. Raw cap: 77. The three jumps of 154, if realized, have composite neighbors at offsets ±2 and ±12 (offset measured outward from the appropriate endpoint):
 
| U | V | U−2 divisor | V+2 divisor | U−12 divisor | V+12 divisor |
|---:|---:|---:|---:|---:|---:|
| 4652353 | 4652507 | 11 | 17 | 601 | 349 |
| 11113933 | 11114087 | 29 | 7 | 7 | 191 |
| 15203977 | 15204131 | 5 | 7 | 5 | 1951 |

At depth one, pairs giving 75 or more are {1,76}, {2,77}, {1,77}. The first two have both increments equal and nonzero mod 3, the last hits the ±2 checks. At depth two, once depth one is ≤74, an output 74 requires the raw triple to repeat one letter of {1,75}, {2,76}, {3,77} adjacent to the other. Both repeats in {2,76} and a repeat of 1 are impossible mod 3. A repeat of 75 or 77 is impossible by the spacing of the marked jumps: they would share an endpoint and so lie in one marked segment of length at most 154, which cannot hold two such gaps. A repeat of 3 at a 77 requires one of the ±12 primes. The unique cone beginning at 3 bypasses the mod-3 exclusions: its first five primes are 3,5,7,11,13.

At depth three, enumerate width-four words compatible with the raw and two folded caps, a possible starting prime residue mod 3, and output 73. There are 44 words and each contains a half-gap ≥75. Placing that letter in an allowed marked interval enumerates 222 distinct candidate locations. The first twelve composite tests kill 36; chain primes strictly between a proposed adjacent pair kill all but 36 more. Each of those last 36 contains at least one of the following thirteen certified composites, listed as (number, proper divisor):
 
```
(4652347,7), (4652527,11), (4652531,13), (8421245,5),
(8421247,59), (8421409,17), (8421413,7), (11113927,11),
(11114107,17), (11114111,1559), (13626409,2003),
(15203971,19), (15204145,5).
```

The actual consecutive-prime witness 4652353,4652507,4652513,4652521,4652533 gives (77,3,4,6) → (74,1,2) → (73,1) → (72). Primality and the absence of intermediate primes here use only trial division in this one local interval, for sharpness, not the upper bound.

## Reproducible enumeration (JavaScript)

```js
const N=16290089;
const bad=new Uint8Array(N+1);
for(let p=2;p*p<=N;p++)if(!bad[p])
  for(let x=p*p;x<=N;x+=p)bad[x]=1;
const marked=[[4652353,4652507],[8421251,8421403],
  [11113933,11114087],[13626257,13626407],[15203977,15204131]];
const tests=[[4652351,11],[4652509,17],[4652341,601],[4652519,349],
  [11113931,29],[11114089,7],[11113921,7],[11114099,191],
  [15203975,5],[15204133,7],[15203965,5],[15204143,1951],
  [4652347,7],[4652527,11],[4652531,13],[8421245,5],[8421247,59],
  [8421409,17],[8421413,7],[11113927,11],[11114107,17],
  [11114111,1559],[13626409,2003],[15203971,19],[15204145,5]];
const req=(b)=>{if(!b)throw Error("certificate")};
for(const [n,d] of tests)req(d>1&&d<n&&n%d===0);
const chain=new Set([3]); let pos=3; const counts=[];
for(const [u,v] of [...marked,[N,N]]) {
  req(!bad[u]&&!bad[v]); let t=0;
  while(pos<u){let z=Math.min(u,pos+148);while(bad[z])--z;
    req(z>pos); pos=z; chain.add(z);++t;}
  counts.push(t);chain.add(v);pos=v;
}
req(counts.join()==="34183,27936,20000,18725,11775,8112");
const seen=new Map();let patterns=0;
for(let a=1;a<=77;a++)for(let b=1;b<=77;b++)
for(let c=1;c<=77;c++)for(let d=1;d<=77;d++){
  const w=[a,b,c,d], x=Math.abs(a-b),y=Math.abs(b-c),z=Math.abs(c-d);
  if(Math.max(x,y,z)>74)continue;
  const i=Math.abs(x-y),j=Math.abs(y-z);
  if(Math.max(i,j)>73||Math.abs(i-j)!==73)continue;
  if(![1,2].some(r=>w.every(h=>(r=(r+2*h)%3)!==0)))continue;
  patterns++;
  req(Math.max(...w)>=75);
  for(let k=0;k<4;k++)if(w[k]>=75)
  for(const [u,v] of marked)for(let t=u;t+2*w[k]<=v;t+=2){
    const q=[t-2*w.slice(0,k).reduce((s,h)=>s+h,0)];
    for(const h of w)q.push(q.at(-1)+2*h);
    if(q.every(n=>n%3))seen.set(q.join(),q);
  }
}
req(patterns===44&&seen.size===222);
const old=new Set(tests.slice(0,12).map(t=>t[0]));
const extra=new Set(tests.slice(12).map(t=>t[0]));
let afterOld=0, afterChain=0;
for(const q of seen.values()){
  if(q.some(n=>old.has(n)))continue;
  afterOld++;
  const skip=q.slice(0,-1).some((n,i)=>{
    for(let x=n+2;x<q[i+1];x+=2)if(chain.has(x))return true;
    return false;
  });
  if(skip)continue;
  afterChain++; req(q.some(n=>extra.has(n)));
}
req(afterOld===186&&afterChain===36);
```

## Archive transfers and limit

- [Integral face tensors](https://github.com/eliottcassidy2000/abstract-structures/blob/d6f1a83058f09e3bd75e20e1eaf2928e94186c4e/abstract-concepts/gilbreath-integral-face-tensor-spectrum-and-prime-alias.md): a contraction needs a *named* shared address. Relate a bad four-letter word to the location of its long letter before projecting away rank; merely counting long gaps would not identify the displaced composite.
- [Dynamic language factorization](https://github.com/eliottcassidy2000/math/blob/f4274594106a7bd766eb93ea14a3286310af884a/research/gilbreath-single-vertex-language-cut-exact-dynamic-factorization.md): instead of folding a whole residual language, pull one forbidden output back through three layers. The arithmetic chain removes words by exhibiting a real skipped prime, not by imposing an unproved independence assumption.
- [Laminar fault repair](https://github.com/eliottcassidy2000/abstract-structures/blob/53d50e8b777d4f7908ba6ca6be267370d0ca2750/abstract-concepts/gilbreath-two-free-wheel-cap-drops-and-laminar-fault-repair.md): a physical observation can cover several bad transcripts. Here one composite site can kill several placed words. The thirteen extra checks are sufficient; no cross-model optimality is asserted.
- This strengthens the earlier [one-row wheel proof](https://github.com/eliottcassidy2000/abstract-structures/blob/e834eb461caa168bb78be4862baf1be08787a823/abstract-concepts/gilbreath-exception-wheel-cap74-six-composite-neighbors.md), with a denser chain and more local divisibility checks. It does not remove the indexed mod-4 input from the [two-anchor depth-168 proof](https://github.com/eliottcassidy2000/math/blob/88e8713d75e6bdc35cc52cc457f699cb9d5130c3/research/gilbreath-two-anchor-wheel-2909-narrower-windows.md). 
