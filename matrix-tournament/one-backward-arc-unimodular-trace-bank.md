# One reversed arc gives a complete literal tournament trace bank

This complements [the prime-power trace reduction](https://github.com/eliottcassidy2000/math/commit/ca7c0576a8e0e663501767a8a4c999aeb12459f0). The trace can lose precision without the individual tournament being difficult to build: on one labelled n-vertex spine, n−2 one-arc flips already detect every integral linear identity among traces of lengths 3 through n, at every modulus.

For 3≤j≤n, let T_j have all arcs increasing along 1,…,n except j→1. Let P_t count primitive directed closed walks of length t modulo rotation. Let E be the (n−2)×(n−2) matrix whose row j reads the traces of T_j at lengths 3,…,n.

**Theorem.** The bank [P_t(T_j)] is unimodular over the integers. The ordinary trace bank E is integrally equivalent to diag(3,4,…,n). Consequently, all congruence identities among the length-3-through-n traces that hold on these n−2 boards hold on every tournament of order n. The universal coefficient precision of a trace combination can likewise be read from just these boards. No bank of fewer than n−2 literal boards can certify every such identity simultaneously over all precisions.

## Proof

Put m=j−2. Any closed walk must use the only backward arc j→1; the other vertices of that walk are increasing paths from 1 to j. There are no such walks using a vertex above j. Group primitive cycles by the subset of the m intermediate vertices they use. On a chosen set of k intermediate vertices, the corresponding induced marked tournament is canonical, so the number c(t,k) using all k vertices depends only on t and k. Therefore
```
P_t(T_(m+2)) = sum_{k=1}^{t-2} c(t,k) binom(m,k),
c(t,t-2) = 1.
```
The latter identity is forced: if a t-step closed walk uses t vertices it is simple, and its increasing path through the chosen interior vertices is unique. Thus the primitive evaluation bank is the product of the lower unitriangular binomial matrix indexed by m,k and the upper unitriangular counts matrix indexed by k,t−2. Both inverses are integral.

The divisor identity F_t = tr(A^t) = sum_{d|t} d P_d has no terms at d=1,2. Hence E is the primitive evaluation bank times diag(3,…,n) times the upper unitriangular divisor-incidence matrix. This proves the integral equivalence. A linear trace combination vanishes modulo M on this bank iff every primitive coefficient vanishes modulo M. The latter criterion applies on every tournament. It also detects the minimum p-adic valuation over evaluations or over Boolean coefficients, since the Boolean evaluation and coefficient lattices are integrally equivalent by ordinary subset Möbius inversion. For minimality choose a prime bigger than n, where the trace functions on the bank are linearly independent. Fewer than n−2 readings cannot detect their entire space.

The raw Smith diagonal is the invariant-factor sorting of 3,…,n, not necessarily 3,…,n in that order. In particular for each prime p the elementary valuations, with zeros, are exactly the multiset of valuations of the integers 3,…,n. This gives information about the linear trace bank, not surjectivity of the trace vectors of individual tournaments.

## Exact long-power equality

For precision p^r replace t by the effective index d obtained by truncating the p-part of t at p^(r−1). If both effective indices d,d′ fit (at most n), two trace functions agree on all n-vertex tournaments iff d=d′ or both d,d′≤2. Indeed, for distinct indices with larger d≥3 the primitive coefficient at d in the difference is ±d, a nonzero class; the literal bank detects it. Thus universal (all orders) prime-power trace aliasing is exactly p-part truncation plus the loop/digon exception. For a composite modulus apply that criterion separately to each prime power; this requires no assertion about a fixed order smaller than an effective index.

## Hamilton and Collatz side read

The same literal boards have exactly H(T_j)=1+2^(j−2) Hamiltonian paths. Besides the increasing path, a path using the flipped arc is two increasing runs, one ending at j and the other starting at 1. Every intermediate vertex can independently be assigned to either run, and vertices above j are forced into the second. In the shortcut Collatz convention (odd: (3h+1)/2; even: h/2), all these counts for j≥4 descend below their start in exactly two steps because H is 1 mod 4. The j=3 count is 3 and first descends in four steps. Thus a family with complete linear trace-testing power can have extremely uniform first descent. This is a concrete contrast, not a convergence or realizability theorem for general tournaments.

## Replay (Node.js)

```js
const n=9;
function tr(j){
  const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,k)=>
    BigInt(i===j-1&&k===0 || i<k&&!(i===0&&k===j-1))));
  let B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,k)=>BigInt(i===k)));
  const F=[0n];
  for(let t=1;t<=n;t++){
    B=B.map(row=>A[0].map((_,k)=>row.reduce((s,v,i)=>s+v*A[i][k],0n)));
    F[t]=B.reduce((s,row,i)=>s+row[i],0n);
  }
  return F;
}
const P=[];
for(let j=2;j<=n;j++){
  const F=tr(j), R=[0n,0n,0n];
  for(let t=3;t<=n;t++){
    let v=F[t];for(let d=3;d<t;d++)if(t%d===0)v-=BigInt(d)*R[d];
    if(v%BigInt(t))throw Error("primitive value");
    R[t]=v/BigInt(t);
  }
  P[j-2]=R;
}
for(let t=3;t<=n;t++){
  let col=P.map(R=>R[t]);
  for(let k=1;k<=n-2;k++){
    col=col.slice(1).map((x,i)=>x-col[i]);
    if(k===t-2&&col[0]!==1n || k>t-2&&col[0]!==0n)throw Error("triangular");
  }
}
console.log("unitriangular primitive bank through",n);
```
