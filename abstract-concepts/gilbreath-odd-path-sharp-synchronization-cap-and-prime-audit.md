# Exact synchronization budget for an odd Gilbreath path

The [cap-four reset/flip register](https://github.com/eliottcassidy2000/math/blob/1e3be3026ed599767c38558c6cf4adbc8b04086d/research/gilbreath-cap-four-reset-flip-and-extreme-extinction.md) has an all-height interval version. Follow the unique odd-parent path of an odd cell; its sibling heights are even. For odd input 1+2x and even sibling 2k, the new odd index is

    f_k(x) = max(x−k, k−x−1).

The image of an integer interval is another integer interval. Thus even an unknown high odd input can be ruled out by propagating two endpoints and checking for the singleton {0}. This ignores possible dependencies between the initial odd height and the later siblings, so it is a sufficient certificate, not a converse for realizable tapes.

## Sharp budget with a sibling cap

If each sibling is chosen in {0,2,…,2b}, b≥1, let H_s be the largest h for which some s-sibling word takes **every** x in [0,h] to zero. Put q=ceil(log₂ b). Then

    H_0=0,
    H_(s+1)=H_s+min(b,H_s+1),
    H_s=2^s−1 for s≤q, and H_s=2^q−1+b(s−q) for s≥q.

For the lower construction, prepend k=min(b,H_s+1) to a word for H_s. The first-fold image of [0,H_s+k] is exactly [0,H_s]. For the upper bound, every fold is at most two-to-one, giving h≤2^(s+1)−1. If h≥b−1, the first-fold image contains zero and has upper endpoint ≥h−b, so h≤H_s+b. If h<b−1 the latter inequality is automatic. These two bounds match the displayed construction. In particular, without a sibling cap the minimum is ceil(log₂(h+1)).

The uncapped optimum occurs in an actual difference triangle, not only in a freely driven path: if s=ceil(log₂(h+1)) and h≥1, put the unknown initial odd height at the left of the even suffix (2^s,2^(s−1),…,2). The even sibling at each step is its next term, since the absolute differences of this geometric suffix drop its first term. Successive folds bring every odd input up to 2^(s+1)−1 to 1. All suffix heights are within the original cap 2h+1.

## The shortest-prime-wall route does not get this reset for free

For each of four genuine prime prefixes, at the first row bounded by K=3,4,5,7,9 or 15, treat the ancestral odd height as unknown in [1,K]. For each later odd-head entry (including at the starting depth) before the first cap-two row, propagate that interval using its *actual* named even siblings. In these tests **not one path contracts to a singleton**. At 1,048,576 half-gaps (last prime 16,290,089), the K=15 test covers 36 head entries, 628 sibling reads and a longest path of 33 folds. Even at K=5 it covers seven entries and 50 sibling reads, with no synchronizer. Longer paths or low enough sibling caps alone therefore do not eliminate the need to read, or arithmetically constrain, an actual ancestral height. This does not disprove a coupled certificate that uses the overlapping cones, nor the [moving cap-two route](gilbreath-ternary-first-nonzero-wall-certificate.md).

```js
function audit(N,lim) {
 const C=new Uint8Array(lim>>1);
 for(let p=3;p*p<lim;p+=2)if(!C[p>>1])for(let j=p*p>>1;j<C.length;j+=p)C[j]=1;
 let a=new Uint16Array(N),i=0,last=3;
 for(let p=5;p<lim&&i<N;p+=2)if(!C[p>>1]){a[i++]=(p-last)/2;last=p;}
 if(i!==N)throw Error("sieve");
 const A=[],max=[],caps={},heads=[];let t=0;
 for(;t<N;t++){
  let v=0;for(let i=0;i<N-t;i++)v=Math.max(v,a[i]);max.push(v);
  A.push(a.slice(0,512));
  for(const K of [3,4,5,7,9,15])if(v<=K&&caps[K]===undefined)caps[K]=t;
  if(a[0]&1){let j=0;while(j<N-t&&(a[j]&1))j++;if(j>512)throw Error("head");heads.push([t,j]);}
  if(a[0]>1)throw Error("wall");
  if(v<=2)break;
  for(let i=0;i<N-t-1;i++)a[i]=Math.abs(a[i+1]-a[i]);
 }
 function fold(lo,hi,e){
  let l=e>=lo&&e<=hi?1:Math.min(Math.abs(lo-e),Math.abs(hi-e));
  return [l,Math.max(Math.abs(lo-e),Math.abs(hi-e))];
 }
 const stats={};
 for(const [K,r] of Object.entries(caps)){
  const z=stats[K]=[r,0,0,0,0,0];
  for(const [d,h] of heads)if(d>=r&&d<t)for(let j=0;j<h;j++){
   let k=j,E=[];for(let f=d-1;f>=r;f--){
    const left=A[f][k],right=A[f][k+1];
    if((left^right)%2!==1)throw Error("ancestry");
    if(left%2)E.push(right);else{E.push(left);k++;}
   }
   let u=1,v=K%2?Number(K):K-1;
   for(const e of E.slice().reverse()) [u,v]=fold(u,v,e);
   z[1]++; if(u===1&&v===1)z[2]++; if(u===v)z[3]++; z[4]+=E.length; z[5]=Math.max(z[5],E.length);
  }
 }
 return {N,last,cap2:t,stats};
}
for(const [n,x] of [[8192,100000],[65536,900000],[262144,4000000],[1048576,18000000]]){
 const r=audit(n,x);
 if(Object.values(r.stats).some(s=>s[3]))throw Error("unexpected synchronization");
 console.log(r);
}
```
