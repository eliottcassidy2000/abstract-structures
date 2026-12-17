# Exact shared-basis transport gap for a rail of unimodular flags

The [classical marked-join calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a30b5513180c78a73ea29f19392b3fe6c8e94b81/research/marked-join-loss-transport-entropy-classical-flag.md) makes the bound exact for one flag using a basis adapted to that flag. It does not give a single basis for simultaneous flags. For
\[
 B_n=\begin{pmatrix}n&n+1\\n+1&n+2\end{pmatrix},\qquad n\in\mathbb Z,
\]
every intrinsic marked join index is 1, since the full matrix is unimodular and its first column is primitive. If a finite nonempty family of indices has diameter \(d\), the best **shared integral basis** has worst-case minimum supported transport entropy exactly
\[
\log\bigl(\max(1,\lfloor d/2\rfloor)\bigr).
\]
Hence the gap grows without bound even when **all** prime-weighted join losses vanish. A common exact basis exists precisely for diameter at most 3. Each flag is allowed to choose its own transport after the shared basis is fixed.

## Proof

For a unimodular matrix X, let K(X) be the least positive magnitude of its two matching products. The entropy is concave in the transport weights, whose supported polytope has the allowed matchings as its vertices. Thus the minimum entropy equals log K(X). If X has a zero entry, a triangular matching gives K(X)=1. If X has no zero entries, the two signed products are nonzero integers whose difference is ±1; hence the products have the same sign and their magnitudes differ by 1. In particular, the magnitude of every entry is at most K(X)+1.

First compare I and B_N for N≥2. In a common integral basis their matrices are C and D=C B_N. Put K=max(K(C),K(D)). We show N≤2K:

- If C has a zero entry, some row of C is a signed coordinate row, so the corresponding row of D has entries of absolute value ≥N, including one ≥N+1. D cannot have a zero: it would lie in the other row and force a determinant of magnitude ≥N. Thus K≥N.
- If C has no zero but D does, one row (x,y) of C satisfies either N(x+y)+y=0 or (N+1)(x+y)+y=0. The sum w=x+y is nonzero, so |x|≥N+1. Thus again K≥N.
- Otherwise both matrices have no zeros. Choose a row (x,y) of C with w=x+y nonzero and change row sign if necessary so w≥1. We have y=w−x≥w−(K+1). The second entry of the corresponding row of D is (N+1)w+y≥(N+2)w−(K+1); its upper bound K+1 implies N≤2K.

For two extreme indices m<n with d=n−m≥3, normalize the first matrix to I. Up to a signed change of the ambient axes (and a column sign in I), the other matrix becomes B_(d−1): directly
\[
 B_m^{-1}B_n = \begin{pmatrix}1-d&-d\\d&1+d\end{pmatrix}.
\]
This gives K≥ceil((d−1)/2)=floor(d/2). For d<3 use K≥1.

Conversely choose a single coordinate change \(C_k=\bigl(\begin{smallmatrix}1&-1\\k+1&-k\end{smallmatrix}\bigr)\). Its determinant is 1. The rows of \(C_kB_n\) are \((-1,-1)\) and \((n-k,n+1-k)\). For K≥1 its minimum matching magnitude is ≤K exactly when \(-K-1\le n-k\le K\) (if a product vanishes, use the other, of magnitude 1). An interval of length 2K+1 contains the entire rail at K=max(1,floor(d/2)); for example take k=m+K+1. This upper witness works for every index between the two extremes, without reordering or mixing the named columns. There is no arithmetic obstruction in the local joins: the obstruction is purely the demand for the *same* archimedean coordinate basis.

A finite sanity check exhausts 776,424 combinations of endpoints and gauges with entries between −8 and 8, and verifies the explicit optimizer on all 561 endpoint pairs in that run:
```js
const b=n=>[n,n+1,n+1,n+2];
const cost=([a,b,c,d])=>Math.min(...[a*d,b*c].filter(Boolean).map(Math.abs));
const mul=([a,b,c,d],[u,v,w,x])=>[a*u+b*w,a*v+b*x,c*u+d*w,c*v+d*x];
const G=[];
for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(let c=-8;c<=8;c++)
for(let d=-8;d<=8;d++)if(Math.abs(a*d-b*c)===1)G.push([a,b,c,d]);
let count=0, cases=0;
for(let m=-8;m<=8;m++)for(let n=m;n<=m+32;n++){
 const K=Math.max(1,Math.floor((n-m)/2)),k=m+K+1;
 for(const C of G){if(Math.max(cost(mul(C,b(m))),cost(mul(C,b(n))))<K)throw Error("lower");count++;}
 const C=[1,-1,k+1,-k];let exp=0;
 for(let i=m;i<=n;i++)exp=Math.max(exp,cost(mul(C,b(i))));
 if(exp!==K)throw Error("witness");cases++;
}
if(count!==776424||cases!==561)throw Error("counts");
```

## Archive transfer tests

- [Frieze carry minors](https://github.com/eliottcassidy2000/math/blob/f0b6e24d1f82a38b04b1bf2391e37aaa1e1e1a79/01-canon/theorems/THM-4604-collatz-words-are-the-reducible-locus-carries-are-the-extension-cocycle-and-traces-only-hear-the-tuning.md): each Collatz word can trivialize its carry at its own anchor, but distinct words need not share one. Replace "does each have an adapter?" with "what is the best common adapter?" Here an explicit shared shear is optimal and depends on extreme separation.
- [Denominator–carry local/global split](https://github.com/eliottcassidy2000/math/blob/b0a9f5d672024893c2d25fd0dd6e6712aa496f96/05-knowledge/results/procgen_localglobal_20260930_lrc_collatz_primes.md): the archived gate test keeps the valuation sieve distinct from Archimedean constraints. Here every valuation is zero yet the real price is positive from diameter 4 onward.
- [Five-return marked phase replay](https://github.com/eliottcassidy2000/math/blob/28557ba34ec489de5a8b46411827c1486601bb41/05-knowledge/results/five_return_fermat_aliquot_20261208/replay.cjs): separate the joint comparison from identifying each local return; the two extremes of the shared interval already determine the best price, so adding interior marks is harmless, whereas adding a new extreme can increase it.

This is a rank-two classical test of the published [matrix-condition expression](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/Auxiliary/G/GlobalArithmeticModelStructure.lean#L46-L53). It is not an obstruction to its inequality (overpricing is permitted), a construction of an absolute shtuka, or a source identification of the unpublished definition.
