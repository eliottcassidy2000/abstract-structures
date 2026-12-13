# Five recurring nonidentity transport states suffice, and four cannot

Build on the [horned-sphere finite-quotient dictionary](https://github.com/eliottcassidy2000/abstract-structures/commit/ae6f198ed0371a0c5143f24a2ea1412b1df31649). Five *labels* are necessary for a nontrivial alternating-group readout. There is another independent five: five nonidentity *values* suffice to label every vertex of the binary horn recursion in A₅, and are necessary if the nonidentity values are drawn from a fixed palette of at most four.

Use the following one-line permutations on labels 0–4, multiplying right factor first:
```
a = 01342       a = [c,e]
b = 01423       b = [e,c]
c = 02314       c = [a,d]
d = 20413       d = [b,e]
e = 24310       e = [c,d]
```
Here [x,y]=xyx⁻¹y⁻¹. Replace each label by its displayed pair of children indefinitely. The five equations guarantee a compatible horned-exterior transport. At depth three from a, the labels already include the whole palette: the successive rows are a; c,e; a,d,c,d; c,e,b,e,a,d,b,e. The five elements generate A₅ (verified below), so this single assigned tree gives a quotient onto A₅ while using only these five values on named meridians. General loop words can still take all 60 values. On a marked transitive tournament the five listed permutations simply give relabelings; no automorphism of a fixed orientation is asserted.

For sharpness, if a finite palette supports any nontrivial assignment on an infinite subtree, let D be the nonidentity labels occurring below one nontrivial vertex. Each label in D is the commutator of two labels in D: neither child in a nontrivial commutator can be identity. Thus D must be contained in [D,D] as a set. Enumerating all subsets of the 59 nonidentity elements of A₅ shows none of sizes 1–4 have this property; 924 subsets of size 5 do. This finite check concerns the natural A₅ action with a fixed alphabet, not all possible transport-group models.

```js
function* perm(L){if(!L.length){yield [];return;}for(const x of L)
 for(const p of perm(L.filter(y=>y!==x)))yield [x,...p];}
const A=[...perm([0,1,2,3,4])].filter(p=>
 p.flatMap((x,i)=>p.slice(i+1).filter(y=>y<x)).length%2===0);
const index=new Map(A.map((p,i)=>[p.join(),i]));
const mul=(a,b)=>b.map(i=>a[i]),inv=a=>a.map((_,i)=>a.indexOf(i));
const C=A.map((a,i)=>A.map((b,j)=>
 index.get(mul(mul(mul(a,b),inv(a)),inv(b)).join())));
const W=[1,2,4,26,35], children=[[4,35],[35,4],[1,26],[2,35],[4,26]];
if(W.some((x,k)=>C[children[k][0]][children[k][1]]!==x))throw Error('rule');
let Q=[0],seen=new Set(Q);
for(let i=0;i<Q.length;i++)for(const j of W){
 const z=index.get(mul(A[Q[i]],A[j]).join());
 if(!seen.has(z)){seen.add(z);Q.push(z);}
}
if(Q.length!==60)throw Error('generation');
const counts=[];
for(let k=1;k<=5;k++){
 let count=0;
 function visit(L,j){
  if(L.length===k){if(L.every(x=>L.some(i=>L.some(j=>C[i][j]===x))))count++;return;}
  for(let i=j;i<=A.length-k+L.length;i++)visit([...L,i],i+1);
 }
 visit([],1);counts.push(count);
}
if(String(counts)!=='0,0,0,0,924')throw Error('palette count');
```
