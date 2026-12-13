# Keep the wall coordinate: Catalan rounding beyond the deep chamber

Input: [Coherence versus cost](README.md), the [exact deep loss table](https://github.com/eliottcassidy2000/math/blob/5cf6273ea1ca095727a83310f4b0a2f6020b34be/research/erdos600-optimized-rounding-exact-mass-period.md), and its saturated block additions. We stay in the same fixed central-chamber chart model, but do not assume both ray coordinates grow.

## Wall theorem

In each local coset of the span of the two saturated period rays u,v, write a width pair uniquely as z+a u+b v with integer a,b≥0, choosing z via the half-open fundamental parallelogram in the central cone. Omit the origin if widths must be positive. Increasing either coordinate by any j≥C=K(K−1) does not increase loss because such j is a sum of K and K+1. Take C at least 1 for convenience. The losses are discrete multiples of one fixed positive rational unit and are nonnegative.

There is a finite threshold H such that for *every* chart point in the cone, its exact loss depends only on (min(a,H),min(b,H)) and its coset. In particular a fixed-distance wall strip eventually has constant loss in its longitudinal direction within a lattice coset. No further longitudinal residue is needed.

Proof: an admissible minimum in each coset is attained at some (a*,b*); for a≥a*+C and b≥b*+C, the loss equals that minimum. Now for each of the finitely many smaller a, minimize along the entire line with that a. If its minimum occurs at b*, then all b≥b*+C have the same minimum. Repeat for each smaller b along horizontal lines. Taking the maximum of these finitely many cutoffs proves the claim. Lines with no admitted starting point are omitted. This proof uses only saturation in each ray and discreteness; it is not a claim that the same loss as in the deep region occurs on a wall.

## Optimize under quotas without assuming equal widths

For a fixed overlap graph, select a chart coset and one truncation value for each of its two ray coordinates, independently at each edge. This gives finitely many strata. A stratum is a system of integer linear equalities, inequalities and congruences in the original shared shore widths: the triangle chamber is already enforced, and the ray-coordinate alternatives are either exact values or lower bounds. Its edge loss is now a constant. Add any fixed system of integer linear quotas whose right side is affine in one integer N. For each stratum, feasible N are ultimately periodic: the feasible system is a Presburger formula in one free integer variable, so is a finite Boolean combination of bound and congruence tests after quantifier elimination. Taking the smallest constant loss over the available strata is therefore eventually periodic on feasible N; infeasibility itself is eventually periodic. A common period can be obtained as the lcm of the congruence moduli in the eliminated formulas. Unlike the deep unconstrained case, the least period need not be identified by the tight-mass subgroup when quotas only permit wall strata.

This gives a finite reduction for quota families that hug a wall or force some widths to remain bounded; it does not enlarge the underlying central Catalan chamber or resolve unrestricted Erdős #600. The main reusable move: freeze the short ray before taking a quotient along the long ray.
