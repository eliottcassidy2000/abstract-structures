# All proper joint ranks can miss a sharp atom in the sum filtration

The [source trace of valid_sum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a49559f2531f2e6a8e89ebb06c6efa9a1d504ca/research/heraclitus-sum-filtration-joint-rank-and-sharp-left-hull.md) shows why the binary sum uses a left hull, and that the joint ranks determine the binary sum rank. The following comparison is in the Lebesgue measure-algebra model, not an identification of the general Lean object with that model.

## Sharp formula with all smaller views fixed

Let r>=2, fix a real c, and let X_1,...,X_r be uniform [0,1) weights such that every (r-1)-tuple is independently uniform. Among all such joint laws, the greatest possible atom P(sum X_i = c) is

    P(c-1 < U_1+...+U_(r-1) <= c),

where the U_i are independent uniforms. This follows because the final coordinate is in [0,1), so equality forces the preceding sum into that one-unit band. Exactly attain the bound by setting X_i=U_i for i<r and

    X_r = (c - U_1 - ... - U_(r-1)) mod 1.

Omit any U_i: conditional on the other r-2 U's, the last coordinate is a shifted reflected uniform and is independent of those conditioned variables. Omitting the last coordinate is the original independent sample. Thus the dependent law has precisely the same proper marginal laws, hence all the same proper intersection ranks, as r fully independent uniforms.

In a measure algebra set F_i(t)=[X_i>=t]. The rank of the raw r-way join over cuts summing to c is P(sum X_i>c): countably many rational interior splits cover the strict region, and any particular split meets the equality boundary only at the single weight vector (t_1,...,t_r), a null event. Thus every term in the arbitrary join lies below the strict region modulo null sets. The left hull restores exactly the closed event and hence precisely the displayed atom. The same closed event is recovered by iteratively taking the left-hulled binary sum.

## Three weights, exact values

For c=3/2 and r=3, the discarded two corner triangles of the unit square each have area 1/8, so the missed atom is 3/4, and this is the largest possible missed atom at any threshold under pairwise independence. The construction has sum exactly 1/2,3/2,5/2 with probabilities 1/8,3/4,1/8. At 3/2 its raw and left-hulled ranks are 1/8 and 7/8. For fully independent weights both ranks instead equal 1/2. All three pairwise joint ranks agree, at every choice of thresholds, not just at selected sample thresholds. The first missing input is the genuine three-way intersection rank; for example a separating threshold vector is (3/4,3/4,3/4), where independence gives 1/64 and the modular coupling gives 1/32. Indeed in the upper-right 1/4-by-1/4 square the last coordinate is 5/2−U−V almost everywhere, and U+V≤7/4 cuts out a triangle of area 1/32. 

The sum-law and left-hull calculations above do not give any cross-prime comparison map. They sharpen the finite-observer analogy: even knowing all lower-order intersections continuously is not enough to merge three axes.
