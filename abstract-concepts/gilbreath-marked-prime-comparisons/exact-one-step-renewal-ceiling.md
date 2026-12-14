# Exact one-step renewal ceiling at the rank-131072 anchor

This sharpens the [one-step sufficient ceiling 32706](https://github.com/eliottcassidy2000/math/commit/430350728d4b5e52539ea533ff5c7a8854868b06). From this actual prime anchor the new normalized antidiagonal is complete **if and only if the appended gap is at most 65611**. The result holds for every nonnegative integer appended gap, not just actual subsequent primes. It makes no assertion about indefinitely repeated renewal.

## General two-budget lemma

Let w be an old antidiagonal with a prefix of total A followed by a binary tail with B ones. If B≥5A, appending x≥0 yields a complete new antidiagonal precisely when x≤A+B+1. Use the ordered completeness criterion from [§2.1](https://arxiv.org/html/2612.17568v1#S2.SS1): an entry is paid if it is at most 1 plus the sum of all subsequent entries.

The new antidiagonal is the list of successive heights y₀=x, y_(j+1)=|y_j−w_j|. Write z for the height as the old binary tail begins. If x≥A, the prefix folds merely translate, so z=x−A. If x<A, all prefix heights stay at most A since every fold has center in [0,A]. Thus x≤A+B+1 gives z≤B+1. The final height is binary, since every tail one subtracts one whenever the moving height is above one. At every position of the new tail, height either is binary already, or decreases at most one on the next step, so the next height alone pays it. If x>A+B+1 all folds instead translate and the new final height is ≥2, violating completeness.

It remains to pay new heights before the tail. Any such height is at most z+A by the bound of w_j on the absolute change at each prefix fold. If z≥A, then the first two new heights at the tail are z and a value at least z−1, supplying at least z+A−1. If z<A, at most max(z−1,0) old ones cool it to binary and the remaining ones toggle the height. They yield at least floor((B−max(z−1,0))/2) new ones, at least 2A under B≥5A, enough to pay every prefix height. If the tail has no positions then B≥5A forces A=B=0, and the statement is immediate. In this argument large incoming heights supply their own paying area before cooling; only small incoming heights need the surviving binary pulses.

## Replay at the actual anchor

Rank 131072 ends at 1742563. The existing [row-110 cap](https://github.com/eliottcassidy2000/abstract-structures/commit/664dadfc8a85f806efbe4975585397264fa63c4f) makes the remaining antidiagonal a reversed binary Pascal transform. Sum of the first 110 heights is A=97; the rest has B=65513 ones. Therefore A+B+1=65611.

```js
const N=131072,L=1800000,s=new Uint8Array((L>>1)+1),p=[];
for(let x=3;x*x<=L;x+=2)if(!s[x>>1])for(let j=x*x;j<=L;j+=2*x)s[j>>1]=1;
for(let x=3;x<=L&&p.length<=N;x+=2)if(!s[x>>1])p.push(x);
let r=Uint16Array.from({length:N},(_,i)=>(p[i+1]-p[i])/2-1);let A=0,B=0,D=0;
for(let depth=0;depth<N;depth++){
 const w=r.at(-1);D=Math.max(w,D);if(depth<110)A+=w;else {if(w>1)throw Error("cap");B+=w;}
 if(depth>=110){
   // Once the row is binary, the remaining right antidiagonal is its reversed Pascal transform.
   const b=Uint8Array.from(r).reverse();for(let k=1;k<b.length;k*=2)for(let i=k;i<b.length;i++)if(i&k)b[i]^=b[i^k];
   B=b.reduce((u,v)=>u+v,0);break;
 }
 for(let i=0;i+1<r.length;i++)r[i]=Math.abs(r[i]-r[i+1]);r=r.subarray(0,r.length-1);
}
if([p[N],A,B].join()!=="1742563,97,65513")throw Error("anchor");
```
