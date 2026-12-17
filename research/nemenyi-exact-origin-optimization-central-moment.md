# Optimizing the origin of a marked Neményi central moment

The [intrinsic simultaneous descent ideal](https://github.com/eliottcassidy2000/math/blob/2985556ed09a1459cb9804fc0a87ab7f22de895b/research/nemenyi-intrinsic-central-period-ideal-and-material-invariance.md) separates rotation from translation. It also leaves a gauge question: exactly how much can changing the physical origin improve the **unconditioned central-moment read**, before the rotation condition is imposed?

Use the same notation over R=Z_p and S=R[i]: E=I−tJ, U=K−t²J, W=conj(J), with a named unit J₀. Write M=S^n/RW, free as a real R-module, and let v=[U] in M. A shift of origin by w in S replaces v by v+2[wE]. Thus the exact optimization is a two-column integral matrix problem: take B to have columns 2[E] and 2[iE] in M. These are named columns, not two arbitrarily chosen local directions.

Put B in Smith coordinates. Let its nonzero factors have valuations b_1,...,b_k, and use b_j=∞ in every remaining target coordinate. Write v_j for the coordinates of v in the **same target frame**. The largest achievable depth of the central moment is
```
d_opt = min { v_p(v_j) : v_p(v_j) < b_j },
```
with an empty minimum equal to ∞. This includes rank deficient B and works at the ramified prime 2.

Indeed in each Smith coordinate one may add precisely a multiple of p^b_j. A valuation below b_j is unchangeable. Otherwise in a finite b_j coordinate the entry can be canceled exactly; an unspanned zero needs no correction. The independent Smith choices come from one actual pair of coordinates of w, so the optimal depth is attained, including exact cancellation when d_opt=∞. Knowing the Smith factors without the marked transformed v_j does not suffice. This is the same reason the [tournament matrix seam](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ramanujan_tournament_frobenius_registered_seam_tensor_20261212.md) keeps the intermediate registration through contraction rather than comparing both sides' ranks.

The physical and simultaneous tests remain distinct. If r is the valuation of E, every allowed change is already divisible by p^r; therefore min(r,d_opt) equals the original simultaneous cutoff. At 2 it is divisible by 2^(r+1). For example in the formal two-loop bank J=(1,0), I=(0,2^r), t=0, U=(0,2^r), the central read has depth exactly r for every integral origin at p=2: its second entry is 2^r(1+2w), always a unit times 2^r. With the same J,I and U=(0,2^(r+1)), w=−1 cancels it completely. In both cases rotation still limits simultaneous descent to r. The example concerns formal marked period data, not an assertion that arbitrary such data are the periods of one physical p-adic elastic field.
