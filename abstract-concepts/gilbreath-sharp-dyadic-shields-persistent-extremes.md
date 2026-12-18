# Sharp dyadic shields: a safe wall can coexist with permanent hot strips

The [even-cap extinction result](https://github.com/eliottcassidy2000/math/blob/ee1c10380ba59edb7268e8e3c689b7711fb713c8/research/gilbreath-even-cap-infinite-width-uniform-extreme-extinction.md) asks what parity can force. Here a *genuinely safe wall*, not merely compatible parity, coexists with a maximum that never disappears.

For h≥1 put M=2^h. The prefix
`1,2,4,…,2^(h−1)`
is a shield for an **arbitrary** tail in the alphabet {0, M/2, M}: the wall is safe for finite or infinite tails. It is all ones when h≥2, or when using the smaller tail alphabet {0,M}. Among prefixes that shield every {0,M}-tail, its length h is minimal and at that length this prefix is unique.

## Construction

If a=(1,2b), the wall of a is all ones iff every wall entry of b is 0 or 1. This follows because at depth t the row starting at index 1 is exactly 2D^t b; from a wall value 1 the next value is |1−2(D^t b)_0|. At the bottom of the dyadic scaling stack the row starts from 1 and is capped at 2, hence safe by the [cap-two first-nonzero lemma](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-ternary-first-nonzero-wall-certificate.md). To see the speed-zero wall claim for h=1, distinguish it: the base cap-two row is *safe* but not always all ones. For h≥2, at least one nesting step gives a wall of all ones. For h=1 with the smaller {0,M} alphabet, the base parity tape [1,0,0,…] gives all ones, so the stated shield for {0,M} has a constant-one wall for every h.

To retain M at every depth, choose an M followed by a zero gap of length d for every d. The extreme window M followed by d copies of 0 has apex M. For example put M at tail offsets 1,2,4,8,… and zero elsewhere. This is one explicit infinite row with a constant-one left wall and an M somewhere in every folded row. The initial parity tape is [1,0,0,…] for the {0,M} tails. No actual-prime realization is claimed.

## Sharpness and uniqueness

Write w_t for the left wall and a_(t,i) for column i at fold t. The triangle inequality a_(t,i+1)≤a_(t,i)+a_(t+1,i) gives
`a_(t,i) ≤ sum_{j=0}^i binom(i,j) w_(t+j) ≤ 2^i`
whenever the wall is safe and the triangle contains these cells. If a proposed shield has m entries, append M at its first tail position. Its entry at column m must then satisfy M≤2^m, giving m≥h. Equality propagates backwards through both children of every bound, forcing a_(0,i)=2^i for every i<h. This proves uniqueness even if “shield” requires only wall values 0 and 1 rather than a constant-one wall.

The same argument does not say there are such universal shields for all non-dyadic caps. It does show that a global moving low cap is sufficient but not necessary for a safe wall, even within one explicit structured parity tape.
