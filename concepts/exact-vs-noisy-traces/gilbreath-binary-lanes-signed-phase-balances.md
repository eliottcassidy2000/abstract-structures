# Signed phase balances at a binary cut

- **Carrier:** a binary tape feeding r binary lanes and one nonnegative integer carry. The binary part advances by the unipotent Pascal operator A=I+S, with period Q the least power of two at least r.
- **Mark and read:** keep the binary exit from the zero input and one signed occupation balance per phase mod Q. For any binary entrance, its translation flips the signs of some phases. Summing gives the exact number of ones consumed by the integer carry. This is the minimal universal terminal state at fixed length with the lower entrances binary.
- **Composition:** rotate phase addresses by the length already read and flip balances by the transported binary exit. Neither a scalar one-count of the original tape nor a phase label without the signed balance suffices.
- **Defect:** all terminal maps can agree while the first time the carry goes binary differs. A select query for the (h−1)st one restores that mark. Allowing another lane to enter nonbinary changes the model rather than enlarging the same parity proof.
- **Actual prime test:** 10 of 21 packed-chain left endpoints have integer arrival height above one at the old binary cut. At the all-binary old anchor 1169029 the true half-gap is 15 and the new edge first becomes binary at depth 31. Uniform cut 78 works for the old edge and first new edge on this finite bank only.
- **Proof and replay:** [canonical result](https://github.com/eliottcassidy2000/math/blob/e23bf0d5e4fbe9dae2b6d38ad5080fe0387e56dd/research/gilbreath-21-prime-joins-sharp-binary-lane-terminal-states.md).
