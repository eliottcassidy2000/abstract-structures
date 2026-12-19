# The closed additive boundary for graph marginal resets

This sharpens the [many-factor pseudoforest construction](https://github.com/eliottcassidy2000/math/blob/dc9b623ff149c3e64ce6f7b282f1eaa5d3bf3b43/research/marked-tower-graph-reset-exact-many-factor-penalty.md) and the [strict additive-separation version](https://github.com/eliottcassidy2000/abstract-structures/blob/18878a8d7d58b7e539accfc6e0ed00c3d88f5f77/abstract-concepts/marginal-reset-graph-inverse-series-positivity-penalty.md). In particular, the threshold can be closed even where the initial inverse series has already changed.

Let a finite simple graph have pairwise coprime labels ≥2 on its edges and the product of incident labels as each vertex modulus. Decompose the edges as B⊔T, where T is a spanning subgraph with one cycle per component. Let S=∏_(a in B)[a] and D=deg S=∑_(a in B)(a−1). **If every T-label is at least D, the exact extra span is D, with unique optimal correction S up to scale.** The weak inequality here assumes |B|≥2. With one deleted label the proof gives the same conclusion under strict inequality. The empty case costs zero.

## Proof

As in the source, the root polynomial is L=∏_v[M_v]/∏_e[a_e]. Orient the kept cycles cyclically and tree edges outward. Each vertex then has one T-factor in its denominator, and SL is the product of the nonnegative ratios [M_v]/[a_in(v)]. Thus degree D is attainable.

Normalize a candidate multiplier H by trimming any initial zero powers of x. The constant and leading coefficients of H are positive because L is monic, reciprocal and has constant one. Let F=LH≥0 coefficientwise, and let f_j be its coefficients. Since L is reciprocal, reversing H converts F into its reverse; averaging the two allows us to assume H symmetric with h_0=h_r, for r=deg H, and f_0=h_0>0. To prove uniqueness for the original unsymmetrized H, it suffices to force f_1,...,f_(D−1) to vanish for the symmetric candidate: both the original and reflected F have nonnegative coefficients, so those coefficients also vanish in each.

Put A=SL. If all T-labels exceed D, A=1 mod x^(D+1) because every vertex modulus is at least its incoming label. Use the identity **SF=AH**. It says h_D=∑_(j=0)^D S_(D−j) f_j≥h_0, excluding r<D. At equality degree r=D and h_D=h_0, all f_j with 1≤j≤D vanish since all coefficients of S are positive, giving H=h_0S. Without symmetrizing, applying the same inequality in reverse also gives h_D=h_0.

Now suppose the smallest kept label equals D. The label is unique, and each vertex modulus is greater than D: a vertex whose incoming label is D on an attached leaf could have M_v=D. In that case [M_v]/[D]=1 and the factor cancels; more generally if any vertex modulus equals D, the single matching numerator cancels the single denominator at degree D and the strict-prefix proof above still applies. Indeed two such vertices would be endpoints of the same D-edge and both have degree one, which cannot lie in a unicyclic T-component. Otherwise A=1+x^D mod x^(D+1).

For r<D the coefficient of SF=AH at D gives ∑_(j=1)^D S_(D−j) f_j=0. Thus H=h_0(S−x^D) and r=D−1. But the constant coefficient of that truncation is one and its last coefficient is |B|≥2, contradicting symmetry.

For r=D, symmetry now gives h_1=h_(D−1). In degrees strictly below D, the identity SF=AH gives h_j=∑_(k=0)^j S_(j−k) f_k. Since S_1=S_(D−1)=|B|, comparing j=1 and j=D−1 yields
```
f_1 = S_(D−2) f_1 + Σ_(k=2)^(D−1) S_(D−1−k) f_k .
```
Here S_(D−2)=S_2>1 (at least two geometric factors, and pairwise coprime labels imply at least one is ≥3). Hence f_1,...,f_(D−1) vanish. For the unsymmetrized candidate, both F and its reverse have those zeros. Therefore H agrees with h_0 S through degree D−1 and with h_D S in reverse through degree D−1; their overlap and positivity of S give h_0=h_D. This proves uniqueness.

## Exact contact example

In K4 assign edge labels in order 01,02,03,12,13,23 as 3,7,8,11,13,17. Delete 01 and 02. The four remaining edges are a triangle with one attached leaf, and the smallest kept label is 8, exactly D=(3−1)+(7−1). Vertex moduli are (168,429,1309,1768). Root-count span 3618 becomes exactly **3626**. Direct integer series convolution verifies 3626 coefficients with total mass 8,576,568 and initial coefficients 1,0,0,0,0,0,0,0,1.

## Three archival checks

- [March spectral skeleton](https://github.com/eliottcassidy2000/math/blob/273126d184503acec170f8d6cb8ac248abb165aa/04-computation/skeleton_spectral_n5.py): trace alone forgets the matrix entries. The endpoint comparison here likewise needs named coefficients h_1 and h_(D−1); knowing the root count or even total profile mass won't replace them.
- [August labeled response polynomials](https://github.com/eliottcassidy2000/math/blob/12a2b658ba28b7a936d63f57b59fc5afcc1c5b1c/07-reflections/labelled-response-polynomials-gap-graphs-and-boundary-targets-20260825.md): their literal readout distinguishes support of possible correction terms from actual cancellation. Here SF=AH keeps the labeled coefficient where the first kept edge enters.
- [November affine ribbon audit](https://github.com/eliottcassidy2000/math/blob/6bc553be233b392534c6d6e3d387e22223621e17/session197/ribbon-small-affine-audit/RIBBON_SMALL_AFFINE_REVIEW.md): retain initial and seam data when using an eventual response model. Here truncating just before the boundary would miss the degree-D spike, which is handled separately rather than assumed absent.

The binary-wall analogy is that endpoint and reciprocal constraints can recover information hidden by phase marginals. This graph sampling result makes no claim about prime-gap cooling.
