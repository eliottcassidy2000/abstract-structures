# A single marked contact is enough for the Gilbreath wall

Use [four-color seams](gilbreath-disjoint-cones-forced-merger.md), [ordered debt colors](gilbreath-owner-debt-coupled-colors.md) and the [published normalized formulation](https://arxiv.org/html/2607.08712v1). Start at the positive half-gaps following 3 (index 0 is 3→5). For t≥1 the half-gap left column X_0(t) is binary exactly when the original prime left edge is safe forever, using the change-of-units induction while the previous left prime entry is one. Let b_i(t)=X_i(t) mod 2; all the b's come directly from the top parity tape by Pascal XOR.

**Exact weakening of a binary second column.** As long as the left column is binary up to t, X_0(t)=b_0(t). The next left cell is binary iff
```
X_1(t) ≤ 1+b_0(t).
```
Thus Gilbreath is equivalent to the conjunction of this one-column inequality for every t≥0. The top left half-gap at t=0 is 1. At an earliest failure, the contact on column 1 is at least 2, and a height-two contact breaks the wall only when b_0(t)=0. No control of any other column is necessary. More explicitly, using b_0(t+1)=b_0(t) xor b_1(t), the condition says:
* if the next wall parity is zero then X_1(t) must equal b_0(t);
* if the next wall parity is one then X_1(t) must equal 1−b_0(t) or 1+b_0(t).
This is a stronger constraint than matching the wall parity, but strictly weaker than a binary second column.

## Augment the parity bank by a nonnegative excess height

Write X_i(t)=b_i(t)+2e_i(t) with e_i(t)≥0. Set D=e_i−e_(i+1) and Δ=b_i−b_(i+1). If Δ=0, the new excess is |D|. If Δ=1, the new excess is D for D≥0 and −D−1 otherwise. If Δ=−1, it is −D for D≤0 and D−1 otherwise. These are the exhaustive cases of |2D+Δ| and its forced parity, not a sign relaxation.

At the first wall failure e_0(t)=0; the formula reduces to
```
e_0(t+1) =
 e_1(t)                     except when (b_0,b_1)=(1,0),
 max(0,e_1(t)−1)            when (b_0,b_1)=(1,0).
```
So a height-two second-column contact is a single excess unit with a precise one-bit cancellation opportunity; heights ≥3 cannot be canceled at the wall. On an infinite tail already checked through t_0, a convenient certificate is therefore e_1(t)=0 outside the marked parity phase (1,0) and e_1(t)≤1 inside it. The stronger staircase, if true, implies this by making column 1 cold eventually, but a useful partial theorem could allow infinitely many height-two contacts so long as each lands in the right phase. Any approach only proving parity equidistribution or eventual boundedness of column 1 by two falls short unless it retains that joint phase.

This identifies a necessary and sufficient target, not a proof that the actual prime array meets it. The mixed parity/excess rule tells exactly what must be carried from the harder colored covering problem to the base conjecture.
