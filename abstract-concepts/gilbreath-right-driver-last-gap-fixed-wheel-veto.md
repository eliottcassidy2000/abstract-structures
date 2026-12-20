# A driver edit invisible to the last gap, but vetoed modulo 3

This strengthens the witness in [the fixed-sum driver edit radius](https://github.com/eliottcassidy2000/abstract-structures/blob/86e8b89188974c51e0286941a6697042ec7536ac/concepts/local-update-global-read/gilbreath-fixed-sum-parity-hole-edit-radius.md). The consecutive primes 17,19,23,29,31 have half-gap word (1,2,3,1), with right diagonal d=(1,2,1,1). Transfer 2 from its second to fourth entry: e=(1,0,1,3). Both the last raw half-gap and the entire parity diagonal are unchanged, and both totals are 5. The actual next prime 37 supplies x=3. Folding x through d gives 3,2,0,1,0; through e it gives 3,2,2,1,2. The actual prime-2 apices for the respective arrays extended by 2 at the left would therefore be 1 and 3, provided the previous prime-2 wall is 1; the edited tape is not a prime array. The fold change itself requires no claim about that previous wall.

## Unique reconstruction

From e, the last half-gap is 1 and the last order-one difference is 0, so the preceding half-gap is 1. The last order-two difference is 1, forcing the preceding order-one entry to be 1 (the other sign gives a negative entry), hence the third-from-last half-gap is 2 (zero is not positive). At the last order-three difference 3, the preceding order-two entry is 4; propagating backwards forces the first order-one entry 5 and the first half-gap 7. Thus the only positive half-gap word with this driver is (7,2,1,1).

## Uniform arithmetic obstruction

At a variable right endpoint p, the original backward offsets are (14,12,8,2,0), missing the residue 1 modulo 3. The edited offsets (22,8,4,2,0) cover **all** residues modulo 3. The edited history cannot be all prime if every site exceeds 3, regardless of the anchor. Moreover the original history forces p≡1 mod 3 whenever all sites exceed 3. Under that mark the single named candidate p−4 (27 in the cited witness) is composite whenever p−4>3. This is stronger than testing the specific prefix but only forbids this driver, not other edits or prime histories in general.

The structural bridge is the inverse sign reconstruction followed by a marked wheel test: the diagonal shadow and its aperture survive the edit, while the ordered backward offsets do not. This is an exact finite veto, not Gilbreath's conjecture.
