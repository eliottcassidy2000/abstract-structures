# From a rare event to all witness moments by nested conditional counts

**Object.** A countable family of marked measurable cylinders on a probability space. Intersecting cylinders are nested; order the marks from outer to inner with a tie-break for identical sets. Keep multiplicities. Let N be the number covering the sample point.

**Move.** Suppose the total mass of all cylinders is at most p. At cost cutoff B≥1 discard cylinders of summed mass ≤Cp exp(−cB). On each retained cylinder the expected count of later retained marks, conditional on that cylinder, is ≤CB. These are local conditions; they do not assert independence.

**What survives.** For retained count Y, E binom(Y,j)≤p(CB)^(j−1): order the j marked hits. The intersection through step j−1 is the last cylinder, so the conditional bound prices one more mark. Consequently E[(1+1/(2CB))^Y−1]≤p/(CB). Choosing B=√m gives P(N≥m)≤C′p exp(−c′√m). Everything follows by first restricting to finite subfamilies. Repeated marks cannot be silently merged.

**Failure test.** A single interval of mass p/M carrying M coincident marks has total mass p, but E N²=pM. Nesting and a first moment alone are not enough. For crossing sets, the intersection of earlier marks can be much smaller than the last set: a one-cylinder conditional bound cannot simply be iterated.

**Proof input.** In the [first-crossing multiplicity proof](https://github.com/eliottcassidy2000/each-problem/commit/4930107cf606e3b9ee9ed4a604476b5e452146d6) the cutoff prices weighted visits near a barrier. A carry numerator bounds prefixes at remaining debt t by O(B·2^t), while the suffix costs 4^(−t). In the [seven-sector factorial-moment problem](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54439-L54440) the factorial moments still count marked intersections but the events need not nest. The test there is whether one can bound the conditional count after **every intersection**, not merely a single sector.
