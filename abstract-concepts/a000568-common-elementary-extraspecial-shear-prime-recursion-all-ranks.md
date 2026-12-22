# Common elementary/extraspecial invariant prime tournaments in every rank

**Exact marked-action enumeration**, extending [Riemann's p³ intersection](https://github.com/eliottcassidy2000/math/blob/edc685891a75cdb204592e03bbd4c3a3fbb60962/research/riemann-a000568-common-abelian-heisenberg-prime-tournament-intersection.md) and [Erdős's equal-cycle-index discrepancy](https://github.com/eliottcassidy2000/math/blob/383f21bd69c3917dcf869c9ab328eed079b1ab09/research/erdos-a000568-equal-cycle-index-different-prime-tournaments-heisenberg-p-cubed.md). It counts common labeled boards under two specified regular actions, not unmarked A000568.

Let p odd, X=F_p^a,Y=F_p^b,Z=F_p. On V=X+Y+Z act by elementary translations and all shears (x,y,z)->(x,y,z+f(y)), f in Y*. Write B(a,b) for the number of invariant labeled tournaments and C(a,b) for their prime (indecomposable) count. For the exponent-p extraspecial group on (x,y,z) with a=b=d, multiplication (x,y,z)(x',y',z')=(x+x',y+y',z+z'+x·y'), its left action together with the elementary regular action generates exactly this group of translations and shears.

The exact total is

    B(a,b) = 2^((p^(a+b)+(p-1)p^a-1)/2).

Indeed y=0 gives p^(a+1)-1 fixed nonzero differences; y!=0 has p^a(p^b-1) orbits, each free in the z coordinate. Negation pairs distinct orbit classes.

## Two-parameter recursive prime count

Let B0(s)=2^((p^s-1)/2), P0(s) the prime count for the elementary action on F_p^s; P0(1)=B0(1), since tournaments of prime order have no nontrivial module under the regular action. The terminal singleton is dimension zero and P0(0)=1. The exact elementary recurrence is

    P0(s)=B0(s)-sum_{1<=k<s} [s choose k]_p B0(k) P0(s-k).

Here and below [n choose k]_p is the Gaussian binomial coefficient. For shear action C(a,0)=P0(a+1), and for b>=1:

    C(a,b)=B(a,b)
      -sum_{k=1..a} p^k [a choose k]_p B0(k) C(a-k,b)
      -sum_{0<=i<=a,0<=j<=b,(i,j)!=(a,b)}
         [a choose i]_p [b choose j]_p p^((a-i)j)
         B(i,j) P0(a+b-i-j).

Why: the highest proper strong module through zero is a translation subgroup, hence a vector subspace K stable under every shear. It is unique for any decomposable invariant board, by the strong-module chain/unique maximal partition argument used in the cited p³ proof. The internal board on K is arbitrary under its induced action, and the quotient board on V/K must be prime. Conversely lexicographic substitution of these invariant boards yields the invariant tournament with this maximal proper module: modules of the quotient would contradict primality, and a maximal proper module partition is unique. The recursion separates two exact module families.

1. K does not contain Z. Shear stability forces K inside the fixed space X+Z, because a vector with y!=0 generates the whole Z under shear differences. For dimension k, projection onto X is injective: there are [a choose k]_p possible projections and p^k graphs of linear maps into Z. K is internally elementary and the quotient retains shear type (a-k,b). This is the first sum.
2. K contains Z. Its image in X+Y has intersection of dimension i with X and image of dimension j in Y. Choose those subspaces; the remaining extension is a linear map from the j-space to X modulo the i-space, with p^((a-i)j) choices. Restriction of the full shear family to that image yields all linear forms on the j-space; thus the internal action has type (i,j), while on the quotient all shears vanish and the dimension is a+b-i-j. This is the second sum, excluding K=V.

These cases exhaust stable subspaces. The quotient and inner orientation choices are independent because each off-module arc is determined by its quotient orientation. This proves the recursion.

## A genuinely new rung and asymptotic

At p=3,d=2 (243 vertices) there are 562949953421312 common invariant boards; exactly 560750891668992 of them are prime and 2199061752320 decomposable. This is the common intersection, distinct from the count under either action separately. At d=1 the formulas reduce to the cited closed formula (72 common prime boards at p=3; 4161600 at p=5).

At fixed d>=2 as p grows, or fixed odd p as d grows, the dominant decomposable locus is the central line Z. Its term is B(0,0) P0(2d), asymptotic to 2^((p^(2d)+p-2)/2): the nonprime elementary fraction tends to zero, as the union bound over proper subspace modules is at most p^O(d²) times the largest product B0(k) B0(2d-k). All other terms have combined exponents at most

    (p^(2d-1)+p+(p-1)p^d)/2,

up to harmless constants; for the first sum use k>=1 and k<=d, and for the second sum except Z use 1<=i+j<=2d-1. This loses a positive order-p^(2d) amount compared to the line Z term in either asymptotic. Polynomial-in-p subspace factors (or p^O(d²) at fixed p) cannot offset it. Hence the common decomposable fraction is asymptotic to

    2^(-(p-1)(p^d-1)/2).

This shows the precise central obstruction surviving the commutator-controlled intersection after the p³ special case.

## Exact recurrence replay

```js
function bin(n,k,p){if(k<0||k>n)return 0n;let a=1n,b=1n;for(let i=0;i<k;i++){a*=p**BigInt(n-i)-1n;b*=p**BigInt(k-i)-1n}return a/b}
function solve(p){
 const B0=d=>2n**((p**BigInt(d)-1n)/2n);let P0=[1n];
 function P(d){if(P0[d]!==undefined)return P0[d];let s=B0(d);for(let k=1;k<d;k++)s-=bin(d,k,p)*B0(k)*P(d-k);P0[d]=s;return s}
 const B=(a,b)=>2n**((p**BigInt(a+b)+(p-1n)*p**BigInt(a)-1n)/2n),memo=new Map();
 function C(a,b){let key=a+","+b;if(memo.has(key))return memo.get(key);
  if(b===0){let x=P(a+1);memo.set(key,x);return x}
  let v=B(a,b);
  for(let k=1;k<=a;k++)v-=p**BigInt(k)*bin(a,k,p)*B0(k)*C(a-k,b);
  for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){if(i===a&&j===b)continue;v-=bin(a,i,p)*bin(b,j,p)*p**BigInt((a-i)*j)*B(i,j)*P(a+b-i-j)}
  memo.set(key,v);return v
 }
 return {B,C,P}
}
let s=solve(3n),t=solve(5n);
if(s.C(1,1)!==72n||t.C(1,1)!==4161600n||s.B(2,2)!==562949953421312n||s.C(2,2)!==560750891668992n)throw Error("recurrence");
```
These are evaluations of the proved recurrence, not enumeration of every board at order 243.

## Three historical lenses

- [March S20gb sign representation of graph automorphisms](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/dark-tournaments-and-the-sign-representation.md): an edge-orientation action is a group representation, not a degree parity count. Here the actual generated shear action is essential; no unproved dark-metagraph adjacency assertion is imported.
- [June S509 A000568 projection-defect tower](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-a000568-isoclass-analogy-s509.md): the marked carrier retains distinctions lost in the unmarked count. Our recursion counts on the intersection of two explicit actions, before forgetting either.
- [June S587 fold-divisibility sieve](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-fold-divisibility-sieve-s587.md): an entire family of observer-linked shields can share one denominator. Here every stable module with nonzero Y projection must contain the named center, giving the sharp two-family classification.

No unordered tournament census, Moore graph existence result, or Pollock implication is asserted.
