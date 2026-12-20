# Three modular interval sums certify the observed 47-wheel row 110, and two cannot

Use the full bands, parities, start at 3, and odd-prime divisibility tests through 47 of [Neményi’s exact four-component analysis](https://github.com/eliottcassidy2000/math/blob/47b46cb76da276cdd251b0cf62e11d426f387f78/research/nemenyi-gilbreath-row110-exact-four-pair-omission-matching.md). The target is the actual integer row 110 at 262,144 half-gaps, not worst-case row identification. Allow a query of the sum of half-gaps on one contiguous interval, either exactly or modulo a specified modulus. Other raw data are not supplied. The exact minimum is **three** on the actual transcript, even allowing adaptive queries and giving exact interval sums.

Let p_i be the prime at cut i, with p_0=3. An interval [i,j) gives (p_j-p_i)/2, and the difference between any alternative’s answer and the actual answer is the difference of the two endpoint half-displacements. Components have singleton endpoint layers, hence displacements from distinct independent components have disjoint interior rank supports.

## Three yes/no congruences

Check whether the half-gap sum is 1 modulo 3 on each of

    [149680,149686), [0,202316), [0,224659).

The actual endpoint primes for the first interval are 2010653 and 2010727; the other right endpoints are 2784491 and 3117431. These values compute the claimed three residues, all 1; the queries reveal only an equality bit. At the four marked cuts in ascending order, the possible half-displacements are respectively 0 or −2, 0 or +2, 0 or −2, 0 or −2. These are read directly as twice the difference of truncated bitmask popcounts (least significant bit first). The first interval detects either marked displacement: its difference is 0, 2 or 4, so the residue agrees only when both marks agree. The other intervals separately require the last two marks to agree. Checking the 54 active path configurations leaves eight, all giving the same actual integer row. Inactive components cannot move these marked cuts or change the seed. The tests need not accept every tape giving the same row.

## Why two exact sums cannot work

For each component, take its single-component bad alternative from the four-pair note. Their nonzero half-displacements, on contiguous interior cut intervals, have signs −,+,−,− and magnitude 2. Every one of these four alternatives must be detected. An interval sum can detect at most two of them, through its two endpoints. Two queries therefore must match the four components in disjoint pairs of marked endpoints. Some pair consists of two negatives. Apply the two corresponding single-component moves together. They are compatible since the components are independent; the half-displacements at both endpoints of that interval are −2 and cancel, while neither endpoint of the other query moves. The combined tape still gives a different row: every pair of negative components includes one of the two disjoint output ranges controlled by the third or fourth component. Thus the pair of exact answers agrees with the actual answers on a bad tape. For an adaptive strategy, apply this to the two queries along its actual answer path. The same proof covers interval equality or modular queries, which reveal less.

This lower bound is specific to a measurement with two unweighted endpoints. A noncontiguous sum with freely chosen marked pieces is a different observer. A separate endpoint shift obstructs minimal triples for a linked tape with a unique terminal state; a triple in the independent-band model does not contradict either conclusion.

## Separate archive transfers

- [Three-tile Mondrian frame](https://github.com/eliottcassidy2000/math/blob/c11300ae133bc1e5d2b514e1c48814525500190a/research/mondrian-infinite-three-tile-closure-ladder.md): the recursive extension preserves the inside only after recording the frame interfaces; likewise a test between named cuts can bypass the individual interior reads.
- [Collatz chord flats](https://github.com/eliottcassidy2000/math/blob/ec8e89b5063af7b73b1c83afcbb2397cc82452a6/05-knowledge/results/collatz_maximal_cancellation_flats_chord_graph_20261210.md): an arithmetic cancellation has to be checked along its named pairing; equal endpoint shifts are a genuine blind spot here, not two independent failures.
- [Marked wild-break Schur census](https://github.com/eliottcassidy2000/math/blob/5edfbefcd30a34b74f2801ce4086b352956c963b/05-knowledge/results/extraspecial_marked_break_matching_schur_census_20261210.md): perfect matching finds an admissible support but not whether tied contributions cancel. The four singleton witnesses here all admit a pairing by endpoints, yet the unavoidable equal-sign pair defeats a two-query strategy.
