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
