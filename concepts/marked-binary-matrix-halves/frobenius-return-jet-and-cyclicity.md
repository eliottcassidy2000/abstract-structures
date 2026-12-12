# From the two marked tilings to a complete Frobenius jet test

**Proved in an equal-characteristic, invertible local model.** This is a finite comparison test for a putative shtuka package, not a definition of absolute shtuki or a global height argument.

## 1. Retain the registered matrix tensor and its loops

Fix an N-vertex tournament spine and put m=N−1. Each strict tiling carries m(m−1)/2 independent chord bits. An ordered pair in the same labeled frame carries the strict halves of an m×m binary matrix; an original complement line is a smaller subfamily. The [intrinsic frame construction](https://github.com/eliottcassidy2000/math/blob/ab014b69067e413f5c763086cc79a491d05b814c/05-knowledge/results/ramanujan_two_tiling_matrix_product_intrinsic_tournament_frame_20261212.md) realizes integer matrix multiplication as a two-step walk through the registered middle shore. In bilinear or trilinear gluing the diagonal must be a separate register, not silently set to zero after a product.

For the ordinary matrix multiplication tensor tr(ABC), the all-off-diagonal restriction retains exactly the words A_ij B_jk C_ki with i,j,k pairwise distinct. The omitted words consist of three disjoint classes with exactly one equality, plus the fully equal ones. They cost at most 3m(m−1)+m elementary rank-one contractions to restore, over any field. Thus the diagonal-free restriction has the same asymptotic matrix multiplication exponent as the full tensor: full rank is at most its rank plus O(m²), while the restricted tensor already has flattening rank m(m−1) for m≥3: different first-site rows have disjoint supports, and each has a third index available. No particular value of the exponent is used.

## 2. Semilinear composition and seam equivalence

Let k=F_(q^f), σ(x)=x^q and σ(t)=t, and use k[[t]]/(t^(j+1)), j≥1. On the marked module let F=Aσ with A invertible. Compose by multiplying matrices *after* applying the appropriate Frobenius to the middle frame; for example (Aσ)(Bσ)=Aσ(B)σ². A different frame acts by A↦G⁻¹Aσ(G).

Consider F'=(I+t^j E)F with E∈Mat_m(k). Write A₀ for the residue of A and τ(X)=A₀σ(X)A₀⁻¹, a semilinear map. The allowed gauges here are those equal to I modulo t^j, so this is a relative-to-the-lower-frame test. Such a gauge changes E by (τ−1)X. Write N=A₀σ(A₀)…σ^(f−1)(A₀), so τ^f=Ad(N). The linearized f-step return is
```
F'^f = (I+t^j S(E)) F^f,         S(E)=Σ_(i=0)^(f−1) τ^i(E).
```

**Exact return test.** The two semilinear lifts are gauge-equivalent at this jet iff their *full marked f-step return matrices* are conjugate by a gauge equal to I modulo t^j. Indeed return conjugacy is S(E)∈im(Ad(N)−1). Since S(τ−1)=τ^f−1, subtract a suitable coboundary from E and reduce to S(E)=0. Then (τ−1)S(E)=0 implies E∈C(N), the centralizer of N. On C(N), τ^f=1. Finite-field descent gives a k-basis of τ-fixed vectors, so additive Hilbert 90 there says ker(S)=im(τ−1). This argument works even when the characteristic divides f; the finite-field trace is still surjective.

Equivalently one can measure the defect by all contractions
```
E ↦ Tr_(k/F_q) tr(EY),        τ(Y)=Y.
```
The total trace pairing is nondegenerate, τ preserves it, and the orthogonal complement to im(τ−1) is the τ-fixed space. This space lies in C(N) and has F_q dimension dim_k C(N) by the same descent. So exactly dim_k C(N) independent linear field reads are necessary and sufficient on this unrestricted relative jet space.

## 3. Exactly when the spectrum alone works

The characteristic polynomial of F^f is fixed by σ because σ(F^f) is conjugate to F^f by A (where F^f denotes its linear return matrix). Its jet has at most m independent coefficient changes over F_q.

If N is cyclic, meaning its minimal polynomial has degree m, the characteristic coefficients suffice. Their linearizations on a matrix perturbation ZN are the contractions with the coefficients of N·adj(zI−N). These span the same space as I,N,…,N^(m−1); expanding the adjugate gives a triangular change and multiplication by N is an isomorphism since N is invertible. For cyclic N this space is all of C(N). Its trace-perpendicular over k is im(Ad(N)−1), so the exact return test applies. Conversely if N is not cyclic, dim C(N)>m by the invariant-factor decomposition. The relative jet space has too many dimensions for the m spectral coefficients, so some nonzero relative class is invisible to every characteristic coefficient.

For the size-five tilings (m=4), the identity return has 16 jet directions over F_q, not just the 12 off-diagonal directions of the two strict halves. A single marked directed cell supplies a cheap hostile: take A=I and E=cE₁₂ with field trace of c equal to one. Its f-step return gains t^j E₁₂, but its characteristic polynomial is unchanged at this order. The E₂₁ contraction sees the change. The omitted diagonal can also reappear: two opposite off-diagonal steps (I+t E₁₂) and (I+t E₂₁) produce a diagonal term t² E₁₁.

**Replay.** Exhausts every invertible 2×2 residual frame and every 2×2 jet over F₄ with q=2, f=2. It tests return-conjugacy membership against the Frobenius coboundary directly, and covers the case where f is zero in the residue field. Output: 180 frames and 46,080 tests.
```js
const add=(A,B)=>A.map((a,i)=>a^B[i]), zero=[0,0,0,0], one=[1,0,0,1], key=a=>a.reduce((s,x,i)=>s+(x<<(2*i)),0);
function mul(x,y){let z=0;for(;y;y>>=1){if(y&1)z^=x;x<<=1;if(x&4)x^=7;}return z;}
function mat(A,B){return [0,1,2,3].map(i=>{const r=i>>1,c=i&1;return mul(A[2*r],B[c])^mul(A[2*r+1],B[2+c]);});}
function frob(A){return A.map(x=>mul(x,x));}
function inv(A){const d=mul(A[0],A[3])^mul(A[1],A[2]);return d?[A[3],A[1],A[2],A[0]].map(x=>mul(x,mul(d,d))):null;}
const all=Array.from({length:256},(_,x)=>[x&3,x>>2&3,x>>4&3,x>>6]);
let frames=0, tests=0;
for(const A of all){const Ai=inv(A);if(!Ai)continue;frames++;
 const N=mat(A,frob(A)),Ni=inv(N);
 const T=X=>mat(mat(A,frob(X)),Ai), Ad=X=>mat(mat(N,X),Ni);
 const D=new Set(all.map(X=>key(add(X,T(X))))), C=new Set(all.map(X=>key(add(X,Ad(X)))));
 for(const X of all){if(D.has(key(X))!==C.has(key(add(X,T(X)))))throw Error("mismatch");tests++;}
}
const traceExample=add([0,2,0,0],frob([0,2,0,0]));
console.log({frames,tests,traceExample});
```

## 4. What transfers from the OpenAI manuscripts, and what is still missing

The [tensor geometry diagonal argument](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/diagonal.tex) uses exact and compressed networks on the **same external wire ends**: the evaluator reads the controller and the shared boundary and derives a through-identity contradiction. In [arithmetic tensor geometry](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) the finite-place correction and the archimedean small error are handled separately; a field trace combines places only after the tensors are placed on common indices. [Adelic comparison](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex) explicitly needs one pair of embeddings and associated phases for a whole bank of transported tests. Here the common frame and fixed-space test bank are an exact local analog of that requirement, not a proof of the manuscripts' comparison estimates or claimed asymptotic results.

A genuine local shtuka carries a vector bundle and a Frobenius isomorphism off the legs, with modifications at the legs ([Scholze, §7](https://www.math.uni-bonn.de/people/scholze/Rio.pdf#page=15)). This model has a free local module and no poles. The next test is a compatible collection of gauges on overlapping thickened charts, with actual lattices and bounded modification allowed at the legs. Neither the absolute base nor the cross-place comparison and height estimate has been constructed.
