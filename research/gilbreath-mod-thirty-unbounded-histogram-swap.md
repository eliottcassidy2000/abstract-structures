# A histogram-preserving Gilbreath shock survives the wheel through five

This extends the [mod-six delayed gap swap](https://github.com/eliottcassidy2000/math/blob/94acf900ae642912249301e892bdaaac7dbe1054/research/gilbreath-mod-six-wheel-delayed-single-gap-swap.md). Use the true prime prefix through 127. For n=32+480k, k≥0, append n copies of gap 30, then gaps 4, h=26n+56, and donor gap 60. In the edited word swap the very first 30 with the terminal 60. The endpoints, gap histogram and every label modulo 30 are identical. Every new label is coprime to 30. **Both leading walls stay one until the h-append, where the original has one and the edit has 23.** The original remains one on the terminal donor as well.

The labels in the repeated block have residue 7, then the gap 4 gives residue 11. The label after h is 187+26n (mod 30), which is 29 on the stated progression; the donor preserves that class.

## Exact fixed-width proof

Write F(e,g)=(g,z_1,...,z_l) with z_j=|z_(j−1)−e_j| and z_0=g. This is the new right edge when the next gap is g. The wall is the last coordinate. Write D(e) for F(e,0) with the initial zero removed.

After the first 30 the unedited edge has header 30 and a tail of length 30. Each further 30 gives one extra padding zero and applies D to the tail. The edit after its first 60 starts with header 60 and tail length 30; its second step gives header (30,30). Each further step inserts a zero between the two thirties and applies tail map F(tail,30) with the first entry removed. Thus at n≥2 the headers are (30,0^(n−1)) and (30,0^(n−2),30), with tails of length 30. Both tails at step 32 return after 32 updates, and both walls are always one along the initial 32 steps and the 32-step cycle; the replay below checks just those finite states.

Folding gap 4 through the headers at step n produces (4,26^n) on the original and (4,26^(n−1),4) on the edit before the fixed tails. At n=32 the sums of all resulting coordinates except the last are 888 and 864, respectively; periodicity and the headers make these 26n+56 and 26n+32 at every n≡0 mod32. Both last coordinates are one. Thus feeding h through either entire even prefix performs subtraction without wrap: it reaches 0 and 24, respectively, just before folding with the final one. The new walls are 1 and 23.

For the original donor, the edge after h begins (h,h−4,26n,26(n−1),...,26) and then a fixed 30-entry tail. Folding the next 60 through the first two entries leaves 56; each consecutive pair of descending multiples whose first term is ≥78 acts as x↦|x−26| on x∈[0,56]. Two pairs move 56 to 4, and further pairs alternate 4 and 22. Increasing n by 480 inserts an even number of pairs and leaves the value entering the last fixed tail unchanged. The n=32 check therefore proves the donor claim on the whole progression.

```js
const F=(a,v)=>{const s=[v];for(const x of a)s.push(Math.abs(x-s.at(-1)));return s;};
let e=[],p=2;
for(let q=3;q<=127;q+=2){
 let prime=true;for(let d=3;d*d<=q;d+=2)if(!(q%d))prime=false;
 if(prime){e=F(e,q-p);p=q;if(e.at(-1)!==1)throw Error(q);}
}
let a=e,b=e,ta,tb;
const S=x=>x.slice(0,-1).reduce((s,y)=>s+y,0);
for(let n=1;n<=64;n++){
 a=F(a,30);b=F(b,n===1?60:30);
 if(a.at(-1)!==1||b.at(-1)!==1)throw Error(n);
 if(n===32){
  ta=String(a.slice(n));tb=String(b.slice(n));
  const x=F(a,4),y=F(b,4);
  if(x.at(-1)!==1||y.at(-1)!==1||S(x)!==888||S(y)!==864)throw Error('sum');
  const z=F(x,888);if(z.at(-1)!==1||F(y,888).at(-1)!==23||F(z,60).at(-1)!==1)throw Error('spill');
 }
 if(n===64&&(ta!==String(a.slice(n))||tb!==String(b.slice(n))))throw Error('period');
}
```

The new labels are synthetic wheel survivors, not assumed prime; for example the unedited first appended number is 157 and the second is 187=11*17. This rules out delay bounds from the wheel through five plus endpoints and the unordered full gap histogram, not from larger wheels or genuine consecutiveness.
