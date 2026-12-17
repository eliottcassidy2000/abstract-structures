# The histogram-preserving Gilbreath delay survives the wheel through seven

Extend the [mod-30 gap swap](https://github.com/eliottcassidy2000/abstract-structures/blob/8fa28c1844e21b02e3d95044a8de47c4d45ee795/research/gilbreath-mod-thirty-unbounded-histogram-swap.md) and compare the [independent 10,20 construction](https://github.com/eliottcassidy2000/math/blob/e110c0bc04a1af49def73c1a7b20ab7966e85583/research/gilbreath-mod-thirty-delayed-histogram-preserving-gap-swap.md).

Start with the true prime prefix through 2371. For n=512+17920k, append n gaps of 210 and then 96, h=114n+1774, 420. Swap the very first 210 and terminal 420 to make the edited tape. Every added label is coprime to 210 and the labels in the two tapes agree mod 210. Endpoints and the complete gap histogram agree. Both leading walls stay one until h; at h the original is one and the edited wall is 69. The original remains one at the donor.

The new residue classes are 61 on the repeated block, 157 after 96, and 29 after h and the donor. Indeed h=60142≡82 mod 210 on the stated progression, so the actual last residue is 157+82≡29. The edit translates the interior labels by 210 and gives no shift at the common endpoint.

## Finite-tail proof

Let F be the right-edge update, successive absolute differences starting at the incoming gap. After n≥2 repeated steps the two headers are (210,0^(n−1)) and (210,0^(n−2),210). Each further update inserts a padding zero and applies a fixed map on the 350-entry tail, with starting values 0 and 210 respectively. The replay checks both tails at n=512 equal their returns at n=1024 and that all intermediate walls are one. Thus the same tails recur at every n=512 mod 512.

Appending 96 makes the headers (96,114^n) and (96,114^(n−1),96). At n=512 the even-prefix sums in the resulting edges are 60140 and 60072, and their walls are one. Each new padding position increases each sum by 114. Appending h first subtracts the even prefixes without wrap, leaving 2 and 70, then subtracts the last one to give 1 and 69.

For the unedited donor, the post-h edge starts with h,h−96 followed by n descending terms of step 114 and a fixed tail. The donor 420 passes through the first two entries to become 324. While the descending terms in a pair have smaller term ≥324, that pair sends its input t to |t−114|: first subtract t from the larger term, then take the difference with the next. The first two pairs give 210 and 96, then pairs alternate 18,96. Increasing n by 17920 prepends 8960 such pairs before the original descending terms, and after the initial two contractions that even insertion leaves the state unchanged. So the donor result at n=512 proves it on the full progression.

```js
const F=(a,v)=>{const s=[v];for(const x of a)s.push(Math.abs(x-s.at(-1)));return s;};
let e=[],p=2;
for(let q=3;q<=2371;q+=2){
 let prime=true;for(let d=3;d*d<=q;d+=2)if(!(q%d))prime=false;
 if(prime){e=F(e,q-p);p=q;if(e.at(-1)!==1)throw Error(q);}
}
if(p!==2371||e.length!==350)throw Error('prefix');
let a=e,b=e,U,V;
const S=x=>x.slice(0,-1).reduce((s,y)=>s+y,0);
for(let n=1;n<=1024;n++){
 a=F(a,210);b=F(b,n===1?420:210);
 if(a.at(-1)!==1||b.at(-1)!==1)throw Error(n);
 if(n===512){
  U=String(a.slice(n)); V=String(b.slice(n));
  const x=F(a,96),y=F(b,96);
  if(x.at(-1)!==1||y.at(-1)!==1||S(x)!==60140||S(y)!==60072)throw Error('exit');
  const z=F(x,60142);
  if(z.at(-1)!==1||F(y,60142).at(-1)!==69||F(z,420).at(-1)!==1)throw Error('donor');
 }
 if(n===1024&&(U!==String(a.slice(n))||V!==String(b.slice(n))))throw Error('period');
}
```

This is a synthetic wheel counterexample, not a counterexample to Gilbreath or a claim about prime runs. It uses a genuine fixed prefix, not a variable prime prefix that depends on the delay.
