# Add several large primes to a Rule 90 wheel at once

Extend [Shannon's one-prime gap merge](https://github.com/eliottcassidy2000/math/blob/3f60f50f258b44a9cee930212771ca18459085cf/05-knowledge/results/shannon_rule90_adaptive_unit_gap_wheel_exact_jacobsthal_cost_20261214.md). Let S_Q be the old safe addresses (a and 2a−1 units modulo Q), and let G be its largest cyclic gap. Take k distinct new primes p_j, each coprime to Q and greater than 2(k+1)G+1. The new maximum jump is exactly the largest sum of k+1 consecutive old gaps, with wraparound. In particular the limiting constraint is the old gap word, not the magnitudes of the added primes.

Indeed in any block of at most k+2 consecutive sites of the old periodic list, each prime can veto at most one site: the spread is at most (k+1)G<(p_j−1)/2, the smallest spacing between two veto residues anywhere in its infinite integer clock. Therefore k+1 consecutive deletions are impossible. Conversely a prescribed block of k internal sites can all be deleted, with its neighbors both retained. Assign the k sites to distinct primes, impose one of the two veto residues at each, and choose the copy of the old block by CRT. Distinct old sites in the block have disjoint veto phase sets for each new prime, so the two endpoints survive.

## Whole histogram

For ℓ=1,...,k+1 denote by n_(ℓ,h) the number of starting sites in one old period whose next ℓ gaps sum to h. The count of gaps of height h in the new period is

    sum_(ℓ=1)^(k+1) n_(ℓ,h) · 2^(ℓ−1)
       · sum_f ∏_(j outside im f) (p_j−2(ℓ+1)),

where f runs over injections from the ℓ−1 internal positions into the k prime indices. For assigned primes there are two phases each. For an unassigned prime all ℓ+1 positions must avoid veto, leaving p_j−2(ℓ+1) phases. CRT multiplies the counts across primes. Internal positions can in fact be vetoed by more than one prime, so the displayed expression counts only cases with exactly one veto per internal position. To obtain the exact histogram, replace injections f by all functions from a subset of the k prime indices onto the ℓ−1 internal positions, weight by 2^(size of the subset), and multiply by the same factors for primes off the subset. This assigns every phase to its unique list of vetoes. At ℓ=1 only the empty subset is used.

For one new prime this reduces to (p−4)n_(1,h)+2n_(2,h). For arbitrary k it shows explicitly where naive multiplication of separate gap spectra loses information. These are spacing counts on a residue clock, not on actual primes.
