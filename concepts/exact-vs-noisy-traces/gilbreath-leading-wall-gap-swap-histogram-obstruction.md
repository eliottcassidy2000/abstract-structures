# A delayed leading-wall break with both residues and the full gap histogram fixed

The [single edited gap](https://github.com/eliottcassidy2000/abstract-structures/blob/56e3ea10b3e495e931cb021229639f480dc6f59d/concepts/exact-vs-noisy-traces/gilbreath-leading-wall-delayed-mod4-preserving-gap-shock.md) changed the histogram. Instead swap the actual prime gaps 31→37 (length 6) and 523→541 (length 18). This adds 12 to labels from 37 through 523 and leaves all others fixed. Every label has the original residue mod 4, the two endpoints agree, and the multiset of **full integer gaps** is exactly unchanged. The leading wall still rises from 1 at labels 49 and 53 to 3 at 55, where the cap is 44 but driver 8 has suffix budget 6. This is an increasing synthetic tape, not a sequence of consecutive primes.

Through the prime 997, there are 4,550 nontrivial two-gap swaps of gaps of equal residue mod 4, holding 2 and 3 fixed (the first eligible gap starts at 5). Exactly 152 fail the leading wall by 997, and precisely one has a delayed *first* failure: the example above. Of the first failures, 59,51,32,10 have initial increases respectively 4,8,12,16. None has an initial decrease in this finite range. The two exchanged gaps in the closest failing pair are six gap addresses apart: the unique closest is 5→7 swapped with 23→29. In particular all 62 eligible adjacent swaps preserve the wall across this prefix.

This adds an exact histogram-preserving obstruction to the [paired interior shock](https://github.com/eliottcassidy2000/math/blob/8d43141983c8f54a3b15d35e395b7fd5676a0068/research/heraclitus-gilbreath-equal-paired-shocks-integer-zero-rays.md) and [two-omission leading wall](https://github.com/eliottcassidy2000/math/blob/652f2863102277ee2542afd37fc52eabed34a6f7/research/gilbreath-leading-wall-one-omission-census-and-two-omission-reset.md). Both local ordered gap controls and the prime arithmetic remain substantial: conserving all amplitudes without conserving their order is not enough. A future proof could use order information, primality, or another constraint that this synthetic tape does not preserve.

~~~js
const P=[];for(let n=2;n<=997;n++)if(P.every(p=>n%p))P.push(n);
const G=P.slice(1).map((x,j)=>x-P[j]),a=new Int32Array(P.length),r=a.slice(),cache=[];
function add(B,i,x){for(let k=0;k<i;k++){let y=B[k];B[k]=x;x=Math.abs(x-y);}return B[i]=x;}
for(let i=0;i<P.length;i++){add(r,i,P[i]);cache[i]=r.slice();}
let total=0,adj=0,h={},del=[],near=[];
for(let i=2;i<G.length;i++)for(let j=i+1;j<G.length;j++){
 let t=G[j]-G[i];if(!t||t%4)continue;total++;if(j-i===1)adj++;a.set(cache[i]);
 for(let k=i+1;k<P.length;k++){
  let wall=add(a,k,P[k]+(k<=j?t:0));if(wall===1)continue;
  h[t]=(h[t]||0)+1;
  if(k>i+1)del.push([P[i],P[j],P[k],wall]);
  if(j-i<=6)near.push([P[i],P[j],j-i]);
  break;
 }
}
if(total!==4550||adj!==62||JSON.stringify(h)!=='{"4":59,"8":51,"12":32,"16":10}'||
   String(del)!=="31,523,43,3"||String(near)!=="5,23,6")throw Error("swap census");
~~~
