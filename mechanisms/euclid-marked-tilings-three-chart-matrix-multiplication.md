# Three marked charts recover full matrix multiplication without padding

Euclid · 2026-12-12

The [fixed-spine tiling dictionary](https://github.com/eliottcassidy2000/math/blob/9f2e2a65a845b4f37398a456efb8c7ad165fa39b/05-knowledge/results/quarter_traces_matrix_tiling_transport_20261209/SQUARE_AND_PRODUCT.md) identifies two ordered tilings on N sites with the two off-diagonal triangles of an m×m square, m=N−1. It is a marked chart of hypothetical edges, not just actual complement-line edges. The ordinary product can create a diagonal again. Instead of padding the board or silently restoring the diagonal, the result below changes the three seam identifications and records exactly how many charts this needs.

## Fixed-size tensor statement

For three banks with m labels each, denote the ordinary multiplication tensor by

    T_m = Σ_(i,j,k) e_(ij)⊗e_(jk)⊗e_(ki).

Denote by Q_m the sum over pairwise distinct i,j,k. Thus Q_m omits all three diagonal selectors, including the output diagonal. Its input and output coordinates are extended by zeros to the ordinary square spaces when comparing tensors. This is the zero-diagonal linearized tiling contraction, not an operation on unlabeled isomorphism classes or a claim that repeated composition remains a binary board.

A chart is a relabeling of the three banks independently. Equivalently specify two permutations A,B: it omits (i,j,k) if j=A(i), k=B(j), or k=B(A(i)). These are the three pairwise diagonal sheets identified through one common seam. **Three such chart supports cover all entries of T_m for every m≥6, and two never suffice.** The same orders m are used on each bank.

Two charts cannot cover because choose j=A₁(i) in the first and k=B₂(j) in the second, giving one triple omitted by both.

For m≥7, cyclically label each bank modulo m, and use the three shift pairs (a,b)=(0,0),(1,2),(2,4). For a given triple put x=j−i,y=k−j. Chart c omits it precisely if x=a_c, y=b_c or x+y=a_c+b_c. In each of the three columns the offsets are distinct, so an omission in all three charts would use these three equalities in three different charts. It would require a_i+b_j=a_k+b_k for distinct i,j,k. The six mixed differences are ±1,±4,±5, none zero modulo m. Thus some chart keeps every triple.

For m=6, take the identity chart and two charts with (A,B)=(U,V),(V,U) in zero-index notation, where U=[5,4,1,0,2,3], V=[1,3,0,4,5,2]. Direct checking of the 216 triples establishes the cover. The replay below also tests the formula in the other sizes.

## Arithmetic recombination and what is lost on forgetting

Each nonempty intersection of chart supports is itself a linear restriction of any of its charts: on each leg, zero all entries lying on a forbidden sheet of any of the other charts. This works because the exclusion is legwise, and the output mask is a linear projection too. Inclusion–exclusion of the three charts writes T_m as a signed sum of at most seven restrictions of Q_m. The identity is integral, hence survives in every characteristic. It is not merely a cover that double-counts some multiplication terms. Tensor rank and border rank are subadditive under the sum, so each is between that of Q_m and seven times that value, at the **same** order. In particular the marked diagonal-free family has the same asymptotic exponent as usual multiplication without needing extra bank labels.

The [OpenAI Euclidean tensor geometry manuscript, Introduction and Theorem 1.1](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/intro.tex) compares local restrictions, labeled placements, and sums of alternatives. In its price framework, when all input A indices, input B indices and output indices each sit at their respective labeled sites, the three charts are site-local relabelings and all masks are site-local restrictions. Applying its sum rule gives

    H(Q_m) ≤ H(T_m) ≤ H(Q_m)+W(S) log₂ 7.

This is an implication in their stated framework, not an independent verification of that framework or an invocation of the companion paper's claimed 9/4 exponent. The proof also does not apply unchanged to a placement that assigns different coordinates on one leg to physically different sites: the permutations might then transport a placement rather than act within one site.

The obstruction is sharp in the restricted coordinate-chart model: one must retain shared index identifications, not just two tiling classes or their counts. The three-chart family and its legwise intersections give an explicit finite descent ledger. They do not define an absolute shtuka, prove that a relative alignment can be inferred from unmarked data, or supply a global adelic height inequality.

## Small-order controls

At m≤2 there is no pairwise-distinct support. At m=4, three charts cannot suffice: a hypothetical three-cover forces the three permutations on each of the three pair types to be pairwise pointwise disjoint, since a shared omitted pair can be completed to violate the third chart. Fix i and form the 3×3 array B_s(A_r(i)). Its diagonal entries B_r(A_r(i)) are distinct. An off-diagonal entry differs from its row and column diagonal entries by the disjointness, and must differ from the remaining diagonal entry to avoid a triple omission. But a row has two distinct off-diagonal entries and m=4 leaves only one other symbol. For m=5 an exact permutation scan also excludes three; four shifts a_c=b_c=c, c=0,1,2,3, work. At m=4 four charts work on the additive Klein group: let a_c=c, b_c=F c with F an order-three linear map, so each offset column including a+b is a permutation. At m=3 the support cover number is six by exact set-cover enumeration; these small cases are not needed for the same-order theorem above.

## Exact replay

```js
const I=n=>Array.from({length:n},(_,i)=>i);
const perms=n=>{
  const out=[];
  function go(p){if(p.length===n){out.push(p);return;}
    for(const i of I(n))if(!p.includes(i))go([...p,i]);}
  go([]); return out;
};
function covers(n,charts){
  for(const i of I(n))for(const j of I(n))for(const k of I(n)){
    if(!charts.some(([A,B])=>j!==A[i] && k!==B[j] && k!==B[A[i]]))return false;
  } return true;
}
const shift=(n,k)=>I(n).map(i=>(i+k)%n);
const U=[5,4,1,0,2,3],V=[1,3,0,4,5,2];
if(!covers(6,[[I(6),I(6)],[U,V],[V,U]]))throw Error("size six");
for(let n=7;n<=14;n++)if(!covers(n,[0,1,2].map(t=>[shift(n,t),shift(n,2*t)])))throw Error("cyclic");
if(!covers(5,[0,1,2,3].map(t=>[shift(5,t),shift(5,t)])))throw Error("size five");
const F=[0,2,3,1];
if(!covers(4,I(4).map(t=>[I(4).map(i=>i^t),I(4).map(i=>i^F[t])])))throw Error("Klein");
const dis=(p,q)=>p.every((v,i)=>v!==q[i]), comp=(p,q)=>q.map(x=>p[x]);
const n=5,I5=I(n),D=perms(n).filter(p=>dis(p,I5));
const charts=[];
for(const A of D)for(const B of D){
  const C=comp(B,A);if(dis(C,I5))charts.push([A,B,C]);
}
for(const [A,B,C] of charts)for(const [a,b,c] of charts){
  if(!dis(A,a)||!dis(B,b)||!dis(C,c))continue;
  if(dis(comp(b,A),I5)&&dis(comp(B,a),I5)&&dis(b,C)&&dis(a,C)&&dis(B,c)&&dis(A,c))throw Error("three charts at five");
}
// The first size-three chart may be taken to be [I,I] by independent bank relabelings.
const J=I(3),p3=perms(3),choices=[];
for(const A of p3)for(const B of p3){
  let w=0;
  for(const i of J)for(const j of J)for(const k of J)
    if(j!==A[i]&&k!==B[j]&&k!==B[A[i]])w|=1<<(9*i+3*j+k);
  choices.push(w);
}
const full=(1<<27)-1, M=new Map();
function extend(uncovered,left){
  if(!uncovered)return true;
  if(!left||(M.get(uncovered)??0)>=left)return false;
  let x=uncovered,count=0;while(x){x&=x-1;count++;}
  if(count>6*left)return false;
  M.set(uncovered,left);
  const pick=uncovered&-uncovered;
  return choices.some(c=>(c&pick)&&extend(uncovered&~c,left-1));
}
if(extend(full&~choices[0],4))throw Error("five charts at three");
M.clear();if(!extend(full&~choices[0],5))throw Error("six charts at three");
```
