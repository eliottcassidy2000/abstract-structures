# Ternary two-erasure capacity from balanced parabola secants

In the Recamán matching-layer model over \(\mathbb F_3\), the maximum surviving translation rank after losing any two matchings is
\[
 \binom{h-1}{2}-2k
\]
whenever \(q=3^k,\ k\ge2,\ 6\le h\le q,\ 3\mid h,\ h(h-1)>3^{2k-1}-1\). In particular this holds at every \(h=3^k\) for \(k\ge2\). It gives rank 24 at 9 layers, 319 at 27, and 3152 at 81. Separate exact witness rows below fill the finite range \(10\le h\le15\). This is a readout result, not a mechanism for regenerating a tournament or selecting the next ordinary automorphism group.

## Necessary projective budget

Use the [circulation criterion](https://github.com/eliottcassidy2000/math/blob/379714b79be3fd911bf8794eacbfdcc8a55333b3/research/nemenyi-recaman-packed-layers-two-erasure-capacity.md). Let \(U\) be the incidence kernel of \(K_h\) over \(\mathbb F_3\). After deleting two oriented coordinates \(e,f\) the new cycle space is their common zero space in \(U\). Evaluation on \(e,f\) is surjective on \(U\), since deleting the two edges leaves a connected graph and lets one balance either edge through the remaining paths. Therefore a quotient \(U/N\) is recovered after all two-coordinate deletions precisely when the two evaluations are independent on \(N\) for every pair. Thus
\[
  \binom h2 \le (3^{\dim N}-1)/2.
\]
The stated inequality rules out \(\dim N\le2k-1\).

## Explicit witness with \(2k\) rows

In \(\mathbb F_q\), choose \(h/3\) distinct cosets of one fixed \(\mathbb F_3\)-line \(\{0,d,-d\}\), with \(d\ne0\). These are the layer addresses \(X\). Put a nonzero weight \(w_x=\pm1\) on each address, constant on each coset, with the sum of the **coset** signs zero in \(\mathbb F_3\). Such signs exist whenever there are at least two cosets: the number of plus signs can be chosen in any prescribed class mod 3 from \(0,\ldots,h/3\). The three weighted moment sums \(\sum w_x,\sum w_xx,\sum w_xx^2\) all vanish. For the first two, each coset contributes zero itself; for the third, each coset contributes \(-d^2\) times its sign.

On oriented edges set
\[
 c_{xy}= w_x w_y \bigl(x-y,\ x^2-y^2\bigr)\in
 \mathbb F_q^2\cong\mathbb F_3^{2k}.
\]
The columns are antisymmetric and balance at each layer by those three moments. Every column is nonzero and no two distinct unoriented edges have the same projective point. Indeed ternary proportionality means equality up to sign only; removing the \(\pm1\) weights recovers the difference up to sign, and dividing the second component by the first recovers the sum. These determine the unordered pair because 2 is a unit. The \(2k\) component rows are circulations, and their span cannot have smaller dimension by the necessary projective budget.

Exact arithmetic replay checked all columns and all balances at the following sizes: 6, 9, 18, 21, 24, 27, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78, 81. For \(k=2,3,4\) field models use respectively \(t^2+1,\ t^3-t-1,\ t^4+t+2\) over \(\mathbb F_3\); irreducibility for these test instances was independently checked by verifying every nonzero residue has an inverse. These checks are not needed by the infinite proof.

## Explicit finite certificates for ten through fifteen

Every integer in the arrays is a vector whose little-endian base-three digits are its components. The arrays contain edges among leaves \(1,\dots,h-1\), lexicographically, oriented from smaller to larger. The verifier reconstructs the star from layer 0 by divergence. The largest rank covered by each certificate is \(\binom{h-1}{2}-5\); four projective rows would provide only 40 directions. No optimality assertion is made for the 16-layer case.

```python
V = {"10":[225,224,19,213,43,202,127,170,33,15,81,29,174,79,235,10,146,136,157,116,152,186,46,121,107,142,23,234,125,193,72,203,35,9,98,154],"11":[198,27,136,63,170,81,88,147,37,87,18,24,6,14,120,200,194,217,190,205,178,164,138,241,182,96,8,102,187,34,235,30,73,31,100,168,57,232,140,125,10,121,105,181,188],"12":[74,72,62,199,138,240,118,79,189,65,197,103,176,239,83,20,76,211,71,202,218,107,23,50,225,193,108,51,140,168,78,119,121,90,165,232,45,101,95,188,210,156,15,8,128,224,19,13,171,43,166,25,144,215,12],"13":[198,74,107,191,233,217,82,97,28,220,202,12,210,141,98,50,99,201,66,122,236,199,109,187,31,179,30,182,207,101,132,112,139,194,73,183,54,78,225,108,43,45,166,4,5,111,204,176,129,208,238,94,67,124,162,186,21,121,178,76,46,72,219,57,120,154],"14":[131,24,145,189,176,34,241,178,199,156,224,26,74,50,216,124,48,35,194,173,117,172,88,76,187,148,203,49,195,170,7,223,222,133,219,67,52,227,81,2,237,174,20,61,94,42,25,213,8,141,214,6,166,17,118,126,102,78,212,66,201,183,109,181,116,169,168,206,186,87,144,73,125,15,235,152,158,30],"15":[132,11,39,241,238,44,91,137,3,225,196,33,185,230,68,176,59,53,135,88,2,69,25,49,102,159,118,55,105,231,232,188,31,184,120,191,218,157,42,15,36,96,89,186,180,163,9,194,130,46,79,30,229,61,117,220,50,107,101,145,150,104,192,138,207,242,173,217,143,215,16,113,164,35,108,86,87,227,40,43,10,64,158,202,22,212,200,149,66,160,24]}
from itertools import combinations
def vec(x):
    return [(x // 3**i) % 3 for i in range(5)]
def verify(h, W):
    D = [[0]*5 for _ in range(h)]
    all_cols = []
    pairs = list(combinations(range(1,h),2))
    assert len(W) == len(pairs)
    for (i,j), c in zip(pairs,W):
        v = vec(c)
        all_cols.append(tuple(v))
        for k in range(5):
            D[i][k] = (D[i][k]+v[k])%3
            D[j][k] = (D[j][k]-v[k])%3
    all_cols.extend(map(tuple,D[1:]))
    assert all(any(v) for v in all_cols)
    signs = {min(v, tuple(-a%3 for a in v)) for v in all_cols}
    assert len(signs) == h*(h-1)//2
    return len(W)-5
assert [verify(h,V[h]) for h in range(10,16)] == [31,40,50,61,73,86]
```

## Archive connections

- [Signed ternary Golay centroids](https://github.com/eliottcassidy2000/math/blob/c275ecc75826257b8c213ef6e4a1d746eff3e265/05-knowledge/results/hadamard_ternary_golay_11_centroid_signed_stabilizer_20261212.md): the old chart uses the midpoint to recover affine movement but only retains a global scalar symmetry. Here difference up to sign plus the same midpoint reconstructs the entire unordered edge.
- [Asymmetric pinwheel factor pairs](https://github.com/eliottcassidy2000/math/blob/6af5cbf52cc0a5404bbf203e5024cd7618abfd88/research/mondrian-asymmetric-pinwheel-opposite-products-and-minimum-distinct-counts.md): opposite areas are recovered from sum and product, whereas retaining only one symmetric statistic loses a seam. The exact analogous inverse here uses sum and squared difference, with the orientation ambiguity absorbed by projectivization.
- [Knight weave and parity scaffolds](https://github.com/eliottcassidy2000/math/blob/6df5f0c1b267d97d59209f77555b5484d7a32172/05-knowledge/results/chessboard_weave_20261006.md): parallel tracks can carry their own geometry yet must satisfy a balance condition to glue. Here two affine lines work by opposing signs; three same signs work in characteristic three. The resulting balanced tracks permit a literal signed-triple construction rather than relying on a matching-size analogy.
