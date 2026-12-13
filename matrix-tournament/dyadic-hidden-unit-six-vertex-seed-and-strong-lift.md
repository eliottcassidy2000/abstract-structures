# A six-vertex dyadic hidden unit and a strong lift to every precision

For odd p the [hidden-unit minimum](https://github.com/eliottcassidy2000/math/commit/c06e9d5b9f67bbc7e175f01a751b36a4331588f1) is p^r at precision p^r. At p=2, the exact minimum at precision four is **six vertices**. At every r≥2 this gives a strongly connected witness on **3·2^(r−1)** vertices against a transitive comparison. The general dyadic lower bound remains 2^r, and this does not settle all r.

Let D_A(z)=det(I−zA) for ordinary tournament adjacency. A rounded trace identity at precision 2^r means all positive power traces agree modulo 2^r. A hidden unit means the determinant polynomials disagree modulo two (some coefficient, not necessarily the top coefficient).

## The six-vertex seed

Label vertices 1,…,6. Among increasing-index pairs, orient the five arcs 1→4, 1→6, 2→3, 2→6, 3→5 forward; orient every other pair backward. Its determinant polynomial is
```
D_A(z)=1−8z³−9z⁴−12z⁵−4z⁶.
```
The board is strong. By the logarithmic derivative, all traces are zero mod 4, since zD'_A is coefficientwise divisible by 4 and D_A has constant 1. The fourth trace is 36, which shows exact trace depth two. The coefficient of z⁴ in D_A is odd, hidden from all mod-four traces. The transitive board has determinant polynomial 1.

The general hidden-unit lower bound rules out n<4. For n=4,5 the replay checks every labelled board and finds no pair. It uses the traces through degree 2n, not just n: equality to degree 2n is enough because the numerator of the difference of the two logarithmic derivatives has degree at most 2n and its denominator has constant 1. Equality only through n is not enough. For instance, the 5-vertex boards with forward-bit masks 8 and 10 in lexicographic edge order agree mod 4 through degree five and disagree mod 2 in the polynomial, but separate at the seventh trace.

## Precision-raising lift with connectivity preserved

Replace every vertex by a transitive q-vertex block, keeping every between-block direction of A. Write its adjacency as A⊗J_q+I⊗T_q. The normalized determinant identity is
```
D_{A[T_q]}(z)=D_A(phi_q(z)),   phi_q(z)=(1+z)^q−1.
```
Factor out the internal block matrix I⊗(I−zT_q), whose determinant is 1, and apply the rank-one determinant lemma across the blocks. The scalar insertion is z·1ᵀ(I−zT_q)^−1·1; the coefficient of z^ℓ counts increasing vertex sets of size ℓ and is binom(q,ℓ). This gives the displayed polynomial.

For q=2^k, phi_q≡z^q mod 2 and phi'_q=q(1+z)^(q−1). For any pair, write Q(z)=D_A(z)/D_B(z). Its difference of trace series has exactly the coefficientwise 2-adic valuation of Q′(z), because the remaining factors are a shift and a unit. Substitution by phi_q preserves this valuation before multiplying by phi'_q: modulo two it is the injective substitution z↦z^q. Applying the chain rule adds exactly k digits to the trace agreement, with no extra hidden cancellation. A mod-two determinant difference remains nonzero by the same injectivity; the first hidden unit index is multiplied by q. In particular the six-vertex seed with q=2^(r−2) gives the stated bound, with first hidden unit at degree 2^r and exact trace depth r. Strong connectivity survives the lift: paths between distinct blocks lift, and a directed cycle through a block permits travel between vertices of that block as well.

## Exact replay (Node.js)

```js
function board(n,b){
 const A=Array.from({length:n},()=>Array(n).fill(0));let k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}
 return A;
}
function packet(A){
 const n=A.length,tr=[0,0],d=[1];
 let B=A;
 for(let t=2;t<=n;t++){
  B=B.map(row=>A[0].map((_,j)=>row.reduce((s,x,i)=>s+x*A[i][j],0)));
  tr[t]=B.reduce((s,row,i)=>s+row[i],0);
 }
 for(let t=1;t<=n;t++){
  let v=0;for(let i=1;i<=t;i++)v-=tr[i]*d[t-i];
  if(v%t)throw Error("Newton");d[t]=v/t;
 }
 for(let t=n+1;t<=2*n;t++){
  let v=0;for(let i=1;i<=n;i++)v-=d[i]*tr[t-i];tr[t]=v;
 }
 return [d,tr];
}
const mod=(a,m)=>(a%m+m)%m;
for(let n of [4,5]){
 const seen=new Map();
 for(let b=0;b<2**(n*(n-1)/2);b++){
  const [d,tr]=packet(board(n,b)),key=tr.map(t=>mod(t,4)).join(),p=d.map(t=>mod(t,2)).join();
  if(seen.has(key)&&seen.get(key)!==p)throw Error("smaller alias");
  seen.set(key,p);
 }
}
const A=board(6,1332),[d,tr]=packet(A);
if(d.join()!=="1,0,0,-8,-9,-12,-4"||tr.some(x=>x%4)||tr[4]!==36)throw Error("seed");
for(let i=0;i<6;i++){
 const S=new Set([i]);for(const x of S)for(let j=0;j<6;j++)if(A[x][j])S.add(j);
 if(S.size!==6)throw Error("not strong");
}
const [d1,f1]=packet(board(5,8)),[d2,f2]=packet(board(5,10));
if(!d1.some((x,i)=>(x-d2[i])%2)||f1.slice(0,7).some((x,i)=>(x-f2[i])%4)||
   (f1[7]-f2[7])%4===0)throw Error("prefix alias");
console.log(d,tr[4]);
```
