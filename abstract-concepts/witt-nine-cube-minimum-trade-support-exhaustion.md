# Eight minimum trades exhaust their entire support

[Euler's independent-set polynomial](https://github.com/eliottcassidy2000/absolute-shtuka/blob/93c3829d290a82ab93f980ba493ca9f330f2a59d/sources/split-witt-nine-cube-eight-minimum-trades-gluing.md) counts disjoint compositions of eight named trades. A priori partial trades could recombine into additional saturated boards. They do not: **every legal 40-center board supported on the parent plus the 32 named insertions is a composition of the original minimum trades**.

Use the distance-two conflict graph on these 72 physical words. Its components are 24 singleton old words and two 24-vertex blocks, each containing eight old and sixteen new words. The old words in the two blocks are respectively {7,25,194,388,351,220,321,410} and {63,184,99,293,510,228,377,418}. In each block the old degree is four, the new degree is five, and each new word has exactly two old blockers. The independence number of each block is eight, with seven maximum independent sets, distributed by new-word count as 1+4z^4+2z^8. Thus there are 7²=49 saturated boards on this support. Euler already constructed 49 different legal boards, showing that these exhaust it. No assertion is made about supports involving other words.

For completeness, this is a 24-vertex exact certificate, not a 512-vertex packing search. Input parent and eight lists are in the pinned references. In this replay C is the parent list and T is the list of eight insertion arrays.
```js
const w=x=>x?1+w(x&(x-1)):0;
const old=new Set(C), U=new Set([...C,...T.flat()]);
let fixed=0, blocks=0;
while(U.size){
  const x=U.values().next().value, V=[x]; U.delete(x);
  for(const v of V) for(const y of U) if(w(v^y)===2){U.delete(y);V.push(y);}
  if(V.length===1){if(!old.has(x))throw Error('new isolate');fixed++;continue}
  blocks++;
  if(V.length!==24||V.filter(x=>old.has(x)).length!==8)throw Error('block');
  const H=Array(25).fill(0); let larger=false;
  function rec(L,k,j){
    if(k===9){larger=true;return}
    if(k===8)H[j]++;
    for(let i=0;i<L.length&&k+L.length-i>=8;i++)
      rec(L.slice(i+1).filter(y=>w(y^L[i])!==2),k+1,j+Number(!old.has(L[i])));
  }
  // Enumerate maximal-size candidates (and check 9 directly).
  function has(L,m){
    if(m===0)return true;
    for(let i=0;i+m<=L.length;i++)
      if(has(L.slice(i+1).filter(y=>w(y^L[i])!==2),m-1))return true;
    return false;
  }
  rec(V,0,0);
  if(larger||has(V,9)||H[0]!==1||H[4]!==4||H[8]!==2||H.reduce((a,b)=>a+b)!==7)throw Error(H);
}
if(fixed!==24||blocks!==2)throw Error('factorization');
```
The [rooted fifth-exchange fans](https://github.com/eliottcassidy2000/abstract-structures/blob/4c6e2b22c23c463b23e05a58392033a358621ab9/abstract-concepts/witt-nine-cube-switch-squares-and-eight-position-fans.md) therefore necessarily introduce a word outside the minimum-trade support. This is a named finite overlap theorem only.
