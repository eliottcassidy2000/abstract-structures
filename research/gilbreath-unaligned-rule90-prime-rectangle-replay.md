# Unaligned Rule 90 receipts extend the actual-prime height-7 rectangle

The [height-7 integer receipt](https://github.com/eliottcassidy2000/math/blob/73e333dfe59b7d69af69f7e95e91a308bcc6aaed/research/fermat-gilbreath-whole-rectangle-height-cooling-opposite-boundary.md) is unchanged. Replace the [dyadically aligned parity checks](https://github.com/eliottcassidy2000/abstract-structures/blob/27b32894c07ea60f9bb1dccaa4b2cdbdd444f4f6/research/gilbreath-multiscale-dyadic-rectangle-prime-receipt.md) by checks on arbitrary contiguous intervals. At anchor 299993 this gives the following optimum in the independent per-stage certificate method (not an optimum over all proofs):
```
changed prime phase bits   1     2     3     4     5     6     7     8
certified appends       4329  4326  4324  4322  4319  4314  4310  4308
```
For one changed bit the new terminal prime is 354373, and for seven it is 354163. These are phase errors only: all integer heights use the linked unchanged integer receipts, valid through 4331 appends.

## Exact unaligned syndrome and greedy rule

Index odd primes starting at 3 and reverse the gaps from the anchor. Write L=25995 for the anchor index. At order t<L, Lucas's rule reads the XOR of all half-gap parities indexed by the binary submasks of t. Flipping a prime phase at reversed index k flips the gap at k and the gap at k−1, when present. Thus on an interval [l,r] each prime bit has a binary column; one can generate it by adding column w and w+1 for every submask w of each row order. A fault attack is exactly a subset of these columns summing to the observed syndrome. A shortest attack never uses a zero or repeated column twice, and each selected distinct column corresponds to a different actual phase coordinate.

To test budget f, form XORs of up to floor(f/2) distinct columns, including the empty XOR. See whether two stored values add to the syndrome; if f is odd also allow one extra column. Overlap only cancels, so this test is exact. For a proposed append D, the six interval thresholds are max(previous endpoint,last_h)+D, where last_h is −1,−1,0,0,3,3 for h=7,6,5,4,3,2, and the initial previous endpoint is −1. Testing the whole interval from the threshold is at least as robust as testing any subinterval. Hence the earliest successful end is optimal, and it can only help the next threshold. If the entire remaining suffix attacks within budget, nothing later can certify that stage.

## Standalone exact parity replay

```js
const stop=400000, bad=new Uint8Array(stop+1), P=[];
for(let p=2;p<=stop;p++)if(!bad[p]){
 if(p>2)P.push(p);
 if(p*p<=stop)for(let j=p*p;j<=stop;j+=p)bad[j]=1;
}
const L=P.indexOf(299993), Y=new Uint8Array(32768);
if(L!==25995)throw Error('anchor');
for(let k=0;k<L;k++)Y[k]=((P[L-k]-P[L-k-1])/2)&1;
for(let b=1;b<Y.length;b*=2)for(let t=0;t<Y.length;t++)if(t&b)Y[t]^=Y[t^b];
function hits(l,r,f){
 const map=new Map();let y=0n;
 for(let t=l;t<=r;t++){
  const b=1n<<BigInt(t-l);if(Y[t])y^=b;
  for(let w=t;;w=(w-1)&t){
   map.set(w,(map.get(w)??0n)^b);map.set(w+1,(map.get(w+1)??0n)^b);
   if(!w)break;
  }
 }
 if(!y)return true;
 const A=[...new Set(map.values())].filter(Boolean);
 if(f===1)return A.includes(y);
 const S=new Set([0n]);
 function dfs(i,f,v){if(f)for(let j=i;j<A.length;j++){
  const w=v^A[j];S.add(w);dfs(j+1,f-1,w);
 }}
 dfs(0,f>>1,0n);
 for(const v of S)if(S.has(v^y))return true;
 if(f&1)for(const c of A)for(const v of S)if(S.has(v^y^c))return true;
 return false;
}
function replay(f,D){
 let end=-1;const intervals=[];
 for(const last of [-1,-1,0,0,3,3]){
  const q=Math.max(end,last)+D;
  let r=q;
  while(r<L && r<q+48 && hits(q,r,f))r++;
  if(r>=L)return null;
  if(r>=q+48)throw Error('unexpected longer search');
  intervals.push([q,r]);end=r;
 }
 return intervals;
}
const F=[4329,4326,4324,4322,4319,4314,4310,4308];
const prime=[354373,354337,354323,354313,354271,354247,354163,354143];
for(let f=1;f<=8;f++){
 const d=F[f-1];
 if(P[L+d]!==prime[f-1]||!replay(f,d)||replay(f,d+1)!==null)throw Error('budget '+f);
}
```

The search-width assertion is not used to reject a certificate; the next false bracket must exhaust the actual available interval. The independent integer envelope remains the earlier finite calculation. Neither arbitrary phase faults on integer heights nor an infinite reentry theorem is asserted.
