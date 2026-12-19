# The exact multistage pulse schedule certifies 248 capped appends

At the genuine prime **299,903**, use maximum future half-gap 64 and retain the exact original binary right-edge suffix starting at depth 8. The [191-step schedule](https://github.com/eliottcassidy2000/math/blob/6701e39081eb720d2c4615b007b9a48171f8c4ef/research/riemann-gilbreath-multistage-parity-reserve-191-appends.md) restricted intermediate syndrome codimension. The [linear-period Pascal minimizer](https://github.com/eliottcassidy2000/abstract-structures/blob/45029df2b68d88129234201d866407a0dd70194f/abstract-concepts/gilbreath-nondyadic-ordered-pulse-reserve-min-plus.md) removes that restriction. Together they yield **248**, and make that number optimal for the specific multistage *pulse-threshold* certificate, not the actual integer dynamics.

## The complete scheduling state is the earliest depth

Let (N=25,979) be the original suffix length at this anchor, indexing depth from its start. After (s) appends the retained parity family is exactly the solutions of (Delta^s y=B) on a tape of length (N+s). Let (m_s(a,b)) be the minimum number of ones in ([a,b)) over that family. A transition appending (k) more edges from depth (a) is certified by any (b\le N+s) with
```
m_s(a,b) > 62·2^floor(log2 k) + (k−1)(k+2)/2 = price(k).
```
The inequality makes the next (k) edges binary at common depth (b), and binary staircase closure takes each to its own apex. This preserves the first-hit claims in order.

For fixed (s), earlier (a) is at least as good for every future transition: enlarging an interval can only increase its minimum weight. The feasible phased parity family is the same independently of the earlier certificate schedule. Therefore a single **earliest** depth entry per (s) dominates every other feasible entry. For every (k) tested at that state, binary search the earliest qualifying (b). Process states in increasing (s).

There is an a priori finite test range. For cap 64, `price(k) ≥ 31k` because the largest dyadic power no greater than (k) is at least (k/2). A pulse-minimum is at most the number of consumed depths. Along a schedule ending at total (r>0), these lengths telescope and the final depth is at most (N+r); hence (30r<N). This supplies a finite bound for the search over **all** intermediate counts and batch sizes. The algorithm visits 249 reachable totals (including zero), and the highest is 248.

## Exact certificate

The 18 batches are `7,15,15,1` followed by fourteen batches of 15. Their successive cutoffs and guaranteed counts, relative to the original suffix start, are:

```
7	7	559	276	275
15	22	1862	616	615
15	37	3198	616	615
1	38	3380	63	62
15	53	4835	616	615
15	68	6271	616	615
15	83	7753	616	615
15	98	9273	616	615
15	113	10820	616	615
15	128	12393	616	615
15	143	13985	616	615
15	158	15675	616	615
15	173	17374	616	615
15	188	19025	616	615
15	203	20781	616	615
15	218	22521	616	615
15	233	24303	616	615
15	248	26118	616	615
```
Columns: batch size, cumulative count, cooling depth, guaranteed pulses, required strict threshold. The cap is on hypothetical append half-gaps, not on actual future prime gaps. This is not an indefinite renewal theorem.

## Implementation outline with integer replay

Obtain (B) from the [original prime checkpoint replay](https://github.com/eliottcassidy2000/abstract-structures/blob/42775245446f16504d6c437736c22f51982e1e0c/abstract-concepts/gilbreath-shared-binary-suffix-many-capped-appends.md), keeping just the binary suffix. For (m_s(a,b)), take the stream of one particular (s)-fold binary integration of (B); form the parity-period costs using only indices in ([a,b)), then use the previously proved `minimum` recursion. The following reference version is deliberately simple; for speed, store cumulative counts per residue class before evaluating intervals.

```js
function run(B, minimum) {
 const N=B.length,limit=Math.floor(N/30)+1;
 const price=k=>62*2**Math.floor(Math.log2(k))+(k-1)*(k+2)/2;
 const t=new Int32Array(limit+1).fill(-1), from=t.slice();
 t[0]=0;
 for(let s=0;s<=limit;s++){
  const a=t[s]; if(a<0)continue;
  let L=1;while(L<s)L*=2;
  let y=B;
  for(let h=1;h<=s;h*=2)if(h&s){
   const z=new Uint8Array(y.length+h);
   for(let j=0;j<y.length;j++)z[j+h]=z[j]^y[j];
   y=z;
  }
  const S=new Uint32Array(y.length+L);
  for(let j=0;j<y.length;j++)S[j+L]=S[j]+y[j];
  const cache=new Map();
  function weight(b){
   if(cache.has(b))return cache.get(b);
   const C=[];
   for(let i=0;i<L;i++){
    const l=a+((i-a)&(L-1)),r=b+((i-b)&(L-1));
    const z=S[r]-S[l];C.push([z,(r-l)/L-z]);
   }
   const w=minimum(C,s);cache.set(b,w);return w;
  }
  const total=weight(y.length);
  for(let k=1;s+k<=limit&&price(k)<total;k++){
   let l=a,h=t[s+k]<0?y.length:t[s+k]-1;
   if(h<=l||weight(h)<=price(k))continue;
   while(h-l>1){let m=(h+l)>>1;if(weight(m)>price(k))h=m;else l=m;}
   t[s+k]=h;from[s+k]=s;
  }
 }
 let k=limit;while(t[k]<0)k--;
 const max=k, path=[];while(k){path.push([k-from[k],k,t[k]]);k=from[k];}
 return [max,path.reverse()];
}
```
The path data above were independently checked by explicit XOR integration followed by fresh interval folding at all 18 cutoffs, rather than trusting the optimizer's cache.
