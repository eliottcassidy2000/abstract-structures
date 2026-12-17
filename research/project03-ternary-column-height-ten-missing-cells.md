# At modulus 3·2^k the sharp one-error height misses ten cells, with one exceptional depth

At height H=N/4 for N=3·2^k, k≥4, the complete missing-cell list consists of the [four half-height axial and diagonal cells](https://github.com/eliottcassidy2000/abstract-structures/blob/cf42063bd0a4e2719f8c3298b2fe28103b660fcf/research/project03-one-error-all-binary-depths-and-four-unreadable-cells.md), plus six new axial cells: binary slope zero with any nonzero or infinite ternary slope, and their coordinate swaps. At k=2 these same ten cells are missing. At k=3 there are two more: (binary slope 1, ternary slope −1) and (binary slope −1, ternary slope +1).

The six new holes have a physical explanation. If the binary slope is zero, y is divisible by n=2^k, and |y|≤3n/4 forces y=0. That can only give ternary slope zero. The same reasoning after exchanging the coordinates handles the infinite binary slope.

## Completeness for large k

Use the short lattice vector and primitive representative argument in the linked four-cell proof. For N≥192 all its bounds for h≥8 and for h=4 or 6 still apply. A nonprimitive shortest vector of odd height below eight can now have height only three: entries divisible by 3 have maximal magnitude a multiple of 3. Up to reflections and swap this vector is (3,0) or (3,3). In the axial case the binary slope must be zero. If the q-direction were also zero, the vector (1,0) would already be in the lattice, a contradiction. This is one of the six new holes. For (3,3), the binary slope is 1. For the corrected primitive basis vector z+tw, the two box inequalities at height H give an interval of length (N/2−N/3)/3=N/18>2. The vector w vanishes mod 3, so the primitivity requirement discards at most one parity class of t. A primitive representative therefore exists. For shortest height two, the four existing missing-cell arguments apply verbatim: the axial coordinate cannot reach N/2, and a diagonal equality at N/4 would make both entries divisible by 3. Unit shortest vectors fit by the same pigeonhole bound. This leaves only k=2,3,4,5 for finite checking.

```js
const m=(x,n)=>(x%n+n)%n;
function inv(a,n){for(let t=1;t<n;t++)if(a*t%n===1)return t;throw Error("unit");}
for(let k=2;k<=5;k++){
 let n=2**k,H=3*n/4,S=new Set();
 for(let x=-H;x<=H;x++)for(let y=-H;y<=H;y++){
  if(!((x|y)&1))continue;
  const X=m(x,3),Y=m(y,3);if(!X&&!Y)continue;
  let i=(x&1)?m(y*inv(m(x,n),n),n):n+m(x*inv(m(y,n),n),n)/2;
  let j=X?X*Y%3:3;S.add(4*i+j);
 }
 const E=[[n/2-1,2],[n/2,0],[n/2+1,1],[5*n/4,3],[0,1],[0,2],[0,3],[n,0],[n,1],[n,2]];
 if(k===3)E.push([1,2],[n-1,1]);
 for(let i=0;i<3*n/2;i++)for(let j=0;j<4;j++)
  if(S.has(4*i+j)===E.some(([a,b])=>a===i&&b===j))throw Error([k,i,j]);
}
```

This closes the sharp-height full-cell availability classification separately from minimizing the *number* of reads at q=3. The six-distinct-omission-column construction cannot be transferred literally to a four-column register.
