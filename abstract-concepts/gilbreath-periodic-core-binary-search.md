# Find the entire periodic fold core without waiting for it

Extend the [periodic block classification](https://github.com/eliottcassidy2000/math/commit/9620ed314f7e363bd33fe9602693bd93f4463b87) and the [exact two-driver core](https://github.com/eliottcassidy2000/math/commit/747d1ce475721ddf56a8115d9eea21590d70f191). For an arbitrary finite word of nonnegative integer drivers with maximum M, let f be its ordered fold map. Its eventual image on [0,M]∩Z can be found with **two binary searches**, using O(r log(M+1)) arithmetic operations for a word of length r, with a separate trivial case M=0.

Indeed f maps [0,M] into itself and is integer 1-Lipschitz. It maps every contiguous integer interval onto another one, by the unit bound on steps. The successive images of [0,M] are nested, so they eventually stabilize to a contiguous interval J on which f is a bijective 1-Lipschitz map. Listing the images in input order gives a walk by steps ±1 with no repeated value; it can never turn, so f is either identity or reflection on J. Thus f² fixes J pointwise. Conversely every fixed point of f² belongs to every successive image, hence to J. Therefore J is exactly the zero interval of
```
H(x)=f(f(x))−x.
```
This function is nonincreasing, by the 1-Lipschitz inequality for f². Find the first x with H(x)≤0 and the last x with H(x)≥0 by binary search; both entries exist since H(0)≥0 and H(M)≤0. The fixed interval exists by the nested-image argument, so even an apparent crossing that skips zero need not be handled as a separate case.

Each fold changes the parity by the driver's parity, regardless of its magnitude. Consequently f² preserves each parity rail. Its eventual image on each rail in [0,M] is precisely J intersected with that rail: membership in the stabilized full interval is necessary, and every member with that parity is already fixed by f². This decides whether repeated blocks collapse any two entrances of a given parity, in the uniform sense of collapsing the entire rail. For a smaller marked entrance interval, the whole-rail result is only a sufficient reset test, not an assertion that the interval reaches every point of J.

If some driver is positive, a height above M either enters [0,M] while a block is applied or loses the sum of the drivers; thus the same eventual core contains every sufficiently late return from outside. None of the arguments assumes repetition in an actual prime-gap word. This is a way to audit a proposed repeated-block certificate without simulating a potentially long transient.
