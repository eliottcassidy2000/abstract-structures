# Mirror-seam reversals: an exact affine probe and a sign-free mod-four derivative

Take a tournament with a fixed-point-free reversing involution. Keep all arcs between mirror pairs fixed; let ε_i say whether the arc joining the two members of pair i is reversed from a chosen baseline. Each such reversal preserves the same anti-automorphism. Let F(ε) count paths literally fixed by converse plus reversal, and let H(ε) count all directed Hamiltonian paths.

## Exact affine law for the fixed paths

Every reflected path has exactly one middle arc, belonging to its last pair on the first half. For a path whose last pair is i, only ε_i matters; it never traverses the internal arc of another mirror pair. Thus

    F(ε) = F(0) + Σ_i ε_i Δ_i,   Δ_i = F(e_i)−F(0).

The minimizer and maximizer over this entire cube can be selected independently by the signs of the Δ_i; one baseline and m single reversals determine every count. No corresponding affine claim for H is made.

## The least significant change forgets all sign marks

In the [owner-tournament description](https://github.com/eliottcassidy2000/math/blob/b3553b41fb00dcace92ba21724d90401c83b17cf/research/riemann-chan-pak-mirror-path-owner-tournament.md), a step of the half-order is **forward** if its earlier endpoint controls the interpair arc, and **backward** otherwise. Place a virtual forward step at each end; the right one is the actual middle-arc constraint owned by the final pair. A run of backward steps contributes one unused bit at its start and a possible contradictory double constraint at its end. This is the same marked observer as the [controller lift](https://github.com/eliottcassidy2000/math/blob/d10dfc6c3d93ce821e71e962f2f483793dc0284d/research/euler-chan-pak-mirror-controller-tournament.md), but the variation here is restricted to middle arcs.

Let N_i count half-orders ending at i whose step word is a possibly empty forward prefix followed by a nonempty backward suffix. Then

    Δ_i ≡ 2 N_i (mod 4).

Indeed if the last real step is forward, the seam bit was not previously constrained and switching its required value changes no multiplicity. If it is backward, flipping the seam toggles consistency of the final double constraint. For exactly one backward run this is the only double constraint and precisely one bit is unused. The two counts are 0 and 2 in some order, giving difference 2 mod 4 regardless of all preferred signs. With more than one backward run, all successful contributions are multiples of four.

Equivalently N_i is a sum over pairs of disjoint directed paths of the owner tournament which share only their final vertex v: the first path runs from the first pair to v (and may be a singleton), the other runs from i to v and is not a singleton. Reverse the second after v to reconstruct the order. This avoids knowing the sign marks even for the mod-four derivative.

## Seven-pair replay

For the Paley shores and cross mask 3 in the public example, exhaustive half-orders give

    F(0) = 6111
    N    = (32, 60, 67, 72, 24, 52, 146)
    Δ    = (−604, 244, 298, −648, 220, 232, 180).

All 128 middle-arc settings have different exact fixed counts, with minimum 4859 and maximum 7285. Only pair 2 (zero-based) reverses the mod-four bit of F. Direct ordinary subset path DP yields H(0)=15,144,269. Reversing pair 0 changes H mod 8 from 5 to 1 without changing F mod 4. Reversing pair 2 changes F mod 4 but leaves H mod 8 at 5. Thus the two changes separate in both directions even with the same owner tournament and unchanged interpair signs. The single middle-arc edits are not required to preserve the separate sevenfold rotation.

A compact check of the affine cube uses the displayed integer vector. For independent verification of each Δ_i, reuse the public half-order constraint replay: first impose the interpair constraints, then impose either sign at the seam; accumulate the difference only in the column indexed by the final pair. Independently, H can be computed by the recurrence d(S∪{v},v) += d(S,u) for arcs u→v and singleton initial states d({v},v)=1.

## Archive connections

- [June Infinite Go and two-boundary recursion](https://github.com/eliottcassidy2000/math/blob/3ce7367831b6b03f4520e9b5be9814f9ca40b1b4/07-reflections/infinite-go-nplus2-partition-functions-s616.md): its source/sink specialization restores the inner tournament. In the present calculation the single selected pair determines exactly which boundary variable the reflected path reads.
- [September odd-square triangle shells](https://github.com/eliottcassidy2000/math/blob/7d9a470ba0dbe7bd9cc9a035cf974fc868297ba8/05-knowledge/results/prime_shells_20260921_shells.md): keeping the sign of a local return matters for the lifted component. Here the mod-four change survives losing all preferred signs, but the integer changes Δ_i recover their role.
- [November joint residue passport](https://github.com/eliottcassidy2000/math/blob/cff45bfe1f7fe62d45a0de92a6c12fce97f02999/05-knowledge/results/chanpak_target_passports_20261117/replay_joint_digits.py): the old explicit subset-sum palette compiles modular targets. The seven coefficients here give an observed subset-sum palette on one fixed core; unlike the archived passport, these edits break the uniform rotational symmetry and only the reflected observable is affine.

This is an exact control for the mirror-fixed observable, not a construction of all total Chan–Pak path counts or of primes in their quotients.
