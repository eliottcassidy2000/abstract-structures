# Square-sum edges that admit short two-arm Collatz joins

The [chord-cap census](https://github.com/eliottcassidy2000/math/blob/127db08eebb8f35ea43b02ed39850b813028b037/research/first-25-chord-cap-square-sum-signed-collatz-density.md) shows that the single odd-to-odd step marks only O(√N) square-sum edges on {1,…,N}. Here both endpoints may travel to a meeting; odd and even start sites are allowed, and each arm can independently choose a fixed plus or minus shortcut map for its entire run. A shortcut step is x/2 for x even, (3x+s)/2 for x odd. Count the two arms by their total shortcut length.

For given parity/sign packets of lengths i,j, the meeting equation is F(x)=G(y), where F,G are affine with positive slopes. On the square-sum slice x+y=k² the map F(x)−G(k²−x) has strictly positive slope, so there is **at most one candidate per k per ordered packet pair**. No orbit bounds are needed for the intermediate vertices. There are ≤√(2N) integer k on the board, and ≤4∑_{t≤L}(t+1)2^t≤8(L+1)2^L ordered parity/sign packet pairs with total length at most L. Thus the number of such unordered edges on the entire board, and hence in any chord cap, is O((L+1)2^L√N).

For every fixed 0<δ<1/2, take L=floor((1/2−δ)log₂N). Only O_δ(N^(1−δ) log N)=o(N) edges on the whole board have so short a join. A Hamiltonian square-sum path, if one exists, therefore cannot use such short joins for more than o(N) of its N−1 edges. If every edge had a join, the average minimum total length would be at least (1/2−o(1))log₂ N. This is an exclusion for a proposed shortcut construction, not a square-sum Hamiltonicity result or a Collatz convergence result.

For radius 1440, with the snapped chord from (1440,0) to (1018,1018), exact enumeration gives the following histogram by shortest total length 1,…,16, allowing a zero-length arm and either sign independently:

    0,1,2,1,3,7,4,4,6,9,8,10,14,17,22,27.

There are 977 cap square-sum edges in total. As a named nonzero-two-arm example, 1162→581 and 774→387→581 meet with total length three on the plus rail, and 1162+774=44². This is distinct from the single odd-to-odd minus mark 1283→481.

The counting step uses the same operation as the [Berggren boundary coordinates](https://github.com/eliottcassidy2000/math/blob/9afb6390d669d03fe33906f653e724da2757bb54/07-reflections/berggren-descendant-angle-language-density-and-rxtx-41-echo-codex-20260816.md): keep the branch word, then intersect with a marked slice. Losing the two parity packets makes a literal meeting indistinguishable from a projection coincidence.
