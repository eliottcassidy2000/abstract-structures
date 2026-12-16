# Adjacent signed Collatz starts can first merge arbitrarily late

**Proved for both positive signed shortcut maps:** for every r≥0 there are infinitely many adjacent starts n,n+1 whose first equal-time merge happens at precisely 2r+3 steps. In all but finitely many members of the constructed progression, the two prefixes of length 2r+3 (their points at times 0 through 2r+2) are disjoint even when different clocks are allowed. Thus no bound depending only on the width of the starting height interval can bound the coalescence time of already coalescing starts. This answers the width-only version of the question raised by the [escape-component packing argument](https://github.com/eliottcassidy2000/math/blob/f8f47d3533fec882f566dfdbff8e32bef08f5035/research/collatz-escape-component-packing-from-occupancy.md). It does not say the starts escape, or rule out location-dependent bounds.

## Keep adjacency, then erase it

Write 1 for the odd shortcut and 0 for halving. For the plus map, n=4u+1 yields words 10 and 01 for the two starts; their time-two heights are 3u+1 and 3u+2. For the minus map, n=4u+2 yields the reverse words 01 and 10 and the very same two heights 3u+1 and 3u+2. In both instances the lower member of the adjacent pair is updated by an odd coefficient 3 in the free parameter u.

At the final block use a different pair of words. On the plus rail, the adjacent starts 8v+4 and 8v+5 use 001 and 100 and both land at 3v+2. On the minus rail, starts 8v+3 and 8v+4 use 100 and 001 and both land at 3v+1. In each case their time-one and time-two heights differ.

For r repetitions of the two-step block followed by the chosen final three-step block, the conditions pick out exactly one starting residue mod 8·4^r: pull the terminal residue back one block at a time. At a keeper, the required equality 3u+1≡c mod 2^a has one solution mod 2^a, so the original lower input picks up precisely two further bits when written as 4u+1 or 4u+2. The keeper endpoints remain distinct, so determinism forbids earlier equal-time mergers in those blocks. The terminal block first merges at its third step.

## Different clocks

On this starting progression, the time-i value of either start is affine in n with slope 3^o/2^i for the corresponding fixed odd count o. Two paths with clocks i≠j have distinct slopes, by unique factorization. Each such equality therefore forbids at most one starting integer. There are only finitely many comparisons up to and including time 2r+3. Excluding these finitely many points gives disjoint prefixes and a first common target at time 2r+3 on both clocks. Taking the first allowable member of the progression gives n=O((r+1)^2·4^r), so this mechanism can enforce a delay on the order of log n while keeping the starting distance equal to one. The width-first and height-first statements are different.
