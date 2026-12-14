# Rotated banks for the quartic zero output

On the [transitive mod-four fiber](mod-four-quartic-parity-sheet-repair.md), let n=2m≡2 mod4 and D=2s+e+1. The sharp repeat-free batch for transitive versus nontransitive output costs D(m−2) distinct unsigned triple flags for D≤m−1, with no parity-sheet read.

**Lower bound:** a single flipped adjacent pair in the even sheet forces the middle label in any positive triangle to lie in that pair. This charges separate local witnesses even for unanchored triples.

**Construction:** rotate the reference order and reuse the anchored certificate. Its bank lives on one parity cycle. Banks at different anchors intersect just when the anchors are two steps apart in that cycle. An independent set in each parity cycle gives m−1 disjoint banks.

At n=6 the exact probe count is max(D,2D−2) for D≤8 and impossible beyond 8. [Proof and archive links](https://github.com/eliottcassidy2000/math/blob/1d8594c134f4c4ef9b6fff961583267eaa32ffc4/research/tournament_quartic_repeat_free_noisy_zero_certificate_20261214.md).