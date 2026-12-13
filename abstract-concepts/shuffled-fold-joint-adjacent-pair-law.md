# A shuffled cooling word eventually carries an adjacent pair, not two independent heights

**Carrier.** Apply one single shuffled word from a bounded gcd-one driver alphabet to every integer entrance. Mark which output belongs to each incoming parity; the total driver parity determines this mark.

**Move.** Use midpoint coalescence for same-parity neighbors. A fixed synchronizing word exists by the irreducible finite reflected point walk, even with no unit. After that the entire integer interval follows one adjacent pair.

**Stationary read.** Writing m for mean driver height, the probability that the lower member of the pair is j is P(driver>j)/m. Both rails finish at most K with probability E min(K,driver)/m. A fixed-count shuffle couples to an IID suffix, whose chance of containing the synchronizer gives a finite error. Compare the [killed-midpoint mixing estimate](https://github.com/eliottcassidy2000/math/commit/f2955aaf43d81693bf6b34342c295de93f0ca776) for a complementary survival-rate read.

**Worked test.** The alphabet {6,10,15} has gcd one but no coprime pair. Repeating (6,15,10) five times synchronizes all heights 0 through 15; with equal shuffled frequencies their joint probability of finishing binary tends to 3/31. No product of independent rail probabilities is appropriate.

**Limit.** The [growing-cap reset-time law](fast-location-averaging-for-reset-clocks.md) and this bounded-cap terminal-location law are different limits. Neither assumes exchangeability on actual prime gaps. [Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/e983dc9d1a7249c26570dcbc9281c893ad462c8d/research/gilbreath-shuffled-coprime-alphabet-joint-shelf-law.md).
