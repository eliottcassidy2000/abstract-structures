# Discarded fine Ferrers jumps have a diffuse limit

[Gauss's exact nonnegative superposition](https://github.com/eliottcassidy2000/math/blob/e37d38105a6a18cdedbcee469916d82be6f11310/research/gauss-ferrers-exact-pointwise-jump-superposition.md) bounds the tail by Θ(δ(3/8)^m). The normalized tail has an explicit *density*, even though the first weak correction with no truncation was purely atomic.

Use the original Q with range length ℓ=2/9, extend it by Q*(v)=8Q(v/3) through the wrap, δ=(3/8)^n and σ=3^(-n). Cut the phase axis itself on the mesh 3^(-m) (thus m is one less than the corresponding digit depth for v/3 in Gauss's convention). Let E_(n,m) be the sum of jump layers from jumps not on that grid, while retaining the exact pointwise baseline. Then on the full phase interval [1/3,1],

    E_(n,m)(v) dv / [δ(3/8)^m]  ->  (Q(v)^2/96) dv

jointly as m,n go to infinity, with no condition on their relative sizes. Against a Lipschitz test the error is O_φ(δ+σ+3^(-m)+8^(-m)). In particular the sharp full-phase constant in this convention is (191/192)·41/(96·2187).

**One layer.** Freeze a(v) at 1/2. The integrated height of the jump at t from Q_- to Q_+ is δ(Q_+³−Q_-³)/64 before clipping the phase domain. The layer is supported within O(δ) to the left of t, so a Lipschitz test may be evaluated at t with relative mass error O_φ(δ). The varying slope is handled by squeezing the nonnegative layer pointwise between the two constant-slope versions a=min a(v) and a=1/2: before integrating w, its difference of positive parts is monotone in a. Full-layer integrated masses are proportional to a^(-2), so this introduces O(σ) relative mass error. Freezing and testing therefore reduce the normalized problem to the cubic jump sum at the atom locations.

**Fine grid.** In any open mesh cell I inside [1/3,1], Q ranges rightward from x_I to x_I+ℓ8^(-m). All this variation is from internal jumps, and their cubic variations telescope to (x_I+ℓ8^(-m))³−x_I³. This is 3ℓ x_I²8^(-m)+O(8^(-2m)). Move the test within each cell at cost O_φ(3^(-m)) after normalization. Dividing by (3/8)^m now gives a Riemann sum for (3ℓ/64)Q². The first and last O(δ+3^(-m)) phase strips are harmless: each intersected mesh cell, including those immediately beyond the wrap, has fine cubic variation O(8^(-m)). This accounts both for clipped lower-end layers and for jumps above 1 whose layers spill into the window. The grid jumps at 1/3 and 1 are retained, not in E_(n,m).

For the constant, Q(U) with U uniform on [0,1] has digit series (7/9)Σ d_j 8^(-j), independent uniform ternary digits. Its mean is 1/9 and variance 14/2187, so its second moment is 41/2187. Restricting to [1/3,1] removes 1/(3·8²)=1/192 of that second moment by first-digit scaling.

The same proof is an example of why a dense set of atomic marks may have a diffuse profile only **after** one removes the larger, named marks. This concerns synthetic transport, not the distribution of consecutive primes.
