# A delayed histogram swap survives the wheel through eleven

Extend the [mod-210 construction](https://github.com/eliottcassidy2000/abstract-structures/blob/7a126c8c48c10244f95b890d642d8189488511da/research/gilbreath-mod-210-unbounded-histogram-swap.md). Keep the true prime prefix through 31469. Append n gaps of 2310, then 852, h=1458n+40824, and donor 4620, where n=8192+3153920k for k≥0. In the edited tape swap the first 2310 and final 4620. Every new label avoids 2,3,5,7,11; the residues on the long block, after 852, and after h (also the donor) are respectively 1439,2291,461 mod 2310. Both endpoints and the whole integer gap histogram are unchanged. Both walls stay one through 852. At h they read **1 and 579**, and the unedited wall is also one at the donor.

## Exact induction from the fixed tails

Write D(T,v) for the sequence of successive absolute differences starting at v and taking entries of T in order, without recording v itself; F(T,v) also records the initial v. At n≥2 the two edge headers are (2310,0^(n−1)) and (2310,0^(n−2),2310), and the respective 3385-entry tails evolve under D(T,0) and D(T,2310). This follows by folding the next 2310 through the header. The finite replay checks that both walls are one throughout the first 8192 steps and the subsequent 8192-step cycle, which returns both tails exactly. Then all tested tails repeat for arbitrary n≡0 mod8192, including the stated progression.

Append 852. The new headers are (852,1458^n) and (852,1458^(n−1),852), so the sums excluding the final one each increase by 1458 per added position at unchanged phase. At n=8192 those sums are h−2 and h−580. Thus appending h subtracts without a sign reversal up to the final entry, giving 1 and 579. The residue progression holds since 3153920=8192*385 and gcd(1458,2310)=6.

At the donor the unedited edge starts h,h−852, then n entries decreasing by 1458, then an unchanged tail. Feeding 4620 through the first two entries leaves 3768. For a pair of high enough descending entries, the resulting action is t↦|t−1458|. The first two pairs take 3768 to 2310 then 852; the remaining high pairs alternate 606 and 852. Enlarging n by the specified increment inserts an even number of pairs before the original descending block. The count of high pairs has unchanged parity and the fixed low tail is entered in exactly the same state, so the donor check at n=8192 works for the full progression.

```js
const D=(a,v)=>{const s=[];for(const x of a)s.push(v=Math.abs(x-v));return s;};
const F=(a,v)=>[v,...D(a,v)];
let e=[],p=2;
const ceiling=31469, sieve=new Uint8Array(ceiling+1).fill(1);
for(let d=2;d*d<=ceiling;d++)if(sieve[d])for(let j=d*d;j<=ceiling;j+=d)sieve[j]=0;
for(let q=3;q<=ceiling;q+=2)if(sieve[q]){
 e=F(e,q-p);p=q;if(e.at(-1)!==1)throw Error(q);
}
if(p!==31469||e.length!==3385||F(e,2310).at(-1)!==1||F(e,4620).at(-1)!==1)throw Error('base');
let x=F(F(e,2310),2310).slice(2),y=F(F(e,4620),2310).slice(2),u,v;
const S=a=>a.slice(0,-1).reduce((s,t)=>s+t,0);
for(let n=2;n<=16384;n++){
 if(x.at(-1)!==1||y.at(-1)!==1)throw Error(n);
 if(n===8192){
   u=String(x);v=String(y);
   const a=[852,...Array(n).fill(1458),...D(x,1458)];
   const b=[852,...Array(n-1).fill(1458),852,...D(y,852)];
   const h=1458*n+40824,z=F(a,h);
   if(a.at(-1)!==1||b.at(-1)!==1||S(a)!==h-2||S(b)!==h-580)throw Error('sums');
   if(z.at(-1)!==1||D(b,h).at(-1)!==579||D(z,4620).at(-1)!==1)throw Error('spill');
 }
 if(n===16384&&(String(x)!==u||String(y)!==v))throw Error('cycle');
 x=D(x,0);y=D(y,2310);
}
```

Only the prefix is guaranteed prime. This does not establish unbounded delay on consecutive primes, for every finite wheel, or beyond this named pair of tapes. The constructive point is that each proposed finite wheel must be tested against the integer tail, not only against the residues or histogram of the input.
