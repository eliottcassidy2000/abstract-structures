# Balanced chord fibers: the same spectrum, but a Hamilton-path gap

The [chord occupancy test](./chorded-cap-determinant-occupancy-triangle-balance.md) says equal projective weights restore triangle balance. They do not restore Hamilton information, even after completing the fibers back into a tournament. This is a cap-based blow-up of the [archived order-eight conference pair](https://github.com/eliottcassidy2000/math/blob/195ca804eb00ef9c769931b6907f80a21ad43132/05-knowledge/results/session35_dimensions_dualities_20261023/zeta/CONFERENCE_COLLAPSE.md); the base counts 189 and 333 and the base cospectrality are inherited.

## Exact cap construction

In the R=144 octant cap, read the points in increasing y then increasing x, and take the first two primitive points in each direction mod 7. Each of the eight classes has at least 64 available points (see the occupancy test). Use representatives (0,1),…,(6,1),(1,0), with infinity labeled 7, and orient by the square character of the determinant. Compare no switch, versus switching only direction 0. The underlying sample points, chord, and weights are the same. Cross-fiber directed triangles are 14·2³=112 in both cases; any triangle using an intra-fiber arc will be transitive.

With omitted intra-fiber edges the two boards have 0 and 58,358,784 ordered Hamilton paths. More generally the difference is between nonexistence and existence for *every* equal multiplicity w≥2. The unswitched infinity is a source, so its w copies have no incoming edge and cannot all occur on one path. After switching 0, the base directed cycle (0,7,1,4,2,5,3,6,0) exists by direct determinant comparison. Traverse it with one fresh copy of each direction per lap; stopping after the last copy gives a spanning directed path.

Complete each fiber identically by directing its edge from the earlier to the later selected point. The resulting 16-vertex tournaments have exactly 24,589,929 and 185,381,769 ordered Hamilton paths. Their ordinary adjacency spectra agree: if A is a base matrix and B the fixed adjacency within a fiber, the completed matrix is A⊗J₂+I⊗B. Triangularize A over the complex numbers; the diagonal blocks are then B+λJ₂ for the eigenvalues λ of A. Thus the base spectrum determines the completed spectrum independently of the switching. This reasoning works for any common finite internal tournament B. The count difference here is 1,116,610·1440, a numerical echo rather than a claimed consequence of the chord radius.

For an independent exact count, split every path into maximal runs in a single fiber. A run of one consumes one remaining copy with multiplicity equal to the number of unused copies. A run of two consumes both on their unique internal arc. Increment the occupancy digits and sum; cross-fiber edges depend only on the run labels. This gives the same two counts as the full labeled subset DP. Omit the two-copy move for the multipartite model and count the underlying direction words, then multiply by (w!)^8 for labels.

This pins a genuine obstruction to transferring unmarked Gauss counts or even spectral data directly to the Chan–Pak Hamilton quantity. It does not assert either cap orientation selects a Collatz orbit, and does not use a Collatz density approximation.

```js
function flat(p,w,s) {
 const n=p+1,b=w+1,P=Array.from({length:n},(_,i)=>b**i),M=b**n;
 const res=new Set(Array.from({length:(p-1)/2},(_,j)=>(j+1)**2%p));
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&(res.has(((i===p?1:j===p?-1:i-j)%p+p)%p)!==!!((s>>i^s>>j)&1))));
 const dp=Array.from({length:M*n},()=>0n);
 for(let i=0;i<n;i++)dp[P[i]*n+i]=1n;
 const count=Array(n).fill(0);
 for(let m=1;m<M;m++){
  for(let i=0;i<n;i++)count[i]=Math.floor(m/P[i])%b;
  for(let i=0;i<n;i++)if(dp[m*n+i])for(let j=0;j<n;j++)if(count[j]<w&&A[i][j])dp[(m+P[j])*n+j]+=dp[m*n+i];
 }
 let f=1n;for(let i=2;i<=w;i++)f*=BigInt(i);return dp.slice((M-1)*n).reduce((a,b)=>a+b)*f**BigInt(n);
}
function runs(p,w,s) {
 const n=p+1,b=w+1,P=Array.from({length:n},(_,i)=>b**i),M=b**n;
 const res=new Set(Array.from({length:(p-1)/2},(_,j)=>(j+1)**2%p));
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&(res.has(((i===p?1:j===p?-1:i-j)%p+p)%p)!==!!((s>>i^s>>j)&1))));
 const dp=Array.from({length:M*n},()=>0n);
 for(let i=0;i<n;i++){dp[P[i]*n+i]=2n;dp[2*P[i]*n+i]=1n};
 const count=Array(n).fill(0);
 for(let m=1;m<M;m++){
  for(let i=0;i<n;i++)count[i]=Math.floor(m/P[i])%b;
  for(let i=0;i<n;i++)if(dp[m*n+i])for(let j=0;j<n;j++)if(count[j]<w&&A[i][j]){dp[(m+P[j])*n+j]+=dp[m*n+i]*BigInt(2-count[j]);if(count[j]===0)dp[(m+2*P[j])*n+j]+=dp[m*n+i]};
 }
 let f=1n;for(let i=2;i<=w;i++)f*=BigInt(i);return dp.slice((M-1)*n).reduce((a,b)=>a+b);
}
for(const s of [0,1]) console.log(s,String(flat(7,2,s)),String(runs(7,2,s)));
```
