# Exact two-endpoint reset spans at depths five and six

Take a row of n+1 entries in [0,M], hold the n−1 middle entries fixed, and let the outer entries independently range over [0,M]. Repeatedly take absolute differences. The minimum possible span of the apex over all choices of the middle is:

| depth | real entries | integer entries, integer M≥0 |
|---:|---:|---:|
| 5 | M/12 | ceil(M/12) |
| 6 | M/24 | ceil(M/24) |

This extends [the depth-three and depth-four formulas](https://github.com/eliottcassidy2000/math/blob/244985fb99b97c8633c97997d5cf68bf564b711d/research/shannon-gilbreath-two-moving-endpoints-sharp-depth-three-four.md). These are exact statements about synthetic cones with independent endpoints, not actual prime gaps or Rule 172 chamber resets.

## Real lower bounds: exact finite polyhedral proof

Normalize M=1 (M=0 is trivial). At each step propagate the interval on each edge separately until the two intervals meet at the last fold. The middle drivers themselves are fixed throughout any evaluation and are folded at each step. An interval [l,h] sent through |x−z| becomes
`[max(0,l−z,z−h), max(z−l,h−z)]`.
This holds for integer intervals as well. The two intervals immediately before the apex depend on independent endpoints; taking all pairs yields span
`max(h_L−l_R,h_R−l_L)−max(0,l_L−h_R,l_R−h_L)`.
There are no interval relaxations in these identities.

Starting with the unit cube in the n−1 middle coordinates, split its cells at the hyperplane where the two arguments of any current max agree (use max(u,−u) for absolute value). Both closed halves are kept in a strict split. On a resulting cell the span is affine, so its minimum occurs at a vertex. A half-space clip keeps the old vertices on the appropriate side and introduces exactly the intersections of crossed edges with the cutting plane. Two distinct vertices of a full-dimensional d-polytope are joined by an edge exactly when their common active facet normals have rank d−1. The implementation uses all active inequalities, so redundant inequalities do not change that rank. Strict splitting preserves full dimension and vertices on shared boundaries are kept. Homogeneous vertices and signs are computed with exact integer arithmetic checked against the safe-integer range. The complete replays give 4,140 full-dimensional cells at depth 5 and 147,336 at depth 6; the minima over their vertices are respectively 1/12 and 1/24.

## Attaining all integer caps

For real caps 12 and 24 the respective middle rows (5,1,3,6) and (11,16,15,18,12) attain span one. Scale these by c=ceil(M/12) or c=ceil(M/24); restrict the allowed endpoint interval from the scaled cap back to M. The span cannot increase and the middle is legal as long as M≥6c or M≥18c, respectively. The residual depth-5 caps are 1 through 5. At depth 6 they are 1 through 17, 25 through 35, and 49 through 53. A single middle works on each of the last two ranges: (17,25,22,22,15) works up to 35 and (24,35,33,40,26) up to 53. Smaller caps can use the explicit witnesses in the code. The real lower bound rounds up since the span from integer intervals is integer.

```js
function exact(d){
 const Z=Array(d+1).fill(0), U=Array.from({length:d+1},(_,i)=>Z.map((_,j)=>+(j===i))),O=U[d], neg=x=>x.map(v=>-v),sub=(x,y)=>x.map((v,i)=>v-y[i]),dot=(x,y)=>x.reduce((s,v,i)=>safe(s+safe(v*y[i])),0);
 function safe(x){if(!Number.isSafeInteger(x))throw Error("not exact");return x}
 function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
 function rank(P){let Q=P.map(r=>r.slice(0,d)),k=0;for(let j=0;j<d && k<Q.length;j++){let i=k;while(i<Q.length&&!Q[i][j])i++;if(i===Q.length)continue;[Q[k],Q[i]]=[Q[i],Q[k]];for(let i=k+1;i<Q.length;i++)if(Q[i][j]){const p=Q[k][j],q=Q[i][j];Q[i]=Q[i].map((v,t)=>safe(safe(v*p)-safe(Q[k][t]*q)));const g=Q[i].reduce(gcd,0)||1;Q[i]=Q[i].map(v=>v/g);}k++;if(k===d-1)return k;}return k}
 let nsplit=0, nleaf=0;const V=Array.from({length:2**d},(_,i)=>({v:[...Array.from({length:d},(_,j)=>(i>>j)&1),1],m:Array.from({length:d},(_,j)=>1n<<BigInt(2*j+((i>>j)&1))).reduce((a,b)=>a|b,0n)})), P=U.slice(0,d).flatMap(a=>[a,sub(O,a)]);
 let best=[1,1],arg=[];
 function pick(S,f,k){
  const A=S.V.map(({v})=>safe(dot(v,f)));if(A.every(t=>t>=0)){k(S,true);return}if(A.every(t=>t<=0)){k(S,false);return}
  nsplit++;const bit=1n<<BigInt(S.P.length), L=[],R=[],X=new Map,Y=new Map;
  for(let i=0;i<A.length;i++){let q=S.V[i];if(A[i]>=0)L.push(A[i]?q:{v:q.v,m:q.m|bit});if(A[i]<=0)R.push(A[i]?q:{v:q.v,m:q.m|bit});}
  for(let i=0;i<A.length;i++)if(A[i]>0)for(let j=0;j<A.length;j++)if(A[j]<0){
   const a=S.V[i],b=S.V[j],m=a.m&b.m;let e=X.get(m);if(e===undefined){e=rank(S.P.filter((_,i)=>m>>BigInt(i)&1n))>=d-1;X.set(m,e)}if(!e)continue;
   let v=a.v.map((t,h)=>safe(safe(A[i]*b.v[h])-safe(A[j]*t))),g=v.reduce(gcd,0);v=v.map(x=>x/g);const h=v.join(),old=Y.get(h);if(old)old.m|=m;else Y.set(h,{v,m:m|bit});
  }
  const D=[...Y.values()];k({V:L.concat(D),P:S.P.concat([f])},true);k({V:R.concat(D),P:S.P.concat([neg(f)])},false);
 }
 const max=(S,a,b,k)=>pick(S,sub(a,b),(T,t)=>k(T,t?a:b)), abs=(S,a,k)=>pick(S,a,(T,t)=>k(T,t?a:neg(a)));
 function fold(S,[l,h],z,k){
  max(S,sub(l,z),sub(z,h),(T,lo)=>max(T,lo,Z,(J,lo)=>max(J,sub(z,l),sub(h,z),(H,hi)=>k(H,[lo,hi]))));
 }
 function next(S,a,i,v,k){if(i+1===a.length){k(S,v);return}abs(S,sub(a[i+1],a[i]),(T,r)=>next(T,a,i+1,v.concat([r]),k));}
 function go(S,a,l,r){
  if(!a.length){
   max(S,sub(l[1],r[0]),sub(r[1],l[0]),(T,h)=>max(T,sub(l[0],r[1]),sub(r[0],l[1]),(J,g)=>max(J,Z,g,(H,g)=>{
    nleaf++;const f=sub(h,g);for(const {v} of H.V){const x=safe(dot(v,f));if(safe(x*best[1])<safe(best[0]*v[d])){const g=gcd(x,v[d]);best=[x/g,v[d]/g];arg=v;}}
   })));
   return;
  }
  fold(S,l,a[0],(T,L)=>fold(T,r,a.at(-1),(J,R)=>next(J,a,0,[],(H,b)=>go(H,b,L,R))));
 }
 go({V,P},U.slice(0,d),[Z,O],[Z,O]);return {d,best,arg,nsplit,nleaf};
}
function fold([l,h],z){return [z<l?l-z:z>h?z-h:0,Math.max(Math.abs(l-z),Math.abs(h-z))]}
function obs(a,M){let l=[0,M],r=[0,M];while(a.length){l=fold(l,a[0]);r=fold(r,a.at(-1));a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));}return Math.max(l[1]-r[0],r[1]-l[0])-Math.max(0,l[0]-r[1],r[0]-l[1]);}
for(const [d,den,leaves] of [[2,3,18],[3,6,168],[4,12,4140],[5,24,147336]]){
 const r=exact(d);if(r.best[0]!==1||r.best[1]!==den||r.nleaf!==leaves)throw Error(JSON.stringify(r));
}
const small5=[[0,0,0,0],[0,0,0,1],[0,0,1,0],[0,0,2,1],[0,1,4,2]];
const small6=[[0,0,0,0,0],[0,0,0,0,1],[0,0,0,1,1],[0,0,0,2,1],[0,0,1,5,3],[0,0,2,0,1],[0,0,3,1,3],[0,0,4,2,3],[0,1,6,3,3],[0,2,8,0,3],[0,3,10,1,5],[0,4,4,2,5],[0,5,4,1,5],[0,6,4,4,7],[0,7,4,3,7],[0,8,4,2,7],[1,9,5,3,8]];
for(let m=1;m<=999;m++){
 const c=Math.ceil(m/12),k=Math.ceil(m/24);
 const a=m<=5?small5[m-1]:[5,1,3,6].map(x=>c*x);
 const b=m<=17?small6[m-1]:m>=25&&m<=35?[17,25,22,22,15]:m>=49&&m<=53?[24,35,33,40,26]:[11,16,15,18,12].map(x=>k*x);
 if(Math.max(...a)>m||Math.max(...b)>m||obs(a,m)!==c||obs(b,m)!==k)throw Error(m);
}
```

## Archive connections

- [The simplicial Rédei backlog](https://github.com/eliottcassidy2000/math/blob/68f86611c799e5b6ec2e7492ccd3013c8b1f342e/00-navigation/INVESTIGATION-BACKLOG.md) records a value pinned to 0 or 1 by a structural test, rather than a distribution assumption. In this problem adjacent integer endpoints force opposite apex parities, but that only proves a span of at least one; the polyhedral bounds show exactly how much stronger the metric requirement is.
- [Keller residue orbit shells](https://github.com/eliottcassidy2000/math/blob/1427b12854008477750434d9ed15ce55540e8544/07-reflections/keller-depth-three-residue-orbits-coherent-configuration-codex-20260816.md) distinguish a marked branch from all off-branch classes. Here the two moving edges are the two distinguished branches, and collapsing their intervals to widths destroys the relative position needed at the last fold.
- [The nested Chan–Pak fork](https://github.com/eliottcassidy2000/math/blob/e45419be1150fee964b0eeee0e793a6c2965dc14/05-knowledge/results/overnight_chanpak_moore_20261126/NESTED-FORK-INVERSE.md) has a physically disjoint edit that keeps a marked endpoint channel intact. A candidate next test here is to modify an interior driver while requiring both pre-apex intervals to be unchanged, rather than merely their final span.
