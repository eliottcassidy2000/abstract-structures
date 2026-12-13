# Horned-sphere transport: perfect quotients and the five-label threshold

The [finite tournament complement calculation](https://github.com/eliottcassidy2000/math/commit/dc068a88df9a1b902992538add0219450e8e8d63) shows why unlabelled cycle counts do not see a complement. In fixed 3-space one can say what finite observation does see Alexander's exterior, and why ordinary tournament symmetry cannot be that observation.

## 1. Even successive homology maps miss the linking

For the classical horned ball B, [Hatcher, Algebraic Topology, Example 2B.2](https://pi.math.cornell.edu/~hatcher/AT/AT-doublepage.pdf#page=90) computes the exterior group as the direct limit of free groups F_(2^j), indexed by the binary leaf words w at level j, with inclusion
    x_w ↦ [x_(w0),x_(w1)].
Each parent commutator lies in the free factor on its own two children, and normal form in free products gives injectivity. The limit G is nontrivial, and it is perfect: every named generator becomes a commutator. In particular every homomorphism to a solvable group is trivial. The same stage free groups with bonding maps all sending generators to 1 instead have trivial limit, but both systems induce the *same zero maps* on stage abelianizations. Thus even stage homology and its connecting maps do not replace nonabelian transport.

## 2. Exact finite-quotient spectrum

For a finite group Q let C₀=Q and C_(j+1)={[x,y]: x,y∈C_j}. These sets are nested, conjugation-invariant, and eventually stabilize to C. If H_j=<C_j>, then H_(j+1)=H_j′: the generating pairwise commutators generate a normal subgroup of H_j by conjugation invariance, and its quotient makes all generators in C_j commute. Thus <C> is exactly the terminal derived subgroup of Q.

A homomorphism G→Q sends every vertex generator into C, because it can be read from arbitrarily deep descendants. Conversely at any finite level prescribe arbitrary labels in C. The ancestor labels are then obtained by taking the indicated commutators. Extend indefinitely downward since C=[C,C] in the set-valued sense of single commutators. This defines a compatible homomorphism. Choosing a level wide enough to carry a generating set of <C> shows that the maximum possible image is precisely the terminal derived subgroup. In particular **the finite quotients of the horned exterior are exactly the finite perfect groups**. This argument does not require checking that every element of every perfect group is itself a commutator.

There is also a point-separation consequence. In a finite alternating simple group A_m, m≥5, C=Q by the [Ore commutator theorem](https://ems.press/journals/jems/articles/3979). Every nontrivial word in a finite-stage free group survives a map into some finite symmetric group by residual finiteness of free groups (one can complete its nonbacktracking word path to a finite permutation action). Embed that symmetric group in an alternating group by appending a disjoint transposition on odd permutations, and increase m to at least five. The stage labels extend by the stable-set rule. So every nontrivial exterior loop survives some finite alternating-group observation.

## 3. Tournament states, not automorphisms of one board

An automorphism group of a finite tournament has odd order: an involution would swap a pair of vertices and reverse their arc. By the [Feit–Thompson odd-order theorem](https://msp.org/pjm/1963/13-3/pjm-v13-n3-p.pdf) it is solvable. Consequently **no nontrivial horned-exterior monodromy can act by automorphisms of any single finite tournament**.

Instead take the quotient G→A₅ and use its natural action on five labels. Fix a transitive order on those labels and take its orbit under A₅, the 60 even relabelings of that order. Transport around a loop relabels the order by the loop's quotient value, permuting the 60 board states; every one is entirely transitive. This is genuinely a nontrivial family of board transports, not an automorphism of one oriented board. There is no such nontrivial permutation readout on ≤4 labels because S₄ and its subgroups are solvable. Thus five labels are necessary and sufficient for this kind of marked finite detection, even with the board spectrum fixed at the transitive endpoint.

## 4. Exact sheet degrees, distinct from the number of board states

The five-sheet minimum is the first rung, not a universal upper bound. A first-split word vanishes in every degree-d action, d≥5, exactly when it is a two-variable law of A_d: the Ore theorem extends every pair of values on the first-split meridians to the exterior. Conversely, every d≥5 is the **least** finite covering degree detecting some loop, and the detecting cover can have full A_d monodromy. The separating law exists because a subgroup of a finite power of A_(d−1) cannot have the larger simple group A_d as a quotient (the step starts at d=6).

For example, [x¹², y x³⁵ y⁻¹] first registers on eight sheets, although the equal exponents of A₇ and A₈ make eight impossible for a test using just powers of the initial meridian. See the [proof and explicit permutations](https://github.com/eliottcassidy2000/math/blob/f16281faad9c430dd66f9fc121fedc9c39c9dfd8/research/alexander_horned_exterior_alternating_detection_degrees_20261213.md#two-first-split-loops-fill-every-missing-degree). This distinguishes minimum sheets from the size of a tournament's marked board orbit: a transitive d-label board under full alternating transport has d!/2 distinct relabelings, while its cyclic-triangle count never changes.

## 5. Projective stabilizers and the golden-quintic sign cut

In the natural PSL₂(F_q) action on the projective line, a source-marked tournament has stabilizer in the square-affine group fixing the source, and that stabilizer must be odd. Taking translations and the odd part of the dilation group attains the bound: choose the finite arcs using one coset from each pair of opposite dilation cosets. Consequently the minimum source-marked board orbit is (q+1)·2^v₂((q−1)/2). The two small cases distinguish A₅ (twelve board states, since the projective six doubles) from PSL₂(F₇) (eight states, with an additional exceptional realization on seven labels).

At five sheets the actual exterior detects [[a,b],[a,b⁻¹]] in A₅. That same word is a law in the archived golden-quintic group C₅⋊C₄, even after the golden sign cut, but fails in the neighboring nonsolvable quintic's even group A₅. This is a shared ordered group calculation, not an arithmetic identification of exterior loops. The [full note](https://github.com/eliottcassidy2000/math/blob/2aac00779e50948c619e99d4b3f94f3786719868/research/chanpak_seven_cycle_slots_golden_quintic_holonomy_20261213.md) also tracks a separate numerical read: a single Paley(7) module forces its board's Hamilton path count to be divisible by 63, whereas retaining only the seven-cycle gives explicit Chan–Pak pairs (p,7p).

The divisibility condition does not apply to two coupled Paley copies: diagonal rotation still acts freely on paths, but the cross arcs need not preserve the multiplier by two. One such 14-label witness realizes 7·2,163,467, and the prime itself has a separate F1 witness. See the [coupled census](https://github.com/eliottcassidy2000/math/blob/2aac00779e50948c619e99d4b3f94f3786719868/research/chanpak_seven_cycle_slots_golden_quintic_holonomy_20261213.md#two-coupled-paley-blocks-can-reach-7p-after-all).
