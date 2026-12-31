# Second moment versus actual support

When compressing a directed incidence count T to a simple undirected graph, a diagonal incidence and an off-diagonal multiplicity-two incidence cost differently. For the ordinary tournament flip metagraph let m_CD be the directed marked orbit multiplicity. With D2=sum binom(m_CD,2) and G=T-2E, the exact difference G-D2 equals the diagonal total less diagonal pairs and off-diagonal binom(m_CD-1,2) terms. Only triple-or-higher off-diagonal fibers incur an additional error. The two disjoint twin-edge marks compress to an unordered two-vertex mark on the contracted quotient; overlapping twins compress to one mark. Marked pair orbits are not pairs of marked-edge orbits.

The sharp second-order error is the exact twin total minus asymptotically the number of unordered two-vertex-marked quotients, at size n-2. [Proof and independent small census](https://github.com/eliottcassidy2000/each-problem/commit/e3a61d5f87a12af647b828305e0c4fa02dc62083).
