# Seven-atom harmonic clocks: linear rigidity and nine essential reports

Use the [exact seven-atom classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/081188d50b8f0e2c6b8f8d6c755b802cfc9b815c/sources/artin-three-harmonics-seven-atom-rigidity.md) for the three-tone positive clock. This note prices *approximate* fitting on the same number of atoms. Normalize δ to one. Write H for the 18 nonzero pairs with max(|a|,|b|,|a−b|)≤2, and m_(a,b)=Σ w_j exp(i(a x_j+b y_j)). Negated rows are complex conjugates.

**Theorem.** If a probability law on at most seven atoms has max_H |m|≤η for small η, then after matching atoms its weights and phase coordinates are O(η) close to an exact cyclic coset. In particular a nonnegative time lift with horizon T has T≥18π/7−O(η). The exponent one is sharp. Moreover, the nine complex reports up to negation constitute a local coordinate system on seven-atom clocks modulo translation. Deleting *any one* leaves a genuine two-real-dimensional local family of imperfect clocks passing every remaining test. This last statement concerns phase clocks; it does not impose the exact optimal horizon on the deformed family.

## Proof: a three-by-three matrix on each Fourier mode

Around the equal-weight slope-s coset, s=2 or 4, write ζ=exp(2πi/7), phases (2πj/7,2πsj/7) plus independent real perturbations (x'_j,y'_j) and weights 1/7+w'_j. A common torus translation is fixed by requiring both phase perturbation sums to be zero. Mass already requires Σw'_j=0. If k≡a+sb mod 7, differentiation gives
```
dm_(a,b) = ŵ_k + i(a x̂_k + b ŷ_k)/7,
```
using the *unnormalized* transforms Σ_j q'_j ζ^(kj). Removing the base coset translation only multiplies each row by a unit.

The tested rows for k=1,2,3 are:
```
s=2   (-2,-2),(-1,1),(1,0)   (-1,-2),(0,1),(2,0)   (-2,-1),(0,-2),(1,1)
s=4   (-2,-1),(0,2),(1,0)   (-1,-1),(1,2),(2,0)   (-1,1),(0,-1),(2,2)
```
The rows (1,a,b) in every block have determinant ±7. The other three nontrivial modes are their conjugates. Thus for each positive mode the three complex quantities ŵ_k, i x̂_k/7, i ŷ_k/7 are recovered, and the inverse discrete transform gives all 18 real parameters. The inverse function theorem supplies a smooth local inverse and a linear error bound. The nine complex output coordinates are truly independent locally: setting just one to a small nonzero complex number yields positive weights and a clock that passes all the retained rows. With the missing row zero as well the solution is the original coset, up to translation.

To pass from local charts to a uniform small-η statement, use compactness of the simplex of weights and of the phase torus. Any limit of vanishing-residual seven-atom laws is exact; it has exactly seven distinct atoms, all of positive equal weight, by the seven-character orthogonality bound. The prior classification identifies these limits. The inverse charts can be centered by translation uniformly, with finitely many slopes/permutations. Thus no collapsing-atom or zero-weight escape invalidates the local estimate. For the horizon consequence, match exact phase coordinates to real lifts within O(η) of the approximate time lifts. They may start slightly below zero; a common translation of each coordinate restores nonnegativity, leaves exact vanishing unchanged, and increases the horizon by O(η). Apply the sharp exact seven-atom horizon. Conversely contract an exact shortest clock in both coordinates by 1−ε/T*, where T*=18π/7. It is a positive seven-atom law of horizon T*−ε, and each moment changes by O(ε). This proves linear sharpness for horizon versus leakage, without asserting an optimal numerical slope.

This is independent of [cubic-root stability at the three singleton rays](https://github.com/eliottcassidy2000/abstract-structures/blob/8f222064cc734826b180c0b6990d5201fe400576/abstract-concepts/artin-three-ray-notch-cubic-stability.md): that law allows arbitrary support, whereas the named moment bank here is transverse on the minimum-atom family.

## Sharp first-order leakage below the optimal seven-atom horizon

At the minimizing slope-two grid lift use (j,2j+4 mod 7) with tick 2π/7. The x-minimum is at j=0, the y-minimum at j=5, and the maximum sum at j=4; each is unique. The minimized physical horizon near this configuration is the maximum sum minus the two coordinate minima. Thus its differential is (x'_4-x'_0+y'_4-y'_5). Integer offsets for b=0,…,6 give maximum tick sums (11,12,10,11,9,10,10) for slope two; the minimizing slope-four lift swaps x and y. Compactness and exact rigidity exclude all other lifts from a sequence with leakage→0 and horizon→18π/7. In a neighborhood of either minimum, choosing phase lifts with this same ordering is valid after allowing a common translation: an atom crossing zero in a local gauge can be moved back by translating the whole coordinate.

For each block k let A_(k,l),B_(k,l) be the coefficients of the a and b slopes of the affine interpolant of the three complex inputs g_(k,l), so the interpolation equations read g_(k,l)=ŵ_k+i(a_l x̂_k+b_l ŷ_k)/7. These coefficients are the second and third rows of the inverse of the displayed 3×3 table (1,a,b). With z=exp(−2πi/7), define the constant
```
C = 2 sum_(k=1)^3 sum_(l=1)^3
       | (z^(4k)−1) A_(k,l) + (z^(4k)−z^(5k)) B_(k,l) |
  = 10.05187180978...
```
The exact leading minimum leakage at horizon 18π/7−ε is ε/C+O(ε²). To see this, inverse Fourier transform writes the horizon differential as the sum of the real parts of the nine complex reports times coefficients of the displayed magnitudes (the inverse adds a unit −i and the base offset adds unit row phases). The dual norm of max |g_(k,l)| is the sum of those magnitudes. Hence no report vector of norm η can reduce horizon by more than Cη+O(η²). Conversely, choose the nine phases independently to make each summand maximally negative. The smooth local chart realizes that vector at small amplitude, and the physical horizon falls by Cη+O(η²). Scaling the amplitude slightly gives the requested horizon exactly, with strictly positive weights. The other slope has the same constant by port swap. This is a first-order optimum over all positive seven-atom clocks, not the larger-support horizon optimization.
