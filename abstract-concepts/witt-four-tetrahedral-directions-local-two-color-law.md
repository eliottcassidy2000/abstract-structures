# Four tetrahedral directions use at most two in every eight-coordinate section

The [affine-plane dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/7ae87ef617cee8e0ce89219afd95097233174493/abstract-concepts/witt-four-affine-directions-latin-quasigroup.md) gives 24 perfect partners in Q8 on a fixed four-direction plane and eight use all four. Four affinely independent labels have a different answer: **16 partners, all using at most two directions**. More generally for a fixed linear Hamming shore in any dyadic dimension, each eight-coordinate section supported on the span of the tetrahedral direction differences (after translating the direction labels) uses at most two directions. This does not prohibit globally using all four in the larger cube.

Normalize the directions to 0,1,2,4. On Q8, the 16 candidate parents are the even words with label-syndrome zero. Each parent and direction supplies an odd endpoint and its eight even neighbors. Exact cover of the even words is equivalent to a perfect partner. The selected neighbor sets necessarily cover each parent once, because each endpoint neighbors only its own parent in the reference shore. The replay checks all choices by branching on the least available uncovered row:
```js
const N=8, words=Array.from({length:256},(_,i)=>i);
const pop=x=>x?1+pop(x&(x-1)):0;
const evens=words.filter(x=>pop(x)%2===0);
const A=evens.filter(x=>Array.from({length:N},(_,i)=>x>>i&1?i:0).reduce((a,b)=>a^b)===0);
function count(S){
 const ix=new Map(evens.map((x,i)=>[x,i]));
 const columns=A.flatMap(x=>S.map((s,i)=>{
  const e=x^(1<<s), rs=Array.from({length:N},(_,j)=>ix.get(e^(1<<j)));
  return {i,rs,B:rs.reduce((b,j)=>b|(1n<<BigInt(j)),0n)};
 }));
 const inv=evens.map((_,r)=>columns.filter(c=>c.rs.includes(r)));
 const h=Array(5).fill(0), L=[0,0,0,0];
 function visit(B,k){
  if(k===16){h[L.filter(Boolean).length]++;return}
  let opts=null;
  for(let r=0;r<128;r++)if(!(B&(1n<<BigInt(r)))){
   const O=inv[r].filter(c=>!(c.B&B));
   if(!O.length)return;
   if(!opts||opts.length>O.length)opts=O;
  }
  for(const c of opts){L[c.i]++;visit(B|c.B,k+1);L[c.i]--}
 }
 visit(0n,0);return h.join(',');
}
if(count([0,1,2,4])!=='0,4,12,0,0')throw Error('tetrahedron');
if(count([0,1,2,3])!=='0,4,12,0,8')throw Error('plane');
```

For dimension d, let W be the label-subspace spanned by the three independent differences and translate labels so that all allowed directions lie in W. Fix the bits outside the eight coordinates of W. A nonempty parent section is a coset of the length-eight extended Hamming code (both its parity and its W-syndrome are fixed). For δ∈W the [cover equations](https://github.com/eliottcassidy2000/math/blob/55a742923794cd510abe41ebb5cfa58b3455281b/research/split-witt-three-directions-exact-block-decomposition.md) involve only those coordinates, hence they restrict exactly to the eight-coordinate equations after XOR-translation by a parent. The finite class above applies separately to every section. The outer equations are extra; this argument does not discard them. The [independent block theorem](https://github.com/eliottcassidy2000/math/blob/119844b4a4f31daee327b37f23194b7fb77bb02f/research/heraclitus-witt-saturated-direction-quotient-and-independent-switches.md) gives a different, coarser parity partition.
