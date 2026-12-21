# Why the square and hexagon are the only nontrivial dihedral shadow wraps

This extends [the square's solvable-shadow clock](https://github.com/eliottcassidy2000/math/blob/65f1d86431f63e88f4c753fef472ee9b5dd16e9b/research/erdos-finite-aut-fixed-solvable-shadow-halting.md). Here D_(2n) is the order-2n dihedral group, n≥3. The conclusion is about a complete simple **permutation** base, not arbitrary extensions.

## A universal normalizer obstruction

In every faithful finite permutation representation of D_(2n), the index of the group in its normalizer is at least φ(n)/2. The ordinary polygon attains the bound. Thus a self-normalizing faithful action exists exactly for n=3,4,6. Splitting the action among noninterchangeable simple tags cannot evade the lower bound.

Write D_(2n)=⟨r,s | r^n=s²=1, srs=r^−1⟩. For each unit u modulo n let α_u send r to r^u and fix s. Every subgroup is either a rotation subgroup ⟨r^d⟩ or ⟨r^d,r^b s⟩ for d|n. The first kind is fixed. In the second kind α_u replaces b by ub modulo d. Conjugating by powers of r changes b by an even shift, so it can realize the new b whenever d is odd, and also when d is even because u is then odd. Hence α_u preserves the conjugacy class of **every subgroup**.

A finite transitive G-set is G/H, and twisting by an automorphism that preserves the conjugacy class of H gives an isomorphic G-set. Apply this independently on every orbit. There is consequently a normalizing permutation inducing α_u on the faithful image. The image of these slope automorphisms in Out(D_(2n)) has order φ(n)/2: inner automorphisms can send a rotation only to itself or its inverse. This accounts for that many distinct cosets of the represented group in its normalizer. For a tuple of labeled actions, the same orbit argument works within each tag and faithfulness of the tuple keeps the outer slopes distinct.

In the usual n-gon action the rotation subgroup is characteristic (it is the unique cyclic subgroup of order n for n≥3). Its regular action has normalizer the affine group x↦ux+c on Z/n, directly by conjugating x↦x+1. Every such affine map normalizes the polygon dihedral action, so that normalizer has size nφ(n), attaining the index. The φ(n)=2 condition gives exactly 3,4,6.

## The hexagonal clock has height ω versus 0

Choose a finite complete nonabelian simple P of order above any prescribed small-quotient cutoff, as in the square source. Use Q=D_12, and take A=P×Q and C=P^6⋊Q from the action on hexagon vertices. The same characteristic-perfect-base argument shows that C is complete: its abstract automorphisms act by the normalizer of Q in S_6, and that normalizer is Q. Both groups have the same maximal solvable quotient Q, and the diagonal embedding identifies their homomorphisms into any bounded target that cannot contain P. Their finite abstract Aut rungs are constant, since Aut(Q)≅Q and the two distinct direct factors of A do not mix.

But the inner map on Q under this identification sends r↦r² and s↦s. CRT for C_6 splits the rotation into an order-two bit and an order-three rotor. Repeated doubling kills the bit and acts invertibly on the rotor. The canonical limit is therefore P×D_6=P×S_3, already complete. Every finite inner map is noninjective on the same order-two center, so A first completes at exactly ω, while C completes at 0. This is distinct from the square's ω+1 versus 0 and gives the second nontrivial dihedral instance of this particular permutation wrap. The delayed-label switch A→C is valid under that relaxed input model; nothing here constructs a finite-table halting compiler.

## Three older structural lenses
- [Platonic unfoldings and Petersen edges](https://github.com/eliottcassidy2000/math/blob/14ab1806f9a8ad62e9bddb70fab6b3e6b6d520e8/05-knowledge/results/nim39_fraction_dynamics_20261210/HOLONOMY-PLATONIC-COVERS.md) separates the rotation group from its action and ramification. Here every possible stabilizer is audited, not just the polygon vertices.
- [Marked torus winding](https://github.com/eliottcassidy2000/math/blob/14ab1806f9a8ad62e9bddb70fab6b3e6b6d520e8/05-knowledge/results/euler_torus_hamilton_transport_20261020/EULER_TORUS_BRIDGES.md) distinguishes an actual marked return from a scalar orbit count. Here the unmarked quotient Q is constant but doubling either kills or preserves its rotation coordinates.
- [Paley cycle histories](https://github.com/eliottcassidy2000/math/blob/14ab1806f9a8ad62e9bddb70fab6b3e6b6d520e8/05-knowledge/results/paley_history_polynomials_20261130/ARITHMETIC.md) keeps the stabilizer of the successor map because specialization can erase it. Here the subgroup conjugacy data themselves are insufficient: all slopes preserve those data even when they remain outer.
