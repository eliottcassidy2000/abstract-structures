# Joint endpoint insertion has a transitive capacity, invisible in every two-endpoint count

The [endpoint column gate](https://github.com/eliottcassidy2000/math/blob/1bd2b1a241e0965648fdff9cdfa83262cdef5bac/research/heraclitus_chan_pak_marked_endpoint_insertion_and_rectangle_defect_20261214.md) retains the last vertex while moving the first. Retaining the first **edge** as well gives a joint capacity: several source classes share the same target paths, and cannot use each target independently.

## Exact inverse candidates

Let A[u,w] count Hamilton paths from u to w. Let F[v,u,w] count paths whose first two vertices are v,u and whose last vertex is w. Fix u,w, and take S among vertices beating both u and w and having at least one in-neighbor. Reinserting v after its last in-neighbor in a path counted by F[v,u,w] gives a u-to-w path. In a target P with first u and last w, a candidate v∈S is an inverse precisely when (i) v beats every later vertex in P and (ii) its predecessor in P beats its successor. The second test makes deletion produce a path; moving v to the first position is then legal because v→u. The first test, together with the predecessor arc to v in P, makes the predecessor exactly the last in-neighbor. Thus this is a bijection between the old paths and pairs (P,v) with that test.

Any two candidates are oriented from earlier to later in P, so they form a transitive subtournament. Write τ(S) for the largest transitive subset of T[S]. Then
```
Σ_(v in S) F[v,u,w] ≤ τ(S) A[u,w].
```
This can improve every individual F[v,u,w]≤A[u,w] even when the entire matrix A is known. There is also an order-sensitive low-degree bound: a candidate v needs out-neighbors u and all vertices after it in P, so its slot must be among the last d⁺(v)−1 slots strictly before w. One may replace τ(S) by the maximum size of a transitive sequence of S whose vertices admit increasing slots under these bounds. For a cyclic triple τ=2. Neither version asserts sufficiency of the inequalities for realizing a full tensor.

## A modular false first-edge tensor with all endpoint counts exact

Take a directed triangle S indexed cyclically by v=0,1,2. All its vertices beat u and w; w→u. Add a nonempty module M with u→M and M→S,w. Put R=H(M). A path starting in S or at u and ending at w must traverse M as one block entered from u, since u is the only exterior vertex beating M. Directly contracting that block gives
```
A[u,w]=3R;
F[v,u,w]=R;   F[v,v+1,w]=2R   (v+1 mod 3).
```
Indeed the u-start target is u,M followed by one of the three directed rotations of S, then w. In each such target exactly one of the three vertices is deletable into an old v-start path: the third one. The middle candidate fails the skip-edge test on the directed triangle.

For any prescribed modulus m choose M as the ordinal sum of sufficiently many directed triangles, giving R=3^k>m. Take a multiple δ of m with R<δ<2R. For all v in S, add δ to F[v,u,w] and subtract it from F[v,v+1,w]. Every entry keeps its residue modulo m and the support is unchanged. Every two-endpoint count A[v,w] stays exactly fixed, so start and end marginals and closing-edge counts also stay exact. Every individual first-edge insertion gate survives: each increased entry R+δ remains below 3R and the decreased ones only get smaller. But jointly the demand is 3(R+δ)>6R, violating the cyclic-triple capacity. This rules out the spoof on the retained orientation, not on every possible orientation. First-edge totals without the last endpoint are not claimed fixed.

Nothing here proves existence or nonexistence of an ordinary Chan–Pak path total or settles Gilbreath. It provides an integral gluing counterexample despite having more marked information than the endpoint matrix.

## Three archive draws

- [Three-channel fat-contact observer](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/01-canon/theorems/THM-4280-integral-three-channel-fat-contact-observer-and-sharp-five-jet-bound.md): a faithful marked quotient can depend on how several channels occupy the same carrier. Here an endpoint column by itself is authentic but independent uses of its capacity are not.
- [Rhombus field-escape and palette test](https://github.com/eliottcassidy2000/math/blob/b4eb117d0b8c939626a315db52812e4f0d27343d/05-knowledge/results/rhombus_overlap_elliptic_20261011.md): the existence of real unit edges does not give a stronger boundary-color relation. Here every single first-edge gate can be valid while their joint incidence fails.
- [Active-depth whole-module bound](https://github.com/eliottcassidy2000/math/blob/86a4639d02c94747909c0e76f7b76c2541a7882e/session197/path-polynomials/ACTIVE_DEPTH_INVERSE_BOUNDS.md): an actual module can be contracted or expanded only through its allowed boundary runs. The spoof's congruence control scales by the genuine count R precisely because these paths can enter M only once.

## Exact replay

Literal Hamilton path enumeration verifies the inverse fiber, individual and joint gates, and all preserved marks for 36 instances with one through three directed-triangle blocks.
```js
function board(k){
 const n=5+3*k, V=Array.from({length:n},(_,i)=>i),E=V.map(()=>new Uint8Array(n));
 function arc(a,b){E[a][b]=1;}
 for(let i=0;i<3;i++){arc(i,(i+1)%3);arc(i,3);arc(i,4);}arc(4,3);
 for(let i=5;i<n;i++){arc(3,i);arc(i,4);for(let j=0;j<3;j++)arc(i,j);}
 for(let i=5;i<n;i++)for(let j=i+1;j<n;j++){
  const a=i-5,b=j-5;
  if(Math.floor(a/3)===Math.floor(b/3)&&a%3===0&&b%3===2)arc(j,i);else arc(i,j);
 }
 const A=V.map(()=>new Int32Array(n)), F=V.map(()=>V.map(()=>new Int32Array(n)));
 let max=0;
 function go(t,S){
  if(t.length===n){
   const v=t[0],u=t[1],w=t.at(-1); A[v][w]++;F[v][u][w]++;
   if(v===3&&w===4){
    let count=0;
    for(let j=1;j<n-1;j++)if(t[j]<3&&E[t[j]][v]&&E[t[j-1]][t[j+1]]&&t.slice(j+1).every(x=>E[t[j]][x]))count++;
    max=Math.max(max,count);
   }
   return;
  }
  for(const u of V)if(!(S>>u&1)&&E[t.at(-1)][u])go(t.concat(u),S|1<<u);
 }
 for(const v of V)go([v],1<<v);
 return {A,F,max,V,E};
}
let cases=0;
for(let k=1;k<=3;k++){
 const R=3**k,{A,F,max,V,E}=board(k);
 if(max!==1||A[3][4]!==3*R)throw Error("insertion fiber");
 for(let v=0;v<3;v++)if(F[v][3][4]!==R||F[v][(v+1)%3][4]!==2*R)throw Error("counts");
 for(let m=1;m<R;m++){
  const d=(Math.floor(R/m)+1)*m;
  const B=F.map(row=>row.map(cell=>cell.slice()));
  for(let v=0;v<3;v++){B[v][3][4]+=d;B[v][(v+1)%3][4]-=d;}
  for(const v of V)for(const w of V){
   let z=0;for(const u of V){
    const x=B[v][u][w];z+=x;
    if((x-F[v][u][w])%m||(x>0)!==(F[v][u][w]>0))throw Error("support");
    if(E[v][w]&&E[v][u]&&V.some(j=>E[j][v])&&x>A[u][w])throw Error("individual");
   }if(z!==A[v][w])throw Error("endpoints");
  }
  if(B[0][3][4]+B[1][3][4]+B[2][3][4]<=2*A[3][4])throw Error("joint");
  cases++;
 }
}
console.log({cases});
```
