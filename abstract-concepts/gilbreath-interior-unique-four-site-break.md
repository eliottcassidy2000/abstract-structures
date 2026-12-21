# The all-sites interior fixture has one lethal four-erasure set

This gives a uniqueness addendum to [the 42-site three-loss certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/a1fa18f03e980f882904379f8207998a5ea73392/abstract-concepts/gilbreath-interior-three-erasures-42-sites-and-absolute-four-cut.md) and the independent [three-cut derivation](https://github.com/eliottcassidy2000/math/blob/785078740be379696eee2c52b7f8c1b3d280f5c1/research/hardy-gilbreath-interior-erasure-three-cut-obstruction.md).

With every interior site supplied, and all the positive divisors at each, the only four-site loss that admits any opposite-apex tape is **{435591,435643,435735,435737}**. It admits exactly one opposite-apex tape, at panel 435817, changing the hot normalized apex from 2 to 6. This statement concerns the planted transcript and the specified finite panelwise model.

For each unresolved panel, the minimum count of individual vetoes over all wrong tapes, before counting *any* pair conflicts, is:
```
185797 60 1
361213 22 1
407401 28 1
435817 4 1
435859 5 1
790529 19 1
1053617 15 1
1240559 45 1
1302017 6 1
1446761 36 1
```
Columns are end label, min veto count, number of wrong tapes attaining that count. The sole tape at four vetoes has no pair conflict once its four vetoes are erased. Every other tape has at least five individual vetoes, so cannot survive four losses regardless of how many simultaneous conflicts disappear.

For exact replay, start with the helpers and inputs of the [one-erasure replay](https://github.com/eliottcassidy2000/math/blob/a280a4063f9d06ec98b4745fbea7f3da12324ba5/research/hardy-gilbreath-interior-gap-marks-one-erasure.md) through extra, before the definition of n. Append:
```js
const result=G.map((g,a)=>{
 const L=O[a], q=g.C.length,
 W=L.map(z=>variant({...z,idx:{[a]:z.i}},[a],z.qs));
 const D=Array.from({length:q},(_,i)=>W.filter(w=>w.mask&(1n<<BigInt(i))).length);
 const m=Math.min(...D);
 if(m===4){
  const i=D.indexOf(4),b=1n<<BigInt(i), d=L.filter((z,j)=>W[j].mask&b).map(z=>z.x);
  if(String(d)!=="435591,435643,435735,435737")throw Error("wrong unique cut");
  const V=W.filter(z=>!(z.mask&b));
  for(let j=0;j<V.length;j++)for(let k=j+1;k<V.length;k++)if(extra(V[j],V[k])&b)throw Error("CRT conflict on retained sites");
 }
 return [g.p,m,D.filter(x=>x===m).length];
});
if(String(result)!==String([[185797,60,1],[361213,22,1],[407401,28,1],[435817,4,1],[435859,5,1],[790529,19,1],[1053617,15,1],[1240559,45,1],[1302017,6,1],[1446761,36,1]]))throw Error("wrong census");
```
