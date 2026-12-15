# The last lift of a split pivot is a rank-metric cover

In the [higher-rank pivot clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9533e1ba361f88dbe93165f45e9c03c7e0452878/notes/project11-higher-rank-smith-slope-speed-and-rank-cover.md), loss at most one forces agreement on the old prefix. Over a fixed prefix, the last lift is a graph matrix and loss is the rank of its difference from the target graph. That is not the ordinary Hamming model on the entries.

For binary 2-by-2 graph matrices the radius-one cover number is three. **Exactly 240 unordered triples of centers attain it.** The pairwise-rank types are:
```
type   covers   does not cover
111      96           0
112       0         288
122     144           0
222       0          32
```
The entries come from the 560 unordered triples of the 16 matrices. In particular two substitutions of rank one cannot be treated as two independently replaceable directions: the third pair rank matters. At depth h≥2, the exact number of minimum banks *as residue quotients modulo π^h* is 240^(35·16^(h−2)), since the old prefix fibers are disjoint for loss≤1 and each has that census. No finite count is asserted for different higher integral lifts of the same bank. This only prices the marked dates in the clock.

```js
const M=Array.from({length:16},(_,i)=>i);
const rk=x=>{const a=x&3,b=x>>2;return !x?0:a&&b&&a!==b?2:1;};
const S=new Map;
for(let x=0;x<16;x++)for(let y=x+1;y<16;y++)for(let z=y+1;z<16;z++){
 const t=[rk(x^y),rk(x^z),rk(y^z)].sort().join("");
 const pass=M.every(w=>Math.min(rk(w^x),rk(w^y),rk(w^z))<=1);
 const a=S.get(t)??[0,0];a[pass?0:1]++;S.set(t,a);
}
if(JSON.stringify([...S].sort())!=='[["111",[96,0]],["112",[0,288]],["122",[144,0]],["222",[0,32]]]')throw Error("census");
```
