# Endpoint cycle budgets for arbitrary subsets

Use the [endpoint rotation channel](https://github.com/eliottcassidy2000/math/blob/f38ec607436e7c09801b77ba387fc70043f83432/research/chanpak_endpoint_rotation_joint_gate_20261214.md). Write C for the number of Hamilton cycles modulo rotation, H for total Hamilton paths, and a,b for the start/end counts. Each cycle contributes n closing paths and its omitted arc is the reverse of each path's endpoint pair. Thus closing routes are a sum of C permutation matrices, but each permutation is a **single cyclic permutation**. The marked closing matrix must cross every nontrivial vertex cut at least C times in each direction. A transportation solution with row and column sums C is not automatically enough.

For a set S of s vertices, let e(S) be the number of arcs of all Hamilton cycles with both endpoints inside S, counted with multiplicity across cycles. Then the following exact decomposition and bounds hold for every nonempty proper S:
`a(S)+b(S)=2s C+ (open-start count on S)+(open-end count on S)`
and
The clean marked inequality is
`a(S)+b(S)-M(S,S) <= H-[(n−2s)C+e(S)]`.
Indeed the left side counts paths with at least one endpoint in S, and the term in brackets counts closing paths entirely outside S. It is always nonnegative since a Hamilton cycle has exactly n arcs, and the arcs incident to S number 2s minus its internal arcs. Similarly M(S,S)≥e(S). In particular an unmarked necessary condition, using at most two endpoints in S for each open path, is
`a(S)+b(S) <= 2H-2(n−s)C`.
For singleton S the stronger marked bound above specializes to the usual H−(n−2)C because M(S,S)=e(S)=0. All constraints on the reverse path direction follow by swapping rows and columns.

There is also a strict cut certificate useful without knowing e(S): for nonempty proper S, the closing mass inside S is ≤(s−1)C, by the single-cycle property. Thus a candidate closing transportation on a known orientation that would force more than (s−1)C within S cannot lift. At C=1, an integral closing matrix is a permutation; checking these cut conditions forces literal cyclicity (any disconnected permutation has a closed orbit). At larger C this is a necessary test, not a decomposition theorem into Hamilton cycles. For example, on six vertices use two internal directed triangles: six-by-six row/column regularity alone does not forbid a block-diagonal closing matrix made solely from the triangles. The cut rule rejects it even before path entries are supplied.

Practical use: for fixed endpoint data and plausible C, bound closing mass by the corresponding M cells when supplied, forbid wrong arc directions, and impose the cut capacity. A failed cut rejects simultaneous gluing. It does not rule out H as a tournament total in general, and it provides no arithmetic implication for the Gilbreath wall.
