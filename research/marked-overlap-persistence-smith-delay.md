# The Smith delay separates actual arithmetic relations from finite-depth ghosts

Extend the [rank-two contact-tree calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/e5e5a131b110ff6ea900966beb02fd8099aaaabb/abstract-concepts/marked-overlap-hypergraph-rank-two-depth-tree.md) to arbitrary ambient rank, asking what actually persists as reduction precision grows. This does not assume that pairwise overlap data determines the answer.

Let O be a complete DVR with uniformizer π, and let V:O^n→O^r have named primitive columns representing pairwise distinct generic lines (identical lines can be identified first). Write L=ker V, and s for the largest valuation of a nonzero Smith factor of V. At depth N, let P_N be the pair exchange submodule in (O/π^N)^n and K_N=ker(V mod π^N)/P_N. Ordinary reduction gives transition maps. Let d be the maximum valuation of the ideal of two-by-two minors of any pair of columns, taking d=0 when there is no pair.

**Exact persistence law.** For every N≥1, the image of K_(N+s) in K_N is exactly the image of L in K_N; so is the image from every later level. The bound s is sharp in general, even when all pair overlaps are zero. Moreover the kernel of L→K_N lies between π^N L and π^max(N−d,0)L. In particular the inverse limit of the K_N is canonically L: actual compatible relations are exactly integral relations among the marked columns.

## Proof

In Smith coordinates an active coordinate with factor π^a, a≤s, in a kernel vector at depth N+s is divisible by π^(N+s−a). It reduces to zero at N. The free coordinates lift to an integral kernel vector. Conversely any integral relation lifts at every depth. Passing to the pair exchange quotients proves the image assertion. Importantly this does not choose Smith coordinates as new chart names: the equality is an equality of images of the original marked relation maps.

Each two-column matrix has smallest Smith valuation 0 by primitivity and largest valuation its two-by-two minor depth. Its kernel at N therefore has coordinates divisible by π^max(N−d,0) before any summing of pair exchanges. Thus P_N has the same containment. Since L is a saturated direct summand of O^n, intersecting with L gives the claimed sandwich. For the limit, every compatible family is already in the image of L at each level by the delay assertion. The images are the quotients by the sandwiched kernels, defining the same filtration topology as the powers of π; completeness yields precisely L.

For sharpness take columns e₁, e₂, e₁+e₂+π^s e₃ in O³ with s≥1. Every pair has a unit minor, so all P_N vanish. The three-column Smith factors are (1,1,π^s), and L=0. For N>s and 0≤k<s, the vector π^(N+k−s)(−1,−1,1) is a relation at N+k whose reduction at N is still nonzero. It disappears at the next budgeted precision N+s. The determinant cost is therefore paid by a genuinely three-way relation, invisible in exact pair data.

The resulting data to retain is not a single reduced obstruction group: keep the transition maps and the named persistent image. This controls the local precision required to identify a relation that actually lifts. It neither supplies cross-prime Frobenius compatibility nor bounds the heights of global sections.
