# Two diagonals, three seams, and a common Frobenius gauge

**Scope:** Exact statements for marked binary tiles, matrices and a finite rank-one transport model. This does not identify unmarked tournament classes with matrices or construct an absolute shtuka.

## 1. The overlapping chart is a gluing, not a count of pairs

Number the ports 0,…,n−1. In a marked tournament on n+1 vertices, take the oriented Hamilton spine 0→1→…→n. The free chord (i,j+1) for i<j is a strict triangular cell. Use one tiling for the strict upper half and a second (read transposed) for the strict lower half. The free choices are exactly the n(n−1) off-diagonal bits.

On n+2 vertices, free chords are (i,j+2) for i≤j. This makes each triangle **closed**, with the range-two chords giving its boundary. Glue the upper and transposed lower triangles by equality of their n boundary bits. The legal pairs are exactly all n×n binary matrices: 2^(n²) pairs out of 2^(n(n+1)) independently chosen pairs. This is a fiber product of two charts over a common n-bit boundary. It is not the old complement-edge rule; the two boundary occurrences agree rather than complement each other. [March's staircase calculation](https://github.com/eliottcassidy2000/math/blob/e5b53d4cdac0b9d702c65c38f382ecffd22dfc18/05-knowledge/results/tiling_square_s325.out) identifies the range-two chords, not the last-vertex insertion fan, as the diagonal.

Let J reverse the columns, so J²=I. Applying the same closed or strict codec to AJ cuts the original board on i+j=n−1. The two strict views, in a common outer frame, erase different sets. Together they recover all n² bits if n is even, and all but the center bit if n is odd. This is optimal: the omitted sets intersect in no cell or exactly the center. In the odd case the invisible center loop still matters for later multiplication, since E_cc E_cj=E_cj for j≠c. Separately unmarking the views loses the coordinate alignment on which this argument relies.

## 2. Multiplication is gluing paths through matched ports

The square is the biadjacency table of an oriented relation between two copies of the port set. Over the nonnegative integers, put a finite set of arrows at each cell of size equal to its entry. Composition forms pairs of arrows whose middle ends agree (a pullback over the middle port set), then counts them by external endpoints. Parenthesization just regroups the same triples of composable arrows. Over a general semiring the same rule is the weighted path sum. Boolean composition forgets the size of each fiber; it is not the integer count. This is the [matrix coefficient tensor in OpenAI's pinned Lean source](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/LinearAlgebra/MatrixMultiplication/Tensor/ComplexMatrixTensor.lean): the input and output pairs carry literal equality of the repeated index.

Represent inputs and output in perpendicular frames: X=AJ, Y=BJ. The correct product in that chart is X⋆Y=XJY=(AB)J. The unit in the perpendicular chart is J, not I. The reflexive trace is tr(XJ), whereas tr(X) closes along the reversed pairing and reads the original anti-diagonal. Example at n=2: with A=B=E₁₁ one has X=Y=E₁₂, so XY=0 but XJY=E₁₂. Thus a one-sided reflection is not ordinary conjugation, and omitting the seam changes even the support of the answer.

More generally register columns using permutation matrices P and Q. The input presentations X=AP and Y=BQ compose to XP⁻¹Y=ABQ. With coefficient Frobenius σ, the corresponding marked composition of Aσ and Bσ is Aσ(B)σ²; in output registration R its matrix is XP⁻¹ σ(YQ⁻¹) R. This is a groupoid of changes of frame, not multiplication of unmarked tiling classes.

## 3. A third seam can remove all ambiguity in the port register

Take diagonal matrix units as vertex probes, and take the individual matching cells of the other seam permutations as edge probes. Their generated matrix algebra over any field is the direct sum of full matrix algebras on the connected components of the matching graph. To prove it, products of matrix units follow paths, permutation edges can be traversed in either direction by going around their cycles, and no product connects distinct components. Taking traces against E_ji then reads an arbitrary entry A_ij within a reachable component.

Identity plus reversal makes only the mirror pairs, along with one singleton for odd n. Probe composition cannot cross these components, despite the cut lines crossing geometrically. For n≥3, one extra matching K suffices: fix port 0 and cycle all other ports. Reversal joins 0 to its partner in that cycle, so the graph is connected and its probe algebra is the full matrix algebra. It also removes every simultaneous row/column relabeling preserving the *three named seams*: one commuting with K fixes its unique stationary port 0; commuting with J then fixes J(0); the K-cycle propagates that fixed point to every remaining port. This does not say that reading just the three seam entries of an arbitrary input matrix recovers that matrix: the extra power comes from the allowed compositions of the elementary probes.

## 4. A rank-one test for whether overlap gauges actually glue

Give each oriented edge in a connected port graph an invertible semilinear transport wσ^e over k=F_(q^f); use the inverse transport on a reversed traversal. Parallel edges are allowed and need not share a weight. Compare two assignments with the same exponents. Gauging the vertices by scalars, one can set the coefficients of a spanning tree to 1 in both assignments, without changing the exponents. Tree edges then determine all vertex gauges from a single root scalar. The remaining comparisons are comparisons of rooted loop holonomies. If the loop exponents are e_i and its two coefficients are a_i,b_i, put r_i=b_i/a_i.

**Common-gauge criterion.** These loops admit one root change of frame exactly when the subgroup of k*⋊Z/f generated by (r_i,e_i) projects injectively to Z/f. Indeed a common root g means r_i=σ^(e_i)(g)/g, so the subgroup is the graph of a coboundary. Conversely an injective projection makes the subgroup the graph of a cocycle on the cyclic group of exponents; multiplicative Hilbert 90 makes it a coboundary. If d=gcd(f,e_1,…,e_s), the set of successful root gauges is one coset of F_(q^d)*. Equivalently choose a word in the generators projecting to d, check that its (f/d)-th power is the identity, and check that each generator is the corresponding power of that single word. This is a finite shared-registration test, not a per-loop norm check.

For example over F₄/F₂, take two loops, each of exponent one, and ratios 1 and ω with ω²+ω+1=0. Both ratios separately have norm one and hence pass the single-loop test. Their quotient is (ω,0), up to inversion depending on order, a nontrivial kernel element, so no common gauge exists. This is a concrete failure of gluing despite agreement of both individual norm tags. It complements the [full-matrix relative jet test](https://github.com/eliottcassidy2000/abstract-structures/blob/3e194ceed15996c2d62a8389a32efa8a024c1d84/concepts/marked-binary-matrix-halves/frobenius-return-jet-and-cyclicity.md): move from one return matrix to a shared comparison over a whole set of loops. For absolute shtuki one would still need the actual bases, local lattices with leg modifications, and one compatible system of changes of frame across places.

## Replay

The replay checks 530 small codec inputs, 262,404 integer products, the rigid three-seam frame by exhaustive permutations at sizes 3–8, and all 36 two-loop tests over F₄/F₂.
```js
const I=n=>Array.from({length:n},(_,i)=>i),J=n=>I(n).reverse();
const A=(n,x)=>I(n).map(i=>I(n).map(j=>(x>>(i*n+j))&1));
const col=(a,p)=>a.map(row=>p.map(j=>row[j]));const mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((q,v,k)=>q+v*b[k][j],0)));
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let codecs=0,products=0,frames=0;
for(let n=1;n<=3;n++){
 const j=J(n);
 for(let w=0;w<(1<<(n*n));w++){
  const a=A(n,w),aw=col(a,j);
  const upper=[],low=[];
  for(let i=0;i<n;i++)for(let k=i;k<n;k++){upper.push(a[i][k]);low.push(a[k][i]);}
  let l=0, b=I(n).map(()=>I(n).map(()=>0));
  for(let i=0;i<n;i++)for(let k=i;k<n;k++){b[i][k]=upper[l];b[k][i]=low[l++];}
  if(!eq(a,b))throw Error("chart");
  const hidden=I(n).flatMap(i=>I(n).filter(k=>i===k&&i===j[k]).map(k=>[i,k]));
  if(hidden.length!==n%2)throw Error("axes");
  codecs++;
  for(let v=0;v<(1<<(n*n));v++){
   const b=A(n,v), bw=col(b,j);
   if(!eq(mul(col(aw,j),bw),col(mul(a,b),j)))throw Error("product");
   products++;
  }
 }
}
function gen(a){return a.length<=1?[a]:a.flatMap((v,i)=>gen(a.filter((_,j)=>i!==j)).map(b=>[v,...b]));}
for(let n=3;n<=8;n++){
 const j=J(n),k=I(n).map(i=>i===0?0:i===n-1?1:i+1);
 let c=0;
 for(const p of gen(I(n)))if(I(n).every(i=>p[j[i]]===j[p[i]]&&p[k[i]]===k[p[i]]))c++;
 if(c!==1)throw Error("frame");frames++;
}
let gauge=0;
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let e=0;e<2;e++)for(let f=0;f<2;f++){
 // F4*: multiplicative logarithms mod 3, Frobenius negates them.
 const g=[[a,e],[b,f]],seen=new Set(["0,0"]),todo=[[0,0]];
 for(let i=0;i<todo.length;i++){const [x,k]=todo[i];for(const [y,l] of g){
   const z=[(x+(k?3-y:y))%3,k^l];if(!seen.has(z.join(","))){seen.add(z.join(","));todo.push(z);}
 }}
 const noKernel=todo.every(([x,k])=>k||x===0);
 const common=[0,1,2].some(t=>a===(e?t:0)&&b===(f?t:0));
 if(common!==noKernel)throw Error("gauge");gauge++;
}
console.log({codecs,products,frames,gauge});
```
