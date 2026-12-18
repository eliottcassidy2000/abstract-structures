# The metric can reverse Petersen's crossing coupling without changing its order type

The [two-crossing classification](./petersen-two-crossing-rigidity-and-flow-signature.md) fixes the combinatorial scheme, and the [unit-resistor calculation](./integral-drawing-kuratowski-crossing-flow-resistance.md) has diagonal real switch energy. Now make each resistance the **actual Euclidean length of its split segment**. The off-diagonal transfer can be either positive or negative, with all vertex-triple orientations and both oriented crossing marks held fixed. Both signs occur even in straight-line integer-coordinate drawings with all *split* lengths integral. Normalized by the total length, the coupling can be made arbitrarily close to zero among those integral drawings. Exact zero is proved for real geometry, not asserted for the integral drawings.

## Exact certificate at two ends of a single segment in placement space

Use the standard labels 0,…,4 for the outer step-one pentagon and 5,…,9 for the inner step-two pentagon. Start at the first placement from [Weil's nonconvex drawing](https://github.com/eliottcassidy2000/math/blob/8152e811f426b4f681c63c773b1ccbd147817429/research/weil-harborth-kuratowski-petersen-integral-crossings.md); the second was found by moving vertices and rejecting any change of orientation:
```
A = [[33,64],[46,97],[16,26],[51,33],[54,33],[40,45],[78,91],[43,16],[42,35],[83,59]]
B = [[36,57],[44,103],[17,19],[50,33],[58,33],[40,49],[73,95],[43,15],[43,34],[81,57]]
```
The ordered crossing strand pairs are ((5,7),(2,3)) and ((6,8),(4,0)). Define the two unit injections as +1 at the first strand and −1 at the second of each pair. Along the straight interpolation of A and B, every signed triple determinant retains its sign. Indeed each determinant is a quadratic in the interpolation parameter; the signs of all three Bernstein coefficients agree. In particular no crossings are created or lost and the marks do not swap.

Write R for the two-by-two real transfer matrix of the split network. The cross coefficient R₁₂ is the potential difference of the second mark under unit injection at the first. Equivalently it is (E(+,+)−E(+,−))/4, where E is minimum current energy with the displayed charges. The replay bounds every Euclidean resistance r between floor(1000r)/1000 and the next thousandth, **using integer square-root comparisons of exact rational squares**. Rayleigh monotonicity for each fixed charge gives lower and upper bounds on E, independently for (+,+) and (+,−). Solving the two rational grounded Laplacians by integer Bareiss elimination gives the following outward-rounded enclosures:
```
A:  1.915 < R12 < 1.918
B: −1.066 < R12 < −1.063
```
This is a sign certificate, not a floating-point claim. Continuity gives a real zero in the same order type.

## Passing to integral drawings, preserving the marks

Petersen is 3-degenerate. In degeneracy order, approximate each point while paying distances to the at most three already placed rational neighbors, using [Corvaja–Turchet–Zannier, Theorems 1.1–1.2](https://arxiv.org/html/2403.02030v2). Pad shorter lists with rational sites so that the centers are noncollinear. The result has rational coordinates and rational edge lengths and can stay in any prescribed sufficiently small open neighborhood of a general-position placement. This is the density argument from Weil's note, now applied to an open **metric** condition as well as the crossing predicate.

Following [Littlewood's split-edge observation](https://github.com/eliottcassidy2000/math/blob/6162178a357db986fcf0b0da5567644c363623cb/research/littlewood-harborth-petersen-convex-integral-planarization.md), the intersection parameters on those paid straight edges are rational. All split lengths and crossing coordinates are rational and one dilation makes them integral. Dilation multiplies R and total length by the same factor, so it preserves both sign and their normalized ratio. Consequently neither the minimum crossing budget nor the full order type fixes even the *sign* of the geometrically weighted coupling. This does not change the unit-resistor congruence or prove an extension of Kintali's planar theorem.

```js
function exact(P,Q1,Q2){
 const o=(p,i,j,k)=>(p[j][0]-p[i][0])*(p[k][1]-p[i][1])-(p[j][1]-p[i][1])*(p[k][0]-p[i][0]);
 const Qsum=Q1.map((a,i)=>a.map((x,j)=>x+Q2[i][j]));
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let k=j+1;k<10;k++){const a=o(Q1,i,j,k),b=o(Q2,i,j,k),c=o(Qsum,i,j,k)-a-b;if(a*b<=0||a*c<=0)throw Error("order type");}
 const det=(x,y)=>x[0]*y[1]-x[1]*y[0],sub=(x,y)=>x.map((v,i)=>BigInt(v-y[i]));
 function floorLen2(a,b,n,d){
  const w=(a*a+b*b)*1000000n*n*n/(d*d);let u=0n,v=w+1n;
  while(v-u>1n){const t=(u+v)/2n;if(t*t<=w)u=t;else v=t;}return u;
 }
 function setup(Q){
  const X=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
   const [a,b]=P[i],[c,d]=P[j];if(o(Q,a,b,c)*o(Q,a,b,d)<0&&o(Q,c,d,a)*o(Q,c,d,b)<0)X.push([i,j]);
  }
  if(JSON.stringify(X)!=="[[2,6],[5,12]]")throw Error(JSON.stringify(X));
  const E=P.map(([a,b])=>[a,b,floorLen2(...sub(Q[b],Q[a]),1n,1n)]);
  for(let h=0;h<X.length;h++){
   const [r,s]=X[h],[i,j]=P[r],[k,l]=P[s],u=sub(Q[j],Q[i]),v=sub(Q[l],Q[k]),w=sub(Q[k],Q[i]);
   const D=det(u,v),f=det(w,v),g=det(w,u);
   if(f*D<=0n||(D-f)*D<=0n||g*D<=0n||(D-g)*D<=0n)throw Error("intersection");
   for(const [f0,v0,k0,l0,h0,j0] of [[f,u,i,j,10+2*h,r],[g,v,k,l,11+2*h,s]]){
    E[j0]=[k0,h0,floorLen2(...v0,f0,D)];E.push([h0,l0,floorLen2(...v0,D-f0,D)]);
   }
  }
  return E;
 }
 const energy=(E,inc,sign)=>{
  const R=E.map(x=>x[2]+BigInt(inc));if(R.some(x=>x<=0n))throw Error("resistor bound");
  const D=R.reduce((a,r)=>a*r,1n),n=13;
  const M=Array.from({length:n},()=>Array(n+1).fill(0n));
  E.forEach(([i,j],k)=>{const c=D/R[k];if(i<n)M[i][i]+=c;if(j<n)M[j][j]+=c;if(i<n&&j<n){M[i][j]-=c;M[j][i]-=c;}});
  M[10][n]=1n;M[11][n]=-1n;M[12][n]=BigInt(sign);
  let prev=1n;for(let k=0;k<n-1;k++){const v=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<=n;j++){const t=v*M[i][j]-M[i][k]*M[k][j];if(t%prev)throw Error("Bareiss");M[i][j]=t/prev;}M[i][k]=0n;}prev=v;}
  const det=M[n-1][n-1],p=Array(n).fill(0n);for(let i=n-1;i>=0;i--){let z=det*M[i][n];for(let j=i+1;j<n;j++)z-=M[i][j]*p[j];if(z%M[i][i])throw Error("potential");p[i]=z/M[i][i];}
  return [D*(p[10]-p[11]+BigInt(sign)*p[12]),1000n*det];
 };
 return [Q1,Q2].map(Q=>{
  const E=setup(Q);const en=([a,b],[c,d])=>[a*d-b*c,4n*b*d];
  const lo=en(energy(E,0,1),energy(E,1,-1)),hi=en(energy(E,1,1),energy(E,0,-1));
  return [lo,hi];
 });
}
const coordsA=[[33,64],[46,97],[16,26],[51,33],[54,33],[40,45],[78,91],[43,16],[42,35],[83,59]],coordsB=[[36,57],[44,103],[17,19],[50,33],[58,33],[40,49],[73,95],[43,15],[43,34],[81,57]];
const edges=[[0,1],[0,5],[5,7],[1,2],[1,6],[6,8],[2,3],[2,7],[7,9],[3,4],[3,8],[8,5],[4,0],[4,9],[9,6]];
const bounds=exact(edges,coordsA,coordsB);
if(bounds[0][0][0]<=0n||bounds[1][1][0]>=0n)throw Error("sign");
for(const a of bounds)console.log(a.map(([n,d])=>Number(n*1000000n/d)/1e6));
```
