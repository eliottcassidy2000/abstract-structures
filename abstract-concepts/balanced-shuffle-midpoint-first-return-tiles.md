# First-return tiles price rare failures of a marked shuffle

**Carrier.** Fixed counts of driver marks. Track adjacent same-parity entrances by their midpoint and kill it on its first hit at zero.

**Move.** In the alphabet {2,3,4}, cut surviving words at returns to midpoint 1. The tiles are (2), (4,2), (4,4), and (3,4 repeated j times,3). Their multivariable generating function retains exactly the letter counts lost by a scalar IID weight.

**Worked test.** Balanced frequencies require maximizing the product of the three letter prices subject to first-return weight one. This gives the rare nonmerge rate 0.8240427 per tick, strictly below 0.8270648 for equally likely independent draws. Integer padding with legal return tiles reaches the exact counts without changing the rate.

**Compare and fail.** The [two-letter run model](gilbreath-fixed-count-23-survival-rate-and-rail-memory.md) has a simpler run constraint; the [joint stationary pair](shuffled-fold-joint-adjacent-pair-law.md) describes typical outcomes, not the rare failure exponent. This method retains the multiset law and initial midpoint marks. It assumes neither uniform order nor these frequencies for actual consecutive prime gaps. [Derivation and finite replay](https://github.com/eliottcassidy2000/math/blob/21a7a6382ddf4abd85f86358993d1537b8079151/research/gilbreath-balanced-234-shuffle-exact-nonmerge-rate.md).
