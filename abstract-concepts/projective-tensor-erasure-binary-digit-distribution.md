# Projective tensor erasure as a binary digit distribution

**Carrier.** Replace the three parity-read directions in the [nested Pascal slices](https://github.com/eliottcassidy2000/abstract-structures/blob/326d80a39c9012d634cc80ebb79bff353db19659/abstract-concepts/pascal-erasure-extremizers-nested-slices.md) by any s≥3 points of a projective line. With all q+1 points over F_q this includes the point at infinity.

**Dictionary.** Choose n independent bits with probability 1/s of a one, and let J be their binary integer. The fraction of cells needed to hide r source directions is exactly Pr(J<r). This follows by dividing the summand (s−1)^(n−popcount(j)) by s^n. Coupling each bit by a common uniform makes the cost fraction strictly greater for larger s whenever 0<r<2^n: the larger alphabet produces a smaller J, and there is positive probability that every bit differs. At a power-of-two rank 2^j every minimum erasure is a box with j free axes and one omitted projective point on each other axis. At any rank the two smallest projections must be nested, and the other s−1 slices share the larger support.

**Boundary.** The analogy works for a linear read bank. In odd characteristic signed comparisons are not determined by unsigned Gilbreath heights modulo the characteristic. The result gives no prime-gap height bound.

[Proof, recursive test, and four-field exhaustive checks](https://github.com/eliottcassidy2000/math/blob/9f739745582339a3cbadd0a2f6cf65c03fa58f39/research/projective_tensor_all_erasure_weights_and_extremizers_20261213.md).
