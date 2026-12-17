# Four states give the whole half-gap wheel tradeoff

[Parmenides's mod-210 defect frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/d5e534fa7aa456d7faa39302f0d68e9df75460a1/concepts/exact-vs-noisy-traces/half-gap-wheel-210-sharp-defect-frontier.md) prices span and mismatches to alternating half-gap bits. [Erdős's synchronization method](https://github.com/eliottcassidy2000/math/blob/1a4aa441968630e195d5992729a6fff09c4a849b/research/gilbreath-alternating-gap-bits-synchronizing-wheel-through-19.md) handles zero errors at larger wheels. With mismatches, a four-state weighted scan suffices, without a reset word or a residue-to-residue arc table.

## Exact frontier data

Read each pair below as (k,e) = (chosen gaps, mismatches) per spatial lap of length W. It represents the point (E/n,S/n)=(2e/k,2W/k) for 2n gaps. Consecutive points give straight edges in span versus mismatches per pair; after the last point the minimum span is constant for a relaxed error budget.

- W=210: (30,0), (42,6), (46,12), (48,17).
- W=2310: (314,0), (406,46), (414,54), (452,111), (466,146), (478,200), (480,213).
- W=30030: (3578,0), (4926,674), (4942,686), (4954,696), (5002,744), (5442,1404), (5578,1744), (5646,1982), (5680,2135), (5700,2245), (5720,2375), (5736,2495), (5740,2529), (5744,2567), (5748,2609), (5752,2659), (5756,2717), (5760,2791).

In each listed corner a single state-loop over one W-lap attains the result. Those are statements about wheel-compatible integers, not that such a sequence of actual consecutive primes exists. Conversely all lower bounds hold, up to an additive constant depending only on W and the chosen facet, for prime strips above the largest wheel prime.

There is a small useful correction to the W=210 plot: its **leftmost** full-density corner uses 17 defects, not 31, per lap. The two alternating starting phases on the consecutive unit list give 17 and 31; the better one is allowed. The earlier four inequalities already reflect 17/24 in the normalized (E/n,S/n) coordinates: at S/n=35/4, the second inequality reads E/n≥17/24. The 31-defect walk is a valid but unnecessary witness.

## Four-state transfer and exact certificate

In one lap list the units of W in increasing order. A state (p,a) stores the previous chosen residue mod 4 as a bit p∈{0,1} (residue 1+2p), and the expected parity a∈{0,1} of the next half-gap. For each allowed site with residue bit r, either skip it, or choose it, gain A−B·[(p XOR r)≠a], and move to (r,1−a). This gains A per gap, charges B per mismatch, and works with arbitrary integer A>0,B≥0. The actual starts use the consistent state at their first chosen point. At a lap boundary normalize p by toggling it if W≡2 mod 4. Record the best value for each starting and ending state, 16 integer entries. Their maximum mean cycle value ρ is obtained by testing the simple cycles of a graph on four vertices. The mean gives an upper bound on reward per spatial lap by removing cycles from any longer walk; only a bounded transient and two partial laps remain. Conversely repeat a maximizing cycle to realize the mean, and stitch cycles with bounded cost by choosing a valid transition to the desired last-residue and next-expectation state. For arbitrary periodic parity targets of period p the same scan needs 2p states.

To certify the listed hull, for neighboring candidate pairs (k₁,e₁) and (k₂,e₂) use A=e₂−e₁, B=k₂−k₁. At each slope the exact computed ρ equals Ak₁−Be₁=Ak₂−Be₂. The extrema at zero mismatch and at maximum k are checked by B large and B=0 respectively; ties use smaller e. The needed single-lap witnesses can be recovered by recording the chosen predecessor at each update. Normalization by k preserves the supporting lines because all k here are positive.

Pseudocode for the transfer (negative infinity is an unreachable entry):
    M = 4-by-4 max-plus identity
    for r in ordered unit residue bits:
        N = copy(M)
        for start and state (p,a):
            maximize N[start,(r,1-a)] with M[start,(p,a)] + A - B*((p XOR r)!=a)
        M = N
    if W mod 4 is 2: permute ending states by toggling p
    return M

Checked the vertices using exactly this integer scan plus all simple cycles and exhaustive insertion of a new supporting point whenever the two adjacent candidates failed the slope test. This is an asymptotic bound on the span of an actual consecutive-prime strip, not a finite cooling guarantee or a new prime-gap distribution.

## A pointwise two-deletion repair preserves the finite wheel constant

The first facet does not need the weighted scan. Any ordered odd-integer tape with k gaps and E mismatches against one alternating half-gap pattern contains a zero-defect subsequence with at least k−2E gaps. Write the desired mod-4 residue tape as w, of period four with w(i+2) opposite to w(i), starting at the actual initial residue. The original residue at i is w(i+2E_i), where E_i is the number of mismatching original transitions through i: each mismatch flips that residue relative to the intended pattern. Scan the given vertices in order while trying to write w. If the current residue matches the next required one, retain it. Otherwise delete the current and next vertices together (or just the last vertex if it is the only one left). Deleting a pair changes the required comparison phase by two, so after that pair the current alignment stays correct until a new original mismatch has occurred. The first deletion uses a mismatch since the start, and any two deletion starts require a new mismatch strictly between those starts. Thus at most E pairs are deleted, with a lone terminal deletion costing even less. If k=2n, an even number at least 2n−2E of gaps can be retained by trimming one more terminal vertex if needed.

Consequently **every** finite zero-defect estimate S≥a n−b on prime or wheel strips transfers to S+aE≥a n−b without increasing the additive loss b. The subsequence is a strip of wheel units, but may not be consecutive primes, so this implication uses a zero-defect estimate valid on all such unit subsequences, as the cited wheel estimates are. In particular it applies to [Hardy's wheel through prime 23](https://github.com/eliottcassidy2000/math/blob/a7cd04c6ea0e5e9df79cbb755cae60e1b5a72306/research/hardy-gilbreath-alternating-half-gap-wheel-through-23-streaming.md) with its same exact intercept. It recovers the first W=210 facet S+14E≥14n−24, and the W=2310 and W=30030 first edges exhibit a gain of exactly two selected gaps per defect, proving sharpness on those wheels for the small-defect slope. No comparison beyond this first facet follows from deletion alone.

## Wheel through 17

The same scan yields 41 vertices at W=510510, each again a single-lap loop. The first edge runs from (55774,0) to (78204,11215), also gaining exactly two selections per defect; the zero-defect span per pair is 1021020/55774. The complete list (k,e) is:

(55774,0), (78204,11215), (78244,11243), (78388,11351), (79192,12021), (80072,12901), (87560,24133), (89712,29513), (90648,32789), (91180,35183), (91464,36745), (91598,37616), (91730,38606), (91798,39184), (91858,39754), (91920,40405), (91964,40911), (91980,41111), (92004,41435), (92012,41551), (92032,41861), (92044,42059), (92056,42269), (92068,42491), (92074,42608), (92090,42936), (92094,43030), (92108,43373), (92112,43483), (92120,43711), (92126,43888), (92130,44010), (92134,44136), (92138,44282), (92142,44432), (92146,44614), (92150,44800), (92152,44989), (92156,45395), (92158,45646), (92160,46019).
