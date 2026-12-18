# Fixed noisy probes identify phase, depth and polarity on real prime parities

- **Carrier:** the true consecutive odd-prime half-gap parity triangle on a specified finite prefix; nine named depths, 131,072 starting ranks, and one global complement flag. No cyclic wrapping of the tape is allowed.
- **Witness:** a 48-offset fixed bank corrects one unflagged answer, while a 52-offset bank corrects one unflagged answer plus one flagged erasure. Both recover all three state coordinates. [Offsets and exact replay](https://github.com/eliottcassidy2000/math/blob/ddd1195552e5eabee73da364762302814b83db00/research/weil-gilbreath-zigzag-noisy-phase-depth-and-polarity-bank.md).
- **Key loss test:** compare both h and q−h for reference-word distance h at q offsets. On the periodic Rule 30 pivot the half-period complement would be exactly ambiguous if the polarity were an extra unknown state; this finite prime carrier has no such code alias.
- **Scope:** upper bounds on a finite indexing model, not an optimality claim, a law of integer heights, or a proof about prime parities at arbitrary ranks.
