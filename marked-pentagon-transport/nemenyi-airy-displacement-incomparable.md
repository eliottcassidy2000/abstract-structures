# Global Airy and global displacement are incomparable even after rotation descends

The [Airy period](https://github.com/eliottcassidy2000/math/blob/5e0d02df9bbb800aefc4a0cbb02639e5338d56ad/research/gauss-nemenyi-mac-lane-global-airy-skew-period.md) and [elastic displacement period](https://github.com/eliottcassidy2000/math/blob/9317bf96866c71214e4629f78230f3f4ec2e1e6c/research/nemenyi-pressure-rotation-displacement-three-descent-tests.md) use the same fixed-net amplitude a|z|²+bz+conj(b)conj(z)+c. They are not successive necessary conditions. Even restricting to stresses with single-valued pressure and rotation, each type of global potential can exist without the other. Both examples below have strictly positive amplitude on the same round annulus 1<|z|<2 and single-valued nonvanishing h there.

**Common notation.** For a loop define J=∮h dz, I=∮zh dz, K=∮z²h dz and set
```
M=aI+conj(b)J,  P=aK+conj(b)I,
Q=bI+cJ,        T=bK+cI.
```
On M=0, the Airy conditions are Q=conj(P) and Re T=0. This is immediate by substituting A=−M/2, B=−P/2, C=−Q/2 and D₀=−T/2 in the Airy period equation. Displacement requires (2α+β)P+β conj(Q)=0, for positive constitutive constants α,β. Hence **both** global objects exist exactly when M=P=Q=0 and Re T=0 on each loop: substituting the Airy equality in the displacement equation leaves 2(α+β)P=0. The facts concern existence up to the usual affine or rigid gauges.

**Airy but not displacement.** Take h=z^(−1)−z^(−3), a=c=1, b=0. This h vanishes only at z=±1 among nonzero finite points, off the annulus. The amplitude is |z|²+1. For the positive generator J=2πi, I=0, K=−2πi. Consequently M=T=0, P=−2πi, Q=2πi=conj(P). The Airy potential descends, but the translation is (α+β)P, which is nonzero.

**Displacement but not Airy.** Take h=z^(−3), a=0, b=i, c=5. The amplitude is 5−2y>1 on the annulus. Now J=I=0, K=2πi and M=P=Q=0, whereas T=−2π, so the Airy potential changes by a nonzero constant. The strain and rotation still integrate to a single-valued displacement.

Each case lives on a fixed net, though the two examples use different h. In both, the Mac Lane record composes around the loop independently of the chosen bracketing. It doesn't identify the affine ambiguity of Airy with the rigid-motion ambiguity of displacement. Neither statement concerns prescribed boundary data.
