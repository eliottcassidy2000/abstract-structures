# Four variable guard primes are necessary and sufficient at cutoff 53

Fix the genuine three-switch template's common wheel at 221 modulo 2310, in the [actual consecutive-prime cube](https://github.com/eliottcassidy2000/math/blob/44a61d9e94da597e25228fb4c93b162b650d1157/research/littlewood-gilbreath-actual-prime-three-switch-cube-common-mod2310.md). We already know the [unrestricted sharp full compositeness cutoff is 53](https://github.com/eliottcassidy2000/abstract-structures/blob/a565f6230f98871d4c0ca52d723488816a0f0f50/abstract-concepts/gilbreath-actual-prime-shared-wheel-full-fence-cutoffs.md), and [exactly three varying primes force cutoff 59](https://github.com/eliottcassidy2000/math/blob/79390330fd73bb462460fbd4fb95a6aae631eda2/research/littlewood-gilbreath-three-variable-guard-sharp-cutoff-59.md).

**The joint frontier has exactly two undominated pairs (prime cutoff, number of varying primes): (53,4) and (59,3).** No cutoff below 53 works even without sharing. No count below three works at any cutoff, since each optional hole is required as a kept site in other masks, and distinct optional holes in one mask cannot be covered by one permitted prime. Three at cap 53 fails, while four already attain cap 53.

Use these seven common guards `(p,offset residue)`:
```
[[17,2],[19,5],[23,4],[31,6],[43,13],[47,26],[53,8]]
```
Use primes `13,29,37,41` with respective residues, by mask:
```
0: 9, 20, 18, 4
1: 1, 20, 12, 7
2: 3, 20, 18, 4
3: 1, 20, 12, 1
4: 7, 19, 18, 4
5: 7, 5, 12, 7
6: 7, 13, 18, 4
7: 7, 5, 12, 1
```
Start residues are their negatives. These cover all sixteen residual holes in every mask, not only the three optional holes, and protect all eight desired offsets. They do not assert primality at those offsets.

## Independent exact replay for the lower bound and panel

For each candidate variable set V, and each of the eight words, compute reachable 16-bit masks on the thirteen common and three optional holes by taking one residue per variable prime, or none. Retain the masks that cover all three optional holes, and mark the common complements they leave. A superset of one such complement is precisely a common cover that is good for this word. Intersect these eight upward closures, then test the masks reachable by one legal fixed residue per remaining prime. The fixed residues must avoid the full union of desired sites because they are used across every word. The following search exhausts all 165 triple sets and also finds the displayed quadruple.
```js
function solve(cap,k,limit=10**9){
const H=[2,6,8,20,26,36,50,56,62,68,86,92,96], P=[13,17,19,23,29,31,37,41,43,47,53,59,61].filter(p=>p<=cap);
const K=[0,30,60,90,102], ends=[[12,18],[42,48],[72,78]], U=K.concat(ends.flat()), Q=(1<<13)-1,R=(1<<16)-1;
function options(p,W,T){const a=[];for(let v of new Set(W.map(x=>x%p)))if(T.every(x=>x%p!==v))a.push([v,W.reduce((m,x,i)=>m|(x%p===v)<<i,0)]);return a;}
const Fix=P.map(p=>options(p,H,U));const A=Array.from({length:8},(_,w)=>{
const T=K.concat(ends.map((e,i)=>e[w>>i&1])), O=ends.map((e,i)=>e[1-(w>>i&1)]);
return P.map(p=>options(p,[...H,...O],T));});
let nodes=0;
function local(V){
  let condition=new Uint8Array(1<<13).fill(1);
  for(let w=0;w<8;w++){
   let s=[0];
   for(let j of V){let seen=new Uint8Array(1<<16),a=[];for(let x of s)for(let m of [0,...A[w][j].map(x=>x[1])]){let y=x|m;if(!seen[y]){seen[y]=1;a.push(y);}}s=a;}
   let cover=new Uint8Array(1<<13);
   for(let x of s)if((x>>13)===7)cover[Q&~x]=1;
   for(let j=0;j<13;j++)for(let m=0;m<=Q;m++)if(m>>j&1)cover[m]|=cover[m^(1<<j)];
   let any=false;for(let m=0;m<=Q;m++){condition[m]&=cover[m];any||=condition[m];}
   if(!any)return null;
  }
  const FR=P.map((_,i)=>i).filter(x=>!V.includes(x));let s=new Map([[0,[]]]);
  for(let j of FR){let u=new Map(s);for(let [v,m] of Fix[j])for(let [x,a] of s){
      let y=x|m;if(!u.has(y))u.set(y,[...a,[P[j],v]]);
  }s=u;}
  for(let [x,a] of s)if(condition[x])return {V:V.map(i=>P[i]),fixed:a};
  return null;
}
function walk(i,V){
 if(V.length===k){nodes++;return local(V);}
 for(let j=i;j<=P.length-(k-V.length);j++){let q=walk(j+1,[...V,j]);if(q)return q;if(nodes>=limit)return null;}return null;
}
return {res:walk(0,[]),nodes}
}
if(solve(53,3).res!==null || solve(53,3).nodes!==165 || !solve(53,4).res)throw Error("frontier");
```

Three historical views of the same missing mark:
- [Pell chord and skew Young cap](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/research/littlewood-pell-octant-chord-young-cap-chan-pak-144.md): the common guard chart is like fixing the inner chord before reading the remaining cap, rather than choosing a new boundary separately for every mask.
- [Quartic orientation versus edge boundary](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/01-canon/theorems/THM-2867-homogeneous-quartic-orientation-sextic-and-cubic-leading-residual.md): forgetting orientation can retain the edge count yet lose a coupled residual. Likewise the names of varying primes constrain all eight words jointly, independent of their individual cover counts.
- [Pascal boards and knight-tour rank](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/05-knowledge/results/nim39_fraction_dynamics_20261210/KNIGHT-RANK-SEVEN.md): overlap can change the rank even if the same set of locations is covered. Here keeping the thirteen background holes as named bits, not just the residual counts, is what makes the frontier reproducible.
