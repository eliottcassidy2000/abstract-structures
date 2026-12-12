# Marking one bit changes which rectangle gluing is possible

The [cosine product](./rectangle-transport-cosine-algebra.md) and the [finite rank-bin implementation](https://github.com/eliottcassidy2000/math/commit/175f2438eddf4d6acbcbce7fe1c9fe12f8157c32) describe independently paired branches. The same two input rectangles permit a bigger, exactly parametrized set of outer transports when the mark is kept.

Write F(x)=dist(x,2Z). In the common shore coordinate y, the two input registrations give outer coordinates x=F(y+σt) and z=F(y+τu), with σ,τ∈{−1,+1}, each fair conditional on y. For interior parameters 0<t,u<1 these labels are uniquely readable from the coordinates almost everywhere. Every joint gluing with those input registrations has, conditional on y, precisely the probability table
```
           τ=+1       τ=−1
σ=+1        a/2       (1−a)/2
σ=−1      (1−a)/2       a/2
```
for some measurable function a(y)∈[0,1]. Conversely every such function defines a gluing with exactly the specified two registered marginals. This is just conservation of each of the two fair branch marginals; no commutation assumption is needed.

If a(y)=a is constant, the resulting outer law is exactly the mixture a K_F(t−u)+(1−a) K_F(t+u). To see this, for either fixed relationship τ=±σ, let Y+σt be the unwrapped first outer coordinate on a circle of length two. Equivalently draw a uniform point on that circle before folding Y and draw either relative direction with equal probability; the resulting law has the same fair σ. Shifting the second outer coordinate by the relative offset τu−σt and folding yields K_F(t−u) for equal labels and K_F(t+u) for opposite labels. Ordinary rank-only mixing uses a=1/2. At t=u, same-branch gluing is the identity while opposite-branch gluing is K_F(2t). That is a physical difference even though each individual registration has the same leading retention, marginals and tilt.

For y-dependent a the outer operator need not be diagonal in cosine modes. Here is a direct read. For positive j,l, the perturbation from the unmarked gluing in the mixed cosine moment is
```
sin(jπt) sin(lπu) ∫₀¹ (2a(y)−1) sin(jπy) sin(lπy) dy.
```
Indeed cos(jπF(y+σt)) expands into a cosine term independent of σ and a sine term proportional to −σ. The cross terms vanish under fair marginals, and E[στ|y]=2a(y)−1. For example with t=u=1/4 and 2a(y)−1=cos(πy), the j=1,l=2 moment is √2/8, nonzero, whereas every mixture of ordinary rectangle kernels gives zero across these modes. The single relative branch bit can thus encode noncommuting transport, not merely choose the weights of the old cosine product.

Fixed finite bin implementations can approach these couplings as well: on each bin, retain nearly balanced lists of each sign on both shores, pair the indicated proportion of equal and opposite labels, and discard unmatched counts. Use the arc-length input limits for the four branch counts in each fixed interval (junctions have zero mass), then shrink the bins. For general measurable a use its bin averages; for bounded Lipschitz tests the change inside a bin tends uniformly to zero because the four folded coordinate maps are Lipschitz. At the degenerate endpoints the labels may cease to be distinguishable and no marked implementation is asserted.
