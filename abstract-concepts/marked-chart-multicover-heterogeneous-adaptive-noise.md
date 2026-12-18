# Marked-chart multicover with heterogeneous fault budgets

A distinguished marked lift m must be accepted. Competing lifts are covered by named classes B_i, each with its own maximum t_i of wrong answers, while the marked lift allows t_0 wrong answers. Flagged erasures have a universal budget e. A comparison can be complemented to answer yes on m. Write C for the class labels where it guarantees no on the entire class. Assume each class has a representative for which the answer to a probe is no exactly when its label belongs to C. The same logical comparison may be implemented by separate physical reports; this is not a theorem for a bank of permanently stuck gates.

For a nonnegative integer vector b, let `cover(b)` be the minimum number of comparisons, with multiplicity, whose sets C cover each label i at least b_i times. The exact costs are:

```
fixed bank     = cover((t_i + t_0 + e + 1)_i)
adaptive bank  = t_0 + e + cover((t_i + 1)_i).
```

**Fixed proof.** The representative of class i has distance precisely its coverage from the marked answer word. The two sets of allowed transcripts intersect if this distance is at most t_i+t_0+e: erase up to e distinguishing slots and assign the others between the two lie budgets. Conversely, if the distance exceeds that sum, any input in the class has at least the representative's number of disagreements. Decide compatibility with the marked word.

**Adaptive proof.** Run the minimal cover for demands t_i+1, but advance only on yes. Repeat its current gate with a separate report on no or erasure. Reject at t_0+1 no answers, accept after the cover finishes. Every actual input in class i would need t_i+1 lies to make it through. For the lower bound erase the first e probes, then give the marked replies through cover−1 more probes. A class undercovered in that path has a representative within its lie budget. Follow that representative honestly for the next t_0 reports; the mark can pay for every discrepancy. Earlier termination is excluded by extending a proposed leaf arbitrarily and finding the same undercovered representative there. If some demand cannot be covered at all, no finite bank works. Any input assigned to multiple classes must obey the corresponding fault promise for at least one class it belongs to.

## Heterogeneous simplex specialization

In the [marked simplex](https://github.com/eliottcassidy2000/abstract-structures/blob/01ce21779fe95536f504da9abce8b708ea5fef7d/abstract-concepts/marked-simplex-exact-adaptive-all-widths.md), each threshold matches the marked point on at least one corner. Each complement of one coordinate is implementable by the pair-complement inequality there. Its excluded corner can be taken as honestly yes, by choosing the coefficient parameter m≥q, so the covering characterization applies. Equivalently the corner lower bound holds directly for arbitrary thresholds by the barycenter identity. If the demands are b_i on q coordinates, the number of gates is exactly
```
max(max_i b_i, ceil((sum_i b_i)/(q−1))).
```
Indeed if there are s gates, coordinate i can be omitted at most s−b_i times. These capacities are nonnegative and must sum to at least s. Conversely select s omissions obeying those capacities, and run the resulting complement cover.

Example: the three bad faces tolerate (0,1,4) wrong answers, the marked answer tolerates two, and there is one erasure. Demands (1,2,5) give five confirmed yes reports, hence eight adaptive reads. The fixed demands are (4,5,8), so they need nine. One numerical report is not enough to express the heterogeneous constraints: replacing them by their maximum overcharges the easy faces, while their average may underprotect the hardest face.

This is an abstract marked-comparison theorem motivated by the Gilbreath fold experiment. It distinguishes reading a prescribed common lift from reconstructing a whole family of lifts. It models unequal local test budgets, not actual evidence of global shtuka descent.
