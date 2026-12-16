# Rule 30's intrinsic peel tolerates every fresh bit but one per row

Fix the bare two-wing tournament through time six. At each later time s add the ordinary outer pair, leave each wing and the arcs to vertex 0 transitive in signed order, and fix just one new cross arc:
```
−s → +4.
```
Assign **all other new cross arcs arbitrarily and independently**. The unlabeled tournament still finds the physical center and peels at every time: take the first vertex whose two neighborhoods are transitive, then order the two recovered wings. This yields exactly **2^((t−6)(t+5)) distinct ordinary tournament isomorphism classes** at depth t≥6 within this family, all with identifiable histories. One fixed bit per added row is sharp for this decoder in the independent-bit model.

## Why the collar works

The [all-time intrinsic center argument](https://github.com/eliottcassidy2000/math/blob/a1d26a5ce7f03916fe001705ca059e1a88520c99/research/rule30-two-wing-all-time-rigidity-intrinsic-peeling.md) uses the old directed triangle (−3,0,+4). Every new −s beats its two nonpositive members by the wing order and its positive member by the sole pinned arc. Thus no new negative vertex can have a transitive out-neighborhood. The same triangle excludes −5 and −6 in the seed; the old small negative vertices −1,…,−4 keep their fixed in-neighborhood triangles in the seed. Consequently all vertices with both neighborhoods transitive lie in the nonnegative wing, and 0 is their unique source. Both neighborhoods of 0 are entirely within individual wings and always transitive. Their orders recover every signed label, so distinct cross-bit assignments cannot be isomorphic, and every earlier restriction is read on the recovered labels.

Row s installs 2s−1 cross arcs between the two nonzero wings. One pin leaves 2s−2 independent bits. Summing from s=7 through t gives (t−6)(t+5). The true Rule 30 trajectory is one member: its bit at left offset four stays one from time four.

## Why zero pins cannot suffice

Consider the birth time s of −s. Unless at least one of its arcs toward positive vertices is pinned **out of −s**, independent choices can make all positives beat −s. Since −s is then the leftmost vertex, its in-neighborhood is exactly the positive wing and its out-neighborhood is exactly the other negatives and 0. Both are transitive, and −s beats 0. Hence 0 is not first in the qualifying set. A prescription that must work for **every** assignment at **every** time must pay this one pin at each birth, and our collar attains that. This lower bound is for this intrinsic decoder and free-bit faces; it does not say another recognition procedure cannot use an entirely different invariant.

### Small exhaustive replay

Check all 2^12 permitted row-seven extensions, and contrast one zero-pin completion that spoofs the center.

```js
const R=[[1]];
for(let t=1;t<=6;t++){const a=R.at(-1);R.push(Array.from({length:2*t+1},(_,i)=>(a[i-2]||0)^((a[i-1]||0)|(a[i]||0))));}
const V=Array.from({length:15},(_,i)=>i-7),F=[];
for(let a=1;a<=7;a++)for(let b=1;b<=7;b++)if(Math.max(a,b)===7&&(a!==7||b!==4))F.push([a,b]);
const I=new Map(F.map(([a,b],i)=>[a+","+b,i]));
function test(mask,spoof=false){
 const A=(a,b)=>{
  if(a===b)return 0;if(a>b)return 1-A(b,a);if(a>=0||b<=0)return 1;
  const t=Math.max(-a,b);if(t<7)return R[t][t+a+b];
  if(spoof&&a===-7)return 0;
  if(a===-7&&b===4)return 1;
  return (mask>>I.get((-a)+","+b))&1;
 };
 const tr=X=>{
  const S=new Set(X.map(a=>X.reduce((s,b)=>s+A(a,b),0)));
  return S.size===X.length;
 };
 const C=V.filter(x=>tr(V.filter(y=>A(x,y)))&&tr(V.filter(y=>A(y,x))));
 return C.filter(x=>C.every(y=>x===y||A(x,y)));
}
if(F.length!==12)throw Error('dimensions');
for(let m=0;m<1<<F.length;m++)if(String(test(m))!=='0')throw Error('spoofed pinned center');
if(test(0,true).includes(0))throw Error('unpinned lower witness');
```

This is a robust structural model of finite Rule 30 geometry, not a statement about the cellular automaton's center-bit dynamics or the earlier score-only deletion test.
