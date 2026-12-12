# Defect-free odd-order growth must jump from n to 2n+1

The [random fan detector](regular-fan-variance-doubly-regular.md) identifies doubly regular tournaments as the boards where the next fan cost has zero variance. Now ask how far one must grow to **return** to zero variance, while preserving every old comparison. For a doubly regular tournament on n≥3 vertices, the minimum larger doubly regular extension has order **2n+1**. In particular two-vertex stair steps can never give a sequence of nested defect-free boards.

Use the skew sign convention S_ij=+1 for i→j, −1 for j→i, and S_ii=0. For a doubly regular tournament S1=0 and S²=J−nI. The identities follow by comparing signed common-neighbor counts; conversely they imply double regularity. Write the larger skew matrix in blocks
```
[ S    C ]
[−Cᵀ   D ].
```
Let t be the number of new vertices. The upper-left block of the defining squared identity gives CCᵀ=tI. The old and new regularity equations give C1_t=0. Thus n orthogonal rows live in a (t−1)-dimensional space, so t≥n+1. The paired fans cannot pay this rank requirement, no matter how their ports are arranged.

**Sharp construction and provenance.** Use C=[−1, S+I] and D=[[0,−1ᵀ],[1,−S]], where the 1 vectors have length n. Substitution in the block equations gives a regular skew sign matrix satisfying the squared identity at order 2n+1. This is the tournament form of skew-Hadamard doubling, from [Reid and Brown's doubly regular tournament / skew-Hadamard correspondence](https://doi.org/10.1016/0097-3165(72)90098-2). The new point here is the sharp minimum for an *induced*, defect-free extension and the marked-interface test below, not a priority claim for doubling.

**Exact recognition at equality.** When t=n+1, the rows of C together with the all-ones row form a Hadamard matrix. Conversely start with any such marked Hadamard block and dimension t=n+1. Put r=Cᵀ1_n. There is at most one compatible D, namely
```
D = [r 1_tᵀ − 1_t rᵀ − Cᵀ S C]/t.
```
This follows from SC+CD=J_(n,t), CᵀC=tI−J_t, and D1_t=r. It is skew, has those required row sums, and satisfies the remaining squared identity. One way to see the latter: in the orthonormal decomposition spanned by the constant vector 1_t/√t and the normalized rows of C, D is [[0,−1_nᵀ],[1_n,−S]] and C has blocks [0,√t I]. Block multiplication gives the identity in that basis. Thus the sole remaining test for an actual tournament is that each off-diagonal entry of the reconstructed D be ±1. A Hadamard matrix alone need not pass the test. This exhibits an exact determinant/entry constraint from keeping the marked seam, not just its order.
