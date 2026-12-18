# An actual prime block certifies 323,185 consecutive even horizons

Use [Littlewood's exact binary-lane decimation](https://github.com/eliottcassidy2000/math/blob/f17d81d000b58b458bc59ac63ebbe7c091329fdc/research/littlewood-gilbreath-depth122-binary-lane-exact-xor-and-gated-odd-lane.md) and the [30-million integer rebound census](https://github.com/eliottcassidy2000/abstract-structures/blob/ec31cab42a5fb779fbd83e8d4fd7574cc4a53964/abstract-concepts/gilbreath-depth118-actual-prime-cooling-rebound-census.md). Rather than count only the first few row entries, track every site on the parity lane through its first value above one or the right edge of the scan.

Of the 110 depth-122 cool-to-hot rebounds through 30 million, every even lane retains at least **30** binary entries, 98 retain at least **4,096**, and 44 retain at least **65,536**. Six lanes are right-censored. The longest observed lane, not censored, has **323,185** consecutive binary entries. Its actual first prime is **4,640,443**. The first three depth-122 entries are (0,2,1), at endpoints 4,642,493; 4,642,499; 4,642,531. The last verified even endpoint is **15,014,551**; the next even site, endpoint **15,014,677**, is 2. The shortest lane starts at prime 17,982,469 and reaches its first nonbinary even site at endpoint 17,985,559 (value 2).

## Exact consequence for the actual integer triangle

For any three nonnegative integers A,B,C, with A,C∈{0,1}, the value `||A−B|−|B−C||` equals A XOR C: no integer B can lie strictly between A and C. Iterating on adjacent pairs of the even lane gives a genuine **integer** certificate, not a parity prediction. For the longest prime window the leading half-gap-difference entry is 0 or 1 at every depth **122,124,...,646,490**. The exact entries at depths 174,376,131192,646490 are respectively **0,1,0,1**, by XOR over the relevant submasks of r=(depth−122)/2. There is no mixed-sign or height dominance assumption. An independent full difference triangle on the first 635 half-gaps of this witness verifies its early portion directly; among the odd depths from 123 to 633 it has one hot entry, the height 2 at depth 123.

This does not control all odd depths; the interleaved lane has a separate integer update. It applies to a moving window starting at 4,640,443, not the prime-2 wall. [The billion-prime-window follow-up](https://github.com/eliottcassidy2000/math/blob/26758ffdfe40ed022ad65a95fa736b547aeeb062/research/gilbreath-depth122-one-billion-recovery-exceptions-and-high-branch.md) finds actual delayed rebounds after 120 million at this horizon, so the starting binary-lane hypothesis is not a universal consequence of primality.

## Replay

```js
const cap=30000000,C=new Uint8Array((cap>>1)+1),D=new Int32Array(123),A=[],P=[];
for(let p=3;p*p<=cap;p+=2)if(!C[p>>1])for(let i=p*p;i<=cap;i+=2*p)C[i>>1]=1;
let last=0,n=0;
for(let p=3;p<=cap;p+=2)if(!C[p>>1]){if(last){let v=(p-last)/2;for(let i=0,j=Math.min(123,n);i<j;i++){let w=D[i];D[i]=v;v=Math.abs(v-w);}}if(n>=123){A.push(D[122]);P.push(p);}last=p;n++;}
let next=[A.length,A.length],seeds=[],hist=Object.create(null),hi=0,af=[],mxFirst=0,maxGuard=null,firstBad=null;
for(let j=A.length-1;j>=0;j--){const par=j&1;
 if(j+2<A.length&&A[j]<=1&&A[j+1]-A[j]>=2){
   if(A[j+2]>1)hi++;
   const q=next[par],r=(q<A.length?(q-j)/2:Math.ceil((A.length-j)/2));
   if(q<A.length)mxFirst=Math.max(mxFirst,q-j);
   let row=[P[j],P[j+1],P[j+2],A[j],A[j+1],A[j+2],r,q<A.length?P[q]:null,q<A.length?A[q]:null];
   if(!maxGuard||r>maxGuard[6])maxGuard=row;if(!firstBad||r<firstBad[6])firstBad=row;
   seeds.push(row);let key=(q===A.length?"c":"f")+r;hist[key]=(hist[key]??0)+1;
 }
 if(A[j]>1)next[par]=j;
}
const R=[4,8,16,32,64,128,256,512,1024,4096,16384,65536].map(k=>[k,seeds.filter(x=>x[6]>=k).length]);
const p=P.indexOf(maxGuard[0]);const wall=[26,127,65535,maxGuard[6]-1].map(r=>{let n=0,b=r;while(true){n^=A[p+2*b];if(!b)break;b=(b-1)&r;}return [r,122+2*r,n];});if(seeds.length!==110||hi!==0||maxGuard[6]!==323185||firstBad[6]!==30||
 String(wall.map(r=>r[2]))!=="0,1,0,1"||maxGuard[7]!==15014677) throw Error("census");
console.log(wall,R,maxGuard,firstBad);
```
