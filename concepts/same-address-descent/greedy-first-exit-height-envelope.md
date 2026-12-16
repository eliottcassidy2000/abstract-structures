# First-exit carry: keep the mark and price it sharply

**Map.** Take the parity-prefix tower and a marked seed of height x. The boundary reads only slope; the actual comparison additionally reads an affine carry. Do not split the first hit from the seed it belongs to.

**Operation.** A surviving prefix imposes a staircase lower bound on cumulative odds. The latest-possible odds occur simultaneously on the minimum staircase and maximize each term of normalized carry. A prescribed literal prefix simply adds its cumulative height to the lower envelope. This turns the symbolically invisible layer into an exact integer cap.

**Smallest useful distinction.** Two seeds may have the same eventually merged tail without sharing their first drop, just as a marked loop can survive a refinement that leaves unmarked strong-tournament reachability unchanged. A changed smooth atlas does not supply the arithmetic mark.

**Result and scope.** Sharp wordwise envelope at every depth. Exact all-seed first-drop/first-coefficient-exit agreement through 32,768 steps when the coefficient exit exists in that window. No assertion of universal exit. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/dca66478eaea3a3c100e93386d681baf588cb396/research/collatz-first-exit-greedy-carry-and-marked-boundary.md). Related atlas: [same address](README.md), [rooted size change](../rooted-size-change/README.md), [compactness versus exit](../compactness-vs-construction/README.md).
