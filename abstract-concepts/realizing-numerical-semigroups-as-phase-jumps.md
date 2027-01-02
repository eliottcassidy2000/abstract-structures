# Realizing a numerical semigroup as a set of allowed phase shifts

The [sparse-deletion classification](https://github.com/eliottcassidy2000/each-problem/blob/b84aea80da4bb573ce4762f1c5af0896571d4a6a/lonely-runner/many-hole-complete-grid-criterion-and-semigroup-slopes.md) identifies an exact representation behind the [first two missing-offset cases](https://github.com/eliottcassidy2000/each-problem/blob/8f7c97f75fd774ea85efb8b45fa8198b4e893376/lonely-runner/exact-minimax-single-hole-and-two-hole-exception.md). This is an additive semigroup statement, independent of the conjectural multiplicative missing-value pattern for Hamilton counts.

## Map in both directions

Start with a cofinite additive submonoid S of the nonnegative integers, largest missing integer F ≥ 1. Set r=F+1 and choose q ≥ 2r+4. For Q=q+1, represent residue i in [0,Q) by i when i belongs to S and by i+Q otherwise. This gives q+1 offsets of width q+r, including both endpoints. Record all positive differences J from a low representative's **residue** to a later high representative's residue.

* J is exactly the gap set of S. Each gap occurs from residue 0; any other such difference in S would force a high residue to belong to S.
* Conversely, for an arbitrary word of low/high choices beginning low and ending high at F (all later choices low), absence of jumps at u and v implies absence at u+v. Thus the non-jumps form just such a monoid.
* The full jump set need not identify its word: 0001 and 0011 both have gaps 1,2,3. At a single Q the ordered right-slope list at regular centers sees only jumps coprime to Q. Taking Q prime above the width parameter r and satisfying the size bound recovers all of S from those slopes. This does not invert a single averaged time measure.

The [Hamilton image discussion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35130-L35134) uses multiplicative closure as an image constraint. Here additive closure comes from testing the intermediate bit, and the converse construction is explicit. To count all words realizing S, count the **upsets of low positions** on [0,F] containing 0 and avoiding F for the order i ≼ j when j−i belongs to S. Require each gap to occur as a low-to-high difference. The upward direction matters: if i is low and s belongs to S, then i+s must be low whenever it is in range.

In fact let U(A) count upsets with the same endpoint conditions for the additive monoid A. Inclusion-exclusion gives the number of words with this exact gap set as the sum over subsets B of the gaps of (−1)^|B| U(⟨S ∪ B⟩). Indeed forbidding additional differences B forces closure under all their nonnegative sums with S. If the enlarged monoid contains F, its term vanishes.
