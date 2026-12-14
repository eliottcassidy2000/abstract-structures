# Gilbreath height five: a linear-time terminal run obstruction at the first failure

**Unconditional necessary condition on actual consecutive primes.** Let n be the first depth with a normalized prime-3-wall apex above 1, and suppose its larger-parent origin has half-gap 5. Let t be the last black parity bit at or before n. Then the **last t entries of row one of that cone are all 1 modulo 3**. This holds at arbitrarily large n, with no assumption on how many white bits trail t. It is stronger than finding some monochromatic run anywhere in the cone. We do not prove that this terminal condition is impossible.

Use [Gauss's forced height-five tolls](https://github.com/eliottcassidy2000/math/blob/1fa790f1cf27346364f8b7eb8986648dcce4313d/research/gilbreath_forced_gcd_tolls_and_low_prime_origins_20261214.md), [Shannon's short-white-window obstruction](https://github.com/eliottcassidy2000/math/blob/a478293dbbd1c48ce5a2eded15a15adc7e6cdd8e/research/gilbreath_small_origins_mod_three_and_last_charge_blackout_20261214.md), and [the exact flat-strip test](https://github.com/eliottcassidy2000/math/blob/83b78b288ba5f492ceb19b14f71be3c4f42dc48f/research/gilbreath_rule90_constant_wall_runs_exact_strips_20261214.md). The [two-phase route and unanchored terminal ramp](gilbreath-height-five-two-pass-rule90-and-terminal-ramp.md) describe a general target, not necessarily the first failure.

Write R_i for row i of the cone. Height five reaches only height two, paying its last 1 on the step t to t+1. Put w=n−t. At the first failure, the wall at depth t is 1, all intervening white apex values are 0, and the apex at depth n is 2. An elementary induction on the flat prefix then gives
```
R_t = (1,1,...,1,3),  with w copies of 1,
R_(t+1) = (0,0,...,0,2).
```
Indeed if the first j entries are 1, the j-th left-wall iterate is |R_t[j]−1|; hence a zero forces another 1 and a first value 2 forces the new nonnegative height to be 3. Thus the height-two tail lies on the rightmost ray and its winning height-three parent at row t is the **rightmost** entry, with top support [n−t,n].

Between row two and that parent, every skipped sibling is zero; the row gcd at the parent is 3, and each zero sibling preserves the row gcd when descending to the smaller depths of this subcone. The row-two cells in that subcone are therefore divisible by 3. The row-one entries in the same support are all congruent modulo 3, since all their adjacent differences are divisible by 3. The first two unit tolls satisfy the initial triple list (4,5,1), (6,5,1), (5,1,2), up to reversal; each has row-one entries (1,4) or (4,1). Thus the common residue really is 1, not an arbitrary residue. The subcone uses the last t entries in row one. This argument also applies at the first failure *within a white run* if its preceding black anchor is exactly 1.

## Prime replay and what remains

A sieve at 20,000,000 gives longest run 20 in the stream of unsigned differences of successive half-gaps modulo 3 equal to 1, witnessed by the prime interval 3,813,773–3,814,127. Depth 21 is black at the wall (the prefix for that depth ends at prime 89). Thus every later first-failure candidate within that finite range has t≥21 and cannot have height-five origin by a one-pass test on row one. Direct differences handle the initial 22 gaps; this is not a new finite verification record for Gilbreath.

The useful infinite target is the comparison “terminal run length < latest black depth.” It can be tested without lifting a huge triangle. No argument here bounds that run length uniformly for actual primes: the quadratic terminal ramp shows that a local prime wheel alone cannot furnish a uniform cap.
