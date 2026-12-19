# Rule 218: exact first mismatch for two pulses, with a Gilbreath comparison

## First disagreement on the whole line

Use the Wolfram order (left, center, right) and time zero for the seed. Rule 218 equals Rule 90 except on `111`. It therefore agrees with Rule 90 forever on a nonzero seed supported on a single parity, and in particular on two pulses at even distance. This uses the whole-line parity invariant, not a sample of center values. For two pulses at (a) and (a+d), (d) odd, set (r=(d+1)/2) and let (s) be the smallest odd integer at least (r). The first mismatch is **row (s+1)**, with support

| Case | Mismatch positions, relative to (a) |
| --- | --- |
| (r) odd or (r=0\pmod 4) | (r-1,r) |
| (r=2\pmod 4) | (r-2,r-1,r,r+1) |

Under Rule 90 the pulses live on disjoint parities at every time, so they cannot cancel. At time (t), the left pulse reaches (t) and the right pulse begins at (d-t), in coordinates relative to (a). Before (r-1) there is no adjacency. At (r-1) the two cones abut, with just one cross-cone adjacent pair and no triple. At (r), only the two centers (r-1,r) can have full triples. Each requires the first inward Pascal coefficient, (r\bmod2), on one of the two cones. If this is zero, go to (r+1). Its first inward coefficient is one, so both central triples are present; the only other possible centers are (r-2,r+1), and each needs the second inward coefficient `C(r+1,2) mod 2`, one exactly when (r=2\pmod4). A row with a triple causes disagreement on the next update. Direct truth-table iteration checked all odd distances through 255, including every row up to first disagreement.

This completes the two-source case left by the [Rule 90/210 first-contact analysis](https://github.com/eliottcassidy2000/math/blob/0958ed43dcb8373b8a8347f6c8fe849f9be16b94/research/hadamard-rule90-210-first-parity-contact.md): the binary contact rule that reads an adjacent pair acts one or two updates sooner than the rule that requires a triple. For general mixed seeds, multiple same-parity sources contribute and may cancel; the two-pulse depth formula is not a general mixed-seed claim.

### A shortest one-update experiment for all 256 rules

The zero-extended seed `10111` contains all eight triples: reading from the left exterior through the right exterior gives the distinct triples `000,001,010,101,011,111,110,100`. Read one output cell for each of these eight windows to recover the entire truth table. Eight binary reads is information-theoretically sharp. Seed span five is also sharp: unless the input contains `111` a truth-table toggle there is invisible at the first update, and any trimmed seed of span at most four containing it is a solid block, which lacks `101`. Its reflection `11101` is the only other minimal seed, as the additional one must be separated by a zero from the required triple. This is an experiment with a *chosen* seed, not a resolution of any fixed-impulse Rule 30 question.

## Integer comparison: one common budget hides two different witnesses

In the capped five-color, 8,192-half-gap finite Gilbreath panel with the first 44 half-gaps fixed, independently extending [the equal-tolerance scan](https://github.com/eliottcassidy2000/math/blob/39af0ed1264c00c9f6eee75796ee3e561a717926/research/gilbreath-slack-tolerant-endpoint-pair-synergy.md), the full Pareto frontier of endpoint excesses at cuts **2000 and 2056** is
```
exact carry (384,544), (416,400)
cheap carry (368,528), (400,384).
```
Thus the least common allowances are 416 and 400 respectively. The exact-carry branches realizing the two points reach the **same** six-slot state at 2056: `[1,4,2,2,0,0]`. Their different cost at that state explains why knowing the state alone does not recover the earlier threshold decision. The absolute endpoints at the cuts in the true tape are 17,401 and 17,957. This is an obstruction for the specified finite relaxation, not prime-wall control.

**Replay recipe.** Use the exact-pivot initialization and forward/backward tables of the linked scan with prefix 44 and pivot 1985. For each backward-supported state at 2000 take its minimum forward carry, run the min-plus transition separately from that singleton through 2056 without endpoint tests, and discard final states without full backward support. Collect twice the excess relative to the true cumulative half-gap sums at both cuts, and delete dominated pairs. There are 76 candidate start/end state pairs before Pareto filtering. The cheaper carry starts in the same state with cost lower by eight half-gap units; every feasible continuation shifts both endpoint coordinates down by sixteen. At fixed intermediate state, retaining minimum carry is exact for upper tests, because every continuation adds the same increments irrespective of past carry.

## Three archive tests

- [Hertzsprung's marked unit adjacencies](https://github.com/eliottcassidy2000/math/blob/661e91249b96f8fcda9db1e0766aa17554b64cf9/04-computation/nud_transfer_matrix.py): keeping the unit-adjacency statistic, rather than just the total permutation count, is analogous to marking the two neighboring contacts that share a middle site; a single adjacency does not determine the triple count.
- [Runner covering versus the 13-point projective-plane analogy](https://github.com/eliottcassidy2000/math/blob/e709f9b19b7077301bd6c0335ebdce454067281e/07-reflections/lrc-coverage-transcends-the-h-level-tiling-rigidity-and-design-geometry.md): uniform aggregate difference multiplicities did not identify the actual exact-cover design. Likewise, eight distinct local table entries do not guarantee a full one-seed experiment unless their **overlapping** triples occur in one word.
- [Mahler–Collatz parity transport](https://github.com/eliottcassidy2000/math/blob/723fce23487936ac149280b31f5518cdbfa56273/05-knowledge/results/mahler_carry_interface_20261014i.md): the shared binary itinerary does not retain native size. The absolute endpoint carry is likewise extra information beyond the matching shallow state, not something a binary comparison restores.
