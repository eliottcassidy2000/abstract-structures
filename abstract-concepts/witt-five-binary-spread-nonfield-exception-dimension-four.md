# A non-field exception to five-seam rigidity in binary dimension four

[The field-slope five-seam result](https://github.com/eliottcassidy2000/abstract-structures/blob/13c713d60fd687e071f3f01f91ef7d5cfa3f41db/abstract-concepts/witt-five-field-seams-cross-ratio-rigidity.md) asks whether a non-field binary spread has an analogue of the F₄ subline exception. Yes: in F₂⁴×F₂⁴ take the two axes, the diagonal, and graphs of A,B whose columns are (2,4,8,5) and (13,6,2,3), encoded as low-bit-first binary integers. All five seams are pairwise transverse. Degree-≤4 scalar patches pinned at zero have dimension 5, versus the four dimensions of whole-seam shifts.

A has minimal polynomial (x²+x+1)² and is not semisimple, so this example cannot be a set of lines in any Desarguesian field spread up to binary-linear equivalence. Indeed in a field model one can send the marked three normalized seams to axes and diagonal by a field-linear change. Any further binary-linear map preserving those three seams is diag(P,P), so the other graph matrices are conjugate to field multiplications, which are semisimple.

## Complete normalized census in dimension four

Fix an ordered first triple of seams. Binary normalization sends them to axes and diagonal; the remaining graph maps A,B must be invertible, as must A+I, B+I and A+B. Conjugating A on both lanes reduces to five rational canonical types, with column representatives below. The only possible characteristic polynomials are a quartic irreducible or the square of the sole irreducible quadratic, since no eigenvalue may be 0 or 1. The latter splits into a companion type and a two-block semisimple type.

| Columns of A | Patch dimension 4 | 5 | 8 |
|---|---:|---:|---:|
| 2,4,8,3 | 1568 | 0 | 0 |
| 2,4,8,9 | 1568 | 0 | 0 |
| 2,4,8,15 | 1568 | 0 | 0 |
| 2,4,8,5 | 1568 | 16 | 0 |
| 2,3,8,12 | 1572 | 75 | 1 |

These counts are for B given the marked representative A, not orbits of unmarked seam sets. The dimension is 75 minus the rank of all degree-at-most-three probes on the 75 punctured sites, by Boolean complement duality.

```js
const tests=[];
for(let m=0;m<256;m++){
 let d=0; for(let j=0;j<8;j++)d+=(m>>j)&1;
 if(d<=3)tests.push(m);
}
const row=Array.from({length:256},(_,x)=>tests.reduce(
 (a,m,i)=>((x&m)===m?a|(1n<<BigInt(i)):a),0n));
const ev=(c,x)=>c.reduce((v,y,j)=>v^(((x>>j)&1)?y:0),0);
const good=[];
for(let k=0;k<65536;k++){
 const c=[k&15,(k>>4)&15,(k>>8)&15,(k>>12)&15];
 const v=Array.from({length:16},(_,x)=>ev(c,x));
 if(new Set(v).size===16&&new Set(v.map((y,i)=>y^i)).size===16)
  good.push([k,v]);
}
function pivot(p,R){
 while(R){const k=R.toString(2).length;
  if(!p[k]){p[k]=R;return 1;} R^=p[k];
 }return 0;
}
for(const a of [[2,4,8,3],[2,4,8,9],[2,4,8,15],[2,4,8,5],[2,3,8,12]]){
 const z=Array.from({length:16},(_,x)=>ev(a,x)),p=[];
 let base=0;for(let x=1;x<16;x++)for(const y of [x,16*x,17*x,16*x+z[x]])
  base+=pivot(p,row[y]);
 const hist={};
 for(const [k,v] of good){
  if(new Set(v.map((w,i)=>w^z[i])).size!==16)continue;
  let r=base;const pp=p.slice();
  for(let x=1;x<16;x++)r+=pivot(pp,row[16*x+v[x]]);
  const dim=75-r;hist[dim]=(hist[dim]??0)+1;
  if(a[3]===5&&k===0x326d&&dim!==5)throw Error("witness");
 }
 console.log(a,hist);
}
```

This classifies the possible patch dimensions for five transverse seams in the named dimension, not higher binary dimensions or integral descent.
