# Zero covariance is weaker than independence for shared palette cycles

[Heraclitus's two-mask formula](https://github.com/eliottcassidy2000/math/blob/3cfb20d8cddd73dac91fe845f0c8a8aa1cae415c/research/heraclitus-gilbreath-holonomy-two-mask-correlation.md) gives nonnegative covariance and says which paired color orbits can detect a shared cycle at first order. There is also an exact criterion for **full independence**.

Let X,Y be nonempty finite palettes acted on by the finite group Γ. Let Γ_X,Γ_Y be its images on the two palettes and ρ the joint map Γ→Γ_X×Γ_Y. Two mask counts with reused independent uniform edge labels are independent iff **the overlap is a forest or ρ is onto**. This is true for any pair of masks in the model, regardless of how many private cycles they have. It is not a statement about actual consecutive-prime adjacency.

## Why a shared cycle can always reveal a coupled action

Forest independence is the tree-gauge argument in the source, matching the [atlas distinction between tree gauge and chord holonomy](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md). If ρ is onto, a common uniform label supplies independent projected uniform labels, so the entire two arrays of projected labels are independent.

Conversely, choose an ordered tuple of s colors in X whose pointwise stabilizer is exactly the kernel of the action on X, and similarly a tuple of t colors in Y. Listing the palette always works; a smaller faithful base also works. Their orbits in X^s and Y^t are regular under Γ_X and Γ_Y, respectively. The diagonal action on their product is transitive exactly when ρ is onto. Therefore a proper joint image gives positive covariance in the source formula for these two power palettes if there is any shared cycle. But a coloring in X^s is just an ordered s-tuple of colorings in X using the same labels: its count is Z_X^s. So Cov(Z_X^s,Z_Y^t)>0 rules out independence of the original counts. The degrees s and t bound the order needed to expose the dependence.

## Small exact example

Let Γ=S₄ act on four points X and on the three pair partitions Y of those points. Their single palette orbits have transitive diagonal action: a stabilizer of one point permutes the three partitions transitively. On one shared cycle the two ordinary counts therefore have covariance zero. For a uniform product label, the (X count,Y count) values by cycle type are

    identity: (4,3), transposition: (2,1), double transposition: (0,3),
    three-cycle: (1,0), four-cycle: (0,1),

with respective multiplicities 1,6,3,8,6. Directly E[X]=E[Y]=1 and E[XY]=1, but E[X²Y]=3 and E[X²]=2, so Cov(X²,Y)=1. A triangle with independent uniform edge labels realizes the single shared cycle without using a self-loop. The effect is therefore not a degeneracy of loop notation.

There is no corresponding inference from *pairwise* independence to mutual independence: take one shared cycle and Γ=F₂², with three binary palettes acted on by the two coordinates and their sum. Pair projections are onto, but the three cycle-closure indicators have an exact parity relation. This is the same finite projection mechanism at three reads.
