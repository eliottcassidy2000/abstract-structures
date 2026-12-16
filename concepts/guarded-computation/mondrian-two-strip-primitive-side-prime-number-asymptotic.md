# The primitive side of the two-strip Mondrian ladder grows as (2e)^(k+o(k))

Take either of the two [perfect integer Mondrian ladders](https://github.com/eliottcassidy2000/abstract-structures/blob/6fd8aa85ad604c50f9f46399d91c312ab1c3af41/concepts/guarded-computation/mondrian-integer-square-every-tile-count-from-42.md), starting with 42 or 43 tiles. Let D_k be the *least integer scaling of the particular normalized tiling*, not the least side among arbitrary k-tile tilings. Strengthening [the linear bit-length estimate](https://github.com/eliottcassidy2000/each-problem/blob/0fea150464f3ee3ad29329540fce92d4c612000b/mondrian/two-strip-ladders-linear-coordinate-bit-length.md), we have

    log D_k = k log 2 + θ(k) + O(sqrt(k)),
    θ(k) = sum over primes p≤k of log p.

By the prime number theorem, D_k=(2e)^(k+o(k)); equivalently log₂ D_k=(1+log₂ e)k+o(k). This holds on both parity ladders.

## Valuation upper bounds from side lengths

It is enough to clear all tile widths and heights: a generic horizontal or vertical ray from the boundary writes each box coordinate as a sum of the widths or heights it crosses. Conversely, clearing coordinates clears side lengths by subtraction. Thus D_k is exactly the lcm of the denominators of the side lengths.

At m→m+2 inherited widths multiply by m/(m+1) and inherited heights by (m+1)/(m+2). At birth count j, the new widths are 1 and 1/(j−1); the new heights are 1/j and (j−1)/j. For each prime power p^r with p odd, along either suffix product the denominator factors form a progression of step two, with length L or L+1, while the numerator has at least L successive step-two factors. This accounts for the birth denominator by adjoining it to the same progression; discard any extra birth numerator for an upper bound. Therefore the excess of denominator hits modulo p^r is at most ceil((L+1)/p^r)−floor(L/p^r)≤1. Seed tiles have at most a fixed initial extra denominator. The total contribution from odd primes is at most ψ(k)+O(1). In particular the unrelated-bound factor LCM(1,…,k) need not be squared.

For p=2 the denominator lists have no repeats and factors at most k, so v₂(D_k)≤v₂(k!)+O(1). Conversely on the even ladder an inherited seed height picks up all the even denominators from 44 to k and only odd numerators; on the odd ladder an inherited seed width picks up all the even denominators from 44 to k−1 and only odd numerators. Thus v₂(D_k)=v₂(k!)+O(1)=k+O(log k).

## Every large odd prime is forced

For odd p with sqrt(k)<p≤k and k sufficiently large, take q=p floor(k/p), the last multiple of p at or before stage k. If q has the parity of k, use the bottom strip *born at stage q*, whose height starts at 1/q. If the parities differ, use the right strip *born at stage q+1*, whose width starts at 1/q. All later numerator and denominator factors for that side exceed q and are at most k, so none is divisible by p. The surviving denominator has valuation exactly one. Together with the upper bound this proves v_p(D_k)=1 for every such prime, not just primes above k/2, once k exceeds the squares of all seed denominator primes.

Consequently θ(k)−θ(sqrt(k))≤ sum_{p odd} v_p(D_k) log p ≤ψ(k)+O(1). The elementary estimates θ(sqrt(k))=O(sqrt(k)) and ψ(k)−θ(k)=O(sqrt(k)) give the displayed error. See [NIST DLMF §25.16](https://dlmf.nist.gov/25.16) for the relation of ψ to the prime number theorem.

## Archive transfers

- [Finite lonely-runner wedge per core](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1380-the-wedge-is-finite-per-core-exhaustive-closure.md): fixing the right parameter makes an apparently unbounded verification finite. Here fix a prime power and only count hits in a finite step-two suffix.
- [Additive seam gap beyond the optimum](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/additive-seam-no-fifty-errors-and-sixty-four-lower-212.md): a named surviving witness gives a matching lower bound that a coarse count alone misses. Here the latest multiple chooses an actual horizontal or vertical side with a forced valuation.
- [Baer partitions and group structure](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/baer_partitions_deep_88.py): split an arithmetic count into its local factors before interpreting global growth. Here the 2-part grows coherently on one axis, and the odd prime part is determined by alternating residue progressions and the last-multiple witnesses.
