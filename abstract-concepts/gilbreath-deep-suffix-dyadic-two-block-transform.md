# Dyadic deep suffixes are transforms of two separated prime-gap blocks

This moves the Pascal analysis to the *deep* end of the right diagonal, where the [odd-suffix condition](./gilbreath-odd-suffix-budget-implies-leading-wall.md) needs its support. It does not certify the integer heights of the last cells.

Write g_i for parity of the i-th half-gap between consecutive odd primes, indexed from 0. Let B=2^b, and let the right diagonal end at half-gap index N=BM+B−1. Its last B cells, ordered by their left spatial indices j=0,...,B−1, have parity
     
    y_j = XOR over (v & M)=v, (a & j)=j of g_(Bv+a).

Indeed at left index j the depth is N−j=BM+(B−1−j). Lucas splits the Pascal coefficient into the high-bit masks v of M and low-bit masks of B−1−j. The low mask is disjoint from j, so adding j simply makes a supermask a of j. The upper Pascal transform over the b-bit cube is invertible (indeed an involution). In particular, if M is a power of 2, the complete deep suffix is the upper transform of the XOR of the first B-bit block and the block starting at BM. All B deep cells are even iff those two blocks agree bit for bit. A fixed anchored prefix gives no uniform positive suffix mass on arbitrary tapes: choose BM beyond the prefix and copy that first block there. The proof is about the moving deep tail, not Shiu's early pulse strip.

In a replay through 30,000,000, at B=4 the tail is entirely even at old endpoint 16,290,143. At B=128 the worst surplus over the historical half-gap cap is −18, so that width does not suffice for this payment test. At B=256 all 13 tested power-of-two block offsets pay for **every driver before the final 256**; the smallest surplus (odd tail count + 1 minus the largest previous half-gap) is 40, at old endpoint 16,294,231. All the larger tested available widths through 4096 also pay for the earlier drivers. The last 256 inequalities still need their own integer bounds; this is not an end-to-end certificate for these prime appends, and neither B=256 nor the two-block separation is claimed universally.

```js

const max=30_000_000, sieve=new Uint8Array(max+1), primes=[];
for(let p=2;p<=max;p++)if(!sieve[p]){if(p>2)primes.push(p);if(p*p<=max)for(let j=p*p;j<=max;j+=p)sieve[j]=1;}
const g=Uint8Array.from(primes.slice(1),(p,i)=>((p-primes[i])/2)&1);
const caps=new Uint16Array(g.length); let G=0;for(let i=0;i<g.length;i++){G=Math.max(G,(primes[i+1]-primes[i])/2);caps[i]=G;}
let out=[],zeros=[];
for(let B=2;B<=4096;B*=2){
 let stats=[B,0,Infinity,null,0,Infinity,null];
 for(let L=B;L+B<g.length;L*=2){
  const n=L+B-1,F=Uint8Array.from({length:B},(_,i)=>g[i]^g[L+i]);
  for(let bit=1;bit<B;bit*=2)for(let i=0;i<B;i++)if(!(i&bit))F[i]^=F[i|bit];
  const h=F.reduce((a,b)=>a+b,0),p=primes[n+1],next=primes[n+2];
  if(h<stats[2]){stats[2]=h;stats[3]=[L,p,next];}
  const slack=h+1-caps[n];if(slack<stats[5]){stats[5]=slack;stats[6]=[L,p,h,caps[n]];}
  stats[1]++;if(!h){stats[4]++;zeros.push([B,L,p,next]);}
  if(B<=32){for(let j=0;j<B;j++){
   const t=n-j;let a=0;
   for(let k=t;;k=(k-1)&t){a^=g[j+k];if(!k)break;}
   if(a!==F[j])throw Error([B,L,j]);
  }}
 }
 out.push(stats);
}
if(out[7][0]!==256||out[7][1]!==13||out[7][5]!==40)throw Error(JSON.stringify(out));
console.log({out,zeros});
```
