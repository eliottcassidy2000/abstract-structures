# Seven adaptive K5 edge reads correct one lie

For the [full-support rank-one K5 cut code](https://github.com/eliottcassidy2000/math/commit/bf4e4d91883e2d9858bc8dd02e23858e1f0e9925), the minimum fixed one-lie bank is eight. The adaptive optimum is **seven**, with repetitions allowed. This is the known target code, not a universal bank across all targets.

Choose a representative binary vertex word with vertex 4 fixed to zero. The unknown is one of 16 words and an edge query reads the XOR of two vertex bits. Six queries cannot suffice: after padding any shorter branches to depth six, each possible word requires seven distinct transcripts, one truthful and one for a lie in each of six positions. Even with adaptive queries the first changed answer is at the designated position and all later answers are truthful along that altered branch. Thus 112 transcripts would be required but only 64 exist.

The upper bound is an exact Boolean recursion. A state (A,B) holds disjoint sets of words compatible with respectively zero and one past lie. For an answer whose truthful word set is S, the new state is (A intersect S, (B intersect S) union (A minus S)). Stop as soon as the union has at most one word. For a new question require both child states to succeed. The code below produces true at depth seven, with no unrestricted parity queries. A strategy replays by taking the first successful edge at each state.
```js
const F=(1<<16)-1, edges=[], memo=new Map();
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  let mask=0;
  for(let x=0;x<16;x++)
    if(((x>>i)^(x>>j))&1) mask|=1<<x;
  edges.push(mask);
}
function pop(x){
  let n=0; while(x){x&=x-1;n++;} return n;
}
function win(A,B,k){
  const U=A|B;
  if(!(U&(U-1))) return true;
  if(!k || pop(A)*(k+1)+pop(B)>2**k) return false;
  const key=[A,B,k].join(",");
  if(memo.has(key)) return memo.get(key);
  const yes=edges.some(S=>{
    const T=F^S;
    return win(A&S,(B&S)|(A&T),k-1)
        && win(A&T,(B&T)|(A&S),k-1);
  });
  memo.set(key,yes); return yes;
}
if(win(F,0,6)||!win(F,0,7)) throw Error("replay failed");
```
A known affine offset of the edge answers can be subtracted without changing the strategy or the lie budget. This drops one physical read relative to the optimal preselected bank.
