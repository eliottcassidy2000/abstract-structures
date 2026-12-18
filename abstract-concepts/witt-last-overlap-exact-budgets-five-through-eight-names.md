# Exact hidden XOR budgets for five through eight named cube words

The [last anchored overlap](https://github.com/eliottcassidy2000/abstract-structures/blob/72a2681f3a544c6c1e65a7394d1438b46f055edf/abstract-concepts/witt-cube-orbit-last-overlap-sharp-width.md) identifies the missing highest-order Walsh coordinate. [Euler's four-name width law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/15aba4cd380de1324edbf5bef189cdd0401e9dad/sources/witt-four-name-overlap-exact-width-distance-budget.md) prices it when the lower reports are just the pair distances. We extend to five through eight names, and both odd and even prescribed minimum distances. Here *all proper anchored XOR weights* are reported, not just the pair distances.

Fix k named words, 5≤k≤8, width n, minimum pair distance at least d≥0. Set B=2^(k−2) and ε=d mod 2. Translate the named anchor to zero, and omit only the weight of the XOR of the k−1 nonanchor words (this is not necessarily the unanchored XOR over all k names). Let J be the maximum gap in that missing weight divided by B. Then
```
  k=5,6: J=min(floor(n/B), floor((6n−10d−4ε)/B)).
  k=7,8: J=min(floor(n/B), floor((8n−14d−6ε)/B)).
```
Negative J means the distance requirement is itself impossible. Every nonnegative integer through J occurs. At even target d the constructions work with every word on the same parity shore. For instance at distance six, five names first hide a nonzero gap at width twelve, and six names at width sixteen. At distance four, width eight already suffices for five names.

## Factorization through a small binary code

An ambiguity of j≥0 units has exactly j mandatory unmatched even columns of each pattern in one histogram and j unmatched odd columns of each pattern in the other, by the cited Walsh argument and coordinatewise minima. This takes width Bj and contributes distance Bj/2 to **every** pair, since each relevant nonzero linear parity is independent of the full parity on k−1 coordinates. The remaining columns are common. Thus the exact minimum width is
```
  Bj + L_k(max(0,d−Bj/2)),
```
where L_k(t) is the smallest width for k binary words at distance at least t. The common columns can be any such code. For t=0 we allow repeated zero words in the common part; the full words are distinct whenever d>0 or j>0.

## The small-code bound, including odd distances

Let E=binom(k,2) and C=floor(k²/4). One column contributes to at most C distances. If t is odd, every same-parity pair needs at least t+1 rather than t. There are at least E−C such pairs. Therefore
```
L_k(t) ≥ ceil((E t+(t mod 2)(E−C))/C).
```
For five or six words this is ceil((5t+2(t mod 2))/3); for seven or eight it is ceil((7t+3(t mod 2))/4). Both are exact, with the following finite bases and additive constructions.

- At distance 1 use eight distinct length-three words; at distance 2 use the length-four even parity code; at distance 3 use the punctured length-seven simplex. The simplex uses all seven nonzero linear coordinates on three message bits and has pair distance four.
- For five or six words the length-ten balanced-cut bank has constant distance six. For five, use each two-element cut once. For six, use one representative of each complementary 3|3 cut. Puncturing any column yields length nine at distance five, while the length-seven simplex gives distance four. Concatenating the ten-column bank gives the exact increment t+6 at cost ten. This covers all residues modulo six.
- For seven or eight words the simplex gives the exact increment t+4 at cost seven. The bases at 0,1,2,3 suffice.

For even t all chosen base and increment blocks have even pair distances, so the complete construction can be translated onto one shore. For odd t the extra term is a genuine parity obstruction, not part of the missing overlap. Substituting the exact L_k into the width factorization and using that Bj/2 is even gives the displayed floor formulas. This addresses labelled cube orbits and makes no claim about vertex relabeling or arithmetic gluing.

The replay constructs all residual codes for distances 0–32 and checks the floor algebra through width 250. The source of the lower bounds is the cut and parity count above, not exhaustion.

```js
const wt=x=>{let k=0;for(;x;x&=x-1)k++;return k};
function simplex(k){return Array.from({length:k},(_,v)=>Array.from({length:7},(_,i)=>wt(v&(i+1))&1));}
function balanced(k){
 const cols=[];
 for(let a=0;a<(1<<k);a++){
  if(k===5&&wt(a)===2)cols.push(a);
  if(k===6&&wt(a)===3&&!(a&1))cols.push(a);
 }
 return Array.from({length:k},(_,i)=>cols.map(a=>a>>i&1));
}
const block=(k,d)=>{
 const S=simplex(k);
 if(!d)return S.map(()=>[]);
 if(d===1)return Array.from({length:k},(_,v)=>[v&1,v>>1&1,v>>2&1]);
 if(d===2)return Array.from({length:k},(_,v)=>[v&1,v>>1&1,v>>2&1,wt(v)&1]);
 if(d===3)return S.map(v=>v.slice(1));
 if(k<=6&&d===4)return S;
 if(k<=6&&d===5)return balanced(k).map(v=>v.slice(1));
 const D=k<=6?6:4,A=k<=6?balanced(k):S,R=block(k,d-D);
 return A.map((v,i)=>v.concat(R[i]));
};
const width=(k,d)=>d<=0?0:k<=6?Math.ceil((5*d+2*(d&1))/3):Math.ceil((7*d+3*(d&1))/4);
const low=(k,n,d)=>{
 const B=1<<(k-2),e=d&1;
 return Math.min(Math.floor(n/B),Math.floor((k<=6?6*n-10*d-4*e:8*n-14*d-6*e)/B));
};
let cases=0,feasible=0;
for(let k=5;k<=8;k++)for(let d=0;d<=32;d++){
 const A=block(k,d);
 if(A[0].length!==width(k,d))throw Error('base width');
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
  const dist=A[i].reduce((s,x,t)=>s+Number(x!==A[j][t]),0);
  if(dist<d||(d%2===0&&dist%2))throw Error('base distance or parity');
 }
 for(let n=0;n<=250;n++){
  const B=1<<(k-2),J=low(k,n,d);
  if((J<0)!==(n<width(k,d)))throw Error('feasibility');
  if(J>=0){
   if(B*J+width(k,d-B*J/2)>n||B*(J+1)+width(k,d-B*(J+1)/2)<=n)throw Error('largest bank');
   feasible++;
  }
  cases++;
 }
}
console.log({cases,feasible});
```
