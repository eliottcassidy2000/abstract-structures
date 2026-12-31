# Pointwise obstruction to nonexpansive nearest projection onto a convex tournament cut

For the source cut 1|6 let the 7-tournament T have row out-neighbor masks (114,92,1,5,12,30,60), bit j marking i→j. Its outdegrees are (4,4,1,2,2,4,4). The distance to the cut chart is two: installing a source at v costs 6−outdeg(v) before the remaining edges are considered. Therefore the full list of nearest cut classes comes from making one of 0,1,5,6 a source and leaving its complement unchanged.

The four complement masks, compressed in increasing order, are:

    0: (46,0,2,6,15,30)
    1: (56,1,3,6,14,30)
    5: (50,60,1,5,12,28)
    6: (50,28,1,5,12,30)

The last three are isomorphic. The first and second have distance 3. Here is a direct labeled replay:

    from itertools import permutations
    X=(114,92,1,5,12,30,60)
    def card(v):
        a=[u for u in range(7) if u!=v]
        return tuple(sum(((X[i]>>j)&1)<<k for k,j in enumerate(a)) for i in a)
    def d(A,B):
        return min(sum(((A[i]>>j)^(B[p[i]]>>p[j]))&1
                       for i in range(6) for j in range(i+1,6))
                   for p in permutations(range(6)))
    assert d(card(0),card(1))==3
    assert d(card(1),card(5))==d(card(1),card(6))==0

Adding a common source preserves distance. If a bijection fails to send source to source, exchange the images of the source and the mistaken preimage. The edge joining these two vertices saves one error. For any third vertex, the new internal error is the XOR of the two old errors on edges to this pair and is at most their sum. Hence the exchange strictly improves the bijection. This is the single-endpoint instance of [source-sink uncrossing](https://github.com/eliottcassidy2000/each-problem/commit/2e724de048d4ea2dd32d4a6d7b0c28a8439e5348).

Thus the convex cut chart has exactly two nearest classes P,Q for T, at distance two each, with distance three between them. Mapping T to either expands its distance to a fixed point of the chart by a factor 3/2. This defeats even the pointwise nearest-choice inequality against chart points, not merely a coherent choice across adjacent outside points. It leaves open a nonexpansive retraction allowed to use non-nearest images.
