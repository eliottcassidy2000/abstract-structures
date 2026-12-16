# Named head order and the first safe wheel multiple

[Proof and head-order replay](https://github.com/eliottcassidy2000/math/blob/4125f7cea437385a6a58f508c22af38669a17e7c/research/gilbreath-shift-primorial-first-two-multiples.md) extends the [named-hole fringe test](https://github.com/eliottcassidy2000/abstract-structures/blob/0a0ed83fbe5fe97a4f97eaeb295e9da068359ba5/abstract-concepts/named-tail-holes-rational-fringe.md). Keep the head-slot address and missing tail-residue index. Shuffling the same deficits can remove every large-prime two-hole obstruction. Like [marked matrix halves](../concepts/marked-binary-matrix-halves/README.md), equal unmarked inventories do not imply equal tests along a seam.

**A second invariant.** Among the 180 orders of deficits 35,35,33,26,18,18, 132 have a last-hole list that cannot reject both the base step and its double. The other 48 can reject both, but no order can reject the base, double and triple together. This is a free-base test, not a claim that the actual primorial ever has a problematic residue.

| Number of two-hole exceptions | First two multiples suffice | Three sometimes needed |
|---:|---:|---:|
|0|72|24|
|1|56|16|
|2|4|8|

For instance deficits 18,18,26,35,35,33 give −35/2 and −35 at the fourth and fifth slots. They reject the first two multiples of base −35/2. The census holds modulo every prime above 1050: in comparing a rational list with its half or third, each numerator is at most 35 in absolute value, and each denominator is at most 15, so a nonzero cross difference has absolute value at most 1050.

```js
const tally={};
function gcd(a,b){return b?gcd(b,a%b):a}
function list(c,s,k=1){return new Set(c.flatMap((x,i)=>{
 const d=(i-6+s)*k;
 if(!d)return [];
 const g=gcd(x,Math.abs(d));
 return [(d<0?-1:1)*x/g+"/"+Math.abs(d)/g]
}))}
function go(c,t){
 if(!t.length){
  const B=[...list(c,1)], R=list(c,2), H=list(c,1,2), Q=list(c,1,3);
  const pair=B.filter(x=>H.has(x));
  if(pair.some(x=>Q.has(x)))throw Error("three");
  const key=B.filter(x=>R.has(x)).length+","+(pair.length?3:2);
  tally[key]=(tally[key]??0)+1;return;
 }
 t.forEach((v,i)=>{if(i===0||v!==t[i-1])go([...c,v],t.filter((_,j)=>j!==i))});
}
go([],[18,18,26,33,35,35]);
if(["0,2","0,3","1,2","1,3","2,2","2,3"].map(k=>tally[k]).join()!=="72,24,56,16,4,8")
 throw Error("census");
```
