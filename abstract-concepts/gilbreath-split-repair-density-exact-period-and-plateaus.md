# Two exact dilation laws for prime-gap repair profiles

Use [Erdős's split-coordinate transfer and finite count](https://github.com/eliottcassidy2000/math/commit/10cf732743be00ed70bdd835cb719865e7710335) and [Hardy's same-slot 71/73 witness](https://github.com/eliottcassidy2000/math/commit/da10c09502142aacff333e3ae19daa6c55ebdefb). An odd-label insertion splits one gap into complementary integer half-gaps. Scale every old half-gap by integer k, then allow every positive integer split. These scaled lists are not prime sequences.

## Local residue filter at a rational root

Write an isolated root n/d in lowest terms. On either side, an integer-affine nonzero branch vanishing there has absolute slope s divisible by d. The scaled repair condition (height ≤1) allows only the central grid point when kn/d is integral, with an extra integer one away only on a side of slope one. For a nonintegral center, a left neighbor is possible exactly when the left slope equals d and kn=1 modulo d; a right neighbor is possible exactly when the right slope equals d and kn=−1 modulo d. The two neighbors remain distinct when d=2. Indeed the nearest grid distance on either side is a positive integer multiple of 1/d, and any additional integer distance already exceeds the allowed width unless the center itself is integral. Thus the average untruncated interior contribution is (1+[s_left=d]+[s_right=d])/d, including d=1. An attached plateau keeps the same rule only on the outward side. Integer counts inside plateaus are just floor minus ceiling plus one, with open outer endpoints removed. For all large k these neighborhoods are disjoint because the intervening positive partition vertices have a fixed positive height.

## Sparse witness: the least period

For the prime-3 tape (1,1,2,3,6,6,1,2,3), the published count at k≥12 has period P=27,387,360. This period is **least**, not just an lcm bound. For each prime divisor q of P, the following exact comparisons reject a period P/q:
```
q   k       R(k)  R(k+P/q)
2   16       48       50
3   12       41       44
5   12       41       43
7   13       55       58
11  13       55       54
13  15       45       46
19  13       55       56
```
Any smaller least period dividing P would divide at least one of these candidates. To replay, run the cited rational spectrum with the stated tape; for each of its 99 interior roots apply the local residue filter above at the two integers in each row. The two open endpoint zeros have no eligible integer. The exact period average is 39,630,671/912,912, about 43.41127, obtained by summing the root averages, not sampling phases.

## Plateau witness: an exact positive density

In Hardy's list, split only the last gap 67→79, half-gap 6. On the unscaled split coordinate the apex has exactly two zero plateaus [0,1] and [13/3,9/2]. Its isolated interior zeros are 5/2, 3, 10/3, 4, 5, 11/2, 17/3; the open endpoint 6 is also zero. The respective left/right absolute slopes at the seven interior zeros are (4,4),(4,6),(6,6),(2,2),(6,2),(8,4),(6,6). All exceed the corresponding denominator, so no nonintegral center contributes. The outward slopes at 1, 13/3, 9/2, and 6 are respectively 2,6,4,4; none adds a grid point outside the plateaus. Thus at every integer k≥1 the exact count is
```
R_H(k)=k+floor(9k/2)−ceil(13k/3)+4+2[2 divides k]+2[3 divides k].
```
Verification: propagate rational affine pieces under the same split recurrence, starting with tape (1,1,2,3,1,5,1,3,3,12,6). The least positive vertex height is 1/4, so the disjoint-neighborhood argument applies at k≥5; direct integer replays at k=1,2,3,4 give 4,8,9,10. There are 6k−1 candidate splits. The limiting repair fraction is 7/36 and the bounded correction to 7k/6 has exact period six. Hardy's 71/73 comparison at k=1 reads the same marked Pascal slots but not the affine height profile: x=2 is hot and x=3 is cold. The [marked K4](gilbreath-marked-k4-contact-reset.md) records the parity read, not the zero intervals or the slopes. Neither the sparse nor the plateau law predicts prime occurrences.

Historical cross-reads: [twisted Frobenius packets](https://github.com/eliottcassidy2000/math/blob/a601f395cb15c3640ce72def3e7a6384feca6431/01-canon/theorems/THM-2172-frobenius-collapse-of-mahler-and-twisted-cyclic-packets.md) keep support positions but discard ordered coefficient sizes, as parity does here; [marked torus flux](https://github.com/eliottcassidy2000/math/blob/8f8e159d4ba5b03f7e00f61ff68fa7d40d9f8639/05-knowledge/results/euler_torus_hamilton_transport_20261020/EULER_TORUS_BRIDGES.md) distinguishes the state coordinate from aggregate counts, motivating the prime-by-prime minimal period certificate; [strict summand closure](https://github.com/eliottcassidy2000/math/blob/e4173071bc62843ab41c1114b689fd1b3ab7fafe/05-knowledge/results/summand_multiplicand_growth_20261111/summand/CLOSURE.md) separates a full attainable interval from exceptional residues, like a plateau's linear term versus its bounded periodic fringe.
