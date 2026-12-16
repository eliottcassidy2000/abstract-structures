# Consecutive lags lift a primitive jet by one grade

Suppose G(W) has coefficients in {0,±1}, an order-k zero at W=1, and first surviving coefficient 1 in powers of W−1. Put its support inside [0,L−1]. Choose H=2L. Then

    (W^(L+1)−1) W^H G(W) − (W^L−1) G(W)

has an order-(k+1) zero at W=1 and leading coefficient (L+1)−L=1. The four translated support packets are pairwise disjoint: they lie respectively near 0, L, 2L, and 3L+1. Thus the output still has coefficients in {0,±1}. Iterate as needed. This is not the simpler formal multiplication by W−1, whose adjacent translated supports may collide and create coefficients ±2.

For physical flips, reserve the negative positions initially occupied and the positive positions initially empty. Toggling this support pays one unit in the new moment grade, leaves lower grades unchanged, and never moves a named slot twice. A dyadic dilation pays the corresponding power-of-two digit. If the signs cannot be preinstalled, this geometric support theorem alone does not guarantee the switch is available.

[Worked grade-four to grade-five lift and nonic witness](https://github.com/eliottcassidy2000/math/blob/be348a57eb43b5e26ac2ff9fc7783aa925ab4f72/research/gilbreath-four-hole-nonic-exact-onset-4194304.md). It uses consecutive lags 96 and 97 with additional translation slack. [Complementary in-place approach](dithered-in-place-prouhet-repair.md).
