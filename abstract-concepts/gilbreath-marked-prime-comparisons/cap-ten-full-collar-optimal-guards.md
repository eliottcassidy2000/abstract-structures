# Guarding the full depth-30 cap-ten collar

The [sharp core guard calculation](https://github.com/eliottcassidy2000/math/blob/d666d8b56e7a62b310c4cfa52b5b6ef7e4e0d5490243536593c2/research/gilbreath_depth_thirty_sharp_word_exact_guard_cover.md) concerns just the 32-site core. For the [maximal 50-site collar](https://github.com/eliottcassidy2000/abstract-structures/blob/7217638b556f401aac655cf0c95171780eb895c7/abstract-concepts/gilbreath-marked-prime-comparisons/cap-ten-depth-thirty-maximal-collar.md), require that every guard also preserve *all 18 selected exterior sites*. The optimal **number** stays six, but the smallest possible largest modulus in a six-guard cover rises to **59**. If minimizing the largest modulus without charging for the number of guards, the answer is **53**, requiring seven guards.

The original forced wheel through 19 leaves exactly eight holes, at offsets `2,20,44,84,116,170,176,186`. It leaves no new holes in the collar because all allowed exterior sites were selected. The difference from the old calculation is that the enlarged tuple vetoes some formerly legal guard residues. Relative to the core start, a six-guard witness is:
```
q=23, P=21  : 2,186
q=41, P=7   : 116
q=43, P=2   : 84,170
q=47, P=3   : 44
q=53, P=33  : 20
q=59, P=1   : 176
```
A seven-guard witness through 53 uses `(q,P mod q)=(23,8),(29,17),(31,29),(37,15),(41,38),(43,13),(53,33)`.

For optimality use a 256-mask dynamic program, initially only mask zero at cost zero. For each prime q>19, enumerate start residues r for which no selected collar offset i has r+i=0 mod q. Make the mask of holes covered by that residue. Update from the previous array into a copy, either skipping q or adding one of its masks at cost one. There is no cover through 47, the optimum through 53 is seven, and through 59 it is six. Continuing to 1200 never reaches five. The finite end of this scan suffices for the unconstrained number: a prime above the range covers at most one hole, since the hole span is less than 1200. There are already at least eight primes between 318 (the whole collar span) and 1200, each usable for any singleton without killing a required site. Thus any hypothetical smaller cover using larger primes could be replaced by one in the scan. No claim is made that any candidate tuple consists of primes.

[Conditional phase counts](https://github.com/eliottcassidy2000/math/blob/5d48b6d55ba3bfbf51f8e3c6fbc61921004f2a77/research/gilbreath_cap_ten_collar_guard_phase_distribution.md): replacing min-plus with mask-union counts requires exactly one residue per prime, even if its mask is zero. The collar first becomes coverable later, but by wheel ceiling 59 its conditional cover probability is almost triple the core's. Its asymptotic failure-probability ratio is between 0.793 and 0.795 by the product of local survival factors. This does not compare unconditional prime frequencies.
