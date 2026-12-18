# Chorded cap: residue occupancy is exactly what breaks triangle balance

Source cards: [Farey determinant orientations](./first-25-farey-determinant-character-tournament-atlas.md), [octant shear and Gauss discrepancy](https://github.com/eliottcassidy2000/math/blob/d928023fbfe7e53a33c2b85615c899f39cd79278/research/littlewood-pell-octant-chord-young-cap-chan-pak-144.md), [Collatz marks in the same octant cap](https://github.com/eliottcassidy2000/math/blob/127db08eebb8f35ea43b02ed39850b813028b037/research/first-25-chord-cap-square-sum-signed-collatz-density.md), and [the independent size-21 mixed tournaments](https://github.com/eliottcassidy2000/math/blob/0c40a710e2467affc7b2cec094c227e6b497cd7c/research/mixed-paley-two-prime-tournament-clocks-four-types.md).

In the pictured right-angle construction the two rectangle diagonals have length b. The diagonal from the origin to the circle is the radius, so R=b. If d joins the outer radius endpoints, then d has length √2 R. The four perimeter edges of the region between the inner and outer chords are a,b,c,d. The outer chord is x+y=R. This is distinct from the *octant chord* from (R,0) to (S,S), S=floor(R/√2), which gives the smaller skew cap. For integer R, if E is the number of unweighted quadrant lattice points strictly beyond the outer chord but inside the disk, the complete disk has 4E+2R²+2R+1 points. Subtract the exact triangular count (R+1)(R+2)/2 from the quadrant count, then reflect and correct the axes and origin.

## A sharp extra invariant beyond the cell count

Keep primitive lattice points in either cap and reduce their directions modulo a prime p=3 mod 4. Write w_i for the fiber sizes over the p+1 projective directions. Between different fibers orient by the determinant sign of chosen representatives; within a fiber omit edges. Put C_ij=χ(det(v_i,v_j)) and let D=diag(w). This is a multipartite graph, not a tournament unless all w_i=1. Keep the choice of one direction sign s_i per fiber. The number of eligible undirected triangles is U=Σ_(i<j<k)w_i w_j w_k. Its directed cyclic count is exactly

    U/4 + (1/4) Σ_(i<k) w_i w_k s_i s_k (C D C)_ik.

For each triangle, the cycle indicator is one quarter of 1 plus the three products of consecutive signed edges. Grouping by the two outer endpoints gives the formula. If every fiber is nonempty, the count is independent of all sign choices **iff the w_i are all equal**. Indeed independence forces every quadratic sign coefficient to vanish. Hence C D Cᵀ is diagonal, say L. Since C Cᵀ=pI, multiplication on the right by C gives p C D = L C. In each row all but the diagonal entry of C are nonzero, so all w_j outside that row's index agree; varying the row forces equal weights. Conversely equal weights give C D C=-pwI. Thus uniformity of the direction fibers, not their total size or the unmarked Boolean adjacency on directions, is exactly the obstruction.

There is also a clean comparison at 21. The unit-determinant graph is K₄ × K₈, the direct/tensor product, not complete. Orient it by the p=3 character only. Its sign matrix is C₃⊗(J₈−I₈), so the square vanishes on every edge. Consequently every vertex switching gives precisely one quarter of the 1,344 eligible triangles cyclic, i.e. 336. This is not a fifth mixed tournament on 21 vertices: the carrier has 32 projective directions with nonedges.

## Exact cap checks

In the octant retain 0≤y≤x, x²+y²≤R², gcd(x,y)=1. Use Sx+(R−S)y>SR for the octant chord or x+y>R for the outer chord. Below, the latter is still scanned in the octant to avoid changing the scan domain. Order directions by x/y=0,1,…,p−1, then infinity. The p=3 octant cap has weights (133,136,132,133) at R=144 and (12358,12376,12342,12366) at R=1440. Their cyclic count ranges over 2,334,948–2,405,704 and 1,886,092,443,576–1,891,288,290,528 respectively. Outer-chord weights at those radii are (449,453,435,456) and (44967,44978,44828,44970). Neither chord is uniform. The mod-7 scan also shows nonuniformity on both caps at both radii.

Gauss counts the unmarked boundary, the determinant calculation reads the occupancy of projective directions, and the signed Collatz condition marks a sparse subset of arithmetic edges. The equality criterion explains why the unmarked count cannot directly furnish the triangle balance of the quotient tournament model. It does not evaluate Hamiltonian path counts or imply Chan–Pak or Collatz. Next: pin a Hamilton-path statistic that changes while the cap size and each sign-independent statistic are fixed.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const mod=(a,p)=>(a%p+p)%p;
function audit(R,p,outer){
 const S=Math.floor(Math.sqrt(R*R/2)), w=Array(p+1).fill(0);
 for(let y=0;y<=S;y++)for(let x=y;x*x+y*y<=R*R;x++){
  if((outer?x+y<=R:S*x+(R-S)*y<=S*R) || gcd(x,y)!==1)continue;
  if(y%p===0)w[p]++;else {for(let a=0;a<p;a++)if(mod(a*y-x,p)===0){w[a]++;break}}
 }
 const C=Array.from({length:p+1},(_,i)=>Array.from({length:p+1},(_,j)=>{
  const d=mod(i===p?(j===p?0:1):j===p?-1:i-j,p);
  if(!d)return 0;for(let e=1;e<p;e++)if(e*e%p===d)return 1;return -1;
 }));
 let lo=Infinity,hi=-Infinity,T=0;for(let i=0;i<=p;i++)for(let j=i+1;j<=p;j++)for(let k=j+1;k<=p;k++)T+=w[i]*w[j]*w[k];
 for(let s=0;s<(1<<p);s++){
  const Q=(i,j)=>C[i][j]*((s>>i^s>>j)&1?-1:1);let cyc=0;
  for(let i=0;i<=p;i++)for(let j=i+1;j<=p;j++)for(let k=j+1;k<=p;k++)if(Q(i,j)===Q(j,k)&&Q(j,k)===Q(k,i))cyc+=w[i]*w[j]*w[k];
  lo=Math.min(lo,cyc);hi=Math.max(hi,cyc);
 }
 return {R,S,p,w,T,lo,hi};
}
for(const R of [144,1440])for(const p of [3,7])for(const outer of [false,true])console.log({outer,...audit(R,p,outer)});
```
