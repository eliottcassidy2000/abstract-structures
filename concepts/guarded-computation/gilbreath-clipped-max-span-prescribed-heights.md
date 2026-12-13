# The even–odd clipped span law with arbitrary endpoint marks

Extend the [two-zero clipped linear clock](https://github.com/eliottcassidy2000/math/blob/cf55bcdbcfcc40f11712b741e9f8749cd209e4e9/research/hadamard_gilbreath_two_zero_clipped_linear_clock_20261213.md). Work on [0,L], drivers in [0,D], terminal cap H≥D, and prescribed terminal values A at 0 and B at L with 0≤A,B≤D. For t≥1 folds the **maximum** feasible L is
```
t even: tD−A+B;
t odd:  (t−1)D+A+B.
```
The maxima hold over the reals and for integral data with integral drivers. This is a maximum statement, not a no-holes assertion below the maximum.

Write W for the sum of the drivers. Each fold lowers a nonnegative height by at most its driver, so L≤W+B. Starting at zero, the final height A is the magnitude of a signed assignment of those drivers. Thus the two groups have masses differing by A. For t=2m, if the groups have equal size m then W≤2mD−A. If some group has at most m−1 elements, its mass is at most (m−1)D and W≤2(m−1)D+A≤2mD−A. For t=2m+1 the smaller group by cardinality has at most m drivers, so W≤2mD+A.

For even t take t−1 copies of D and one last driver D−A, giving final left height A and W=tD−A. For odd t take t−1 copies of D and last driver A, giving left height A and W=(t−1)D+A. Set L=W+B in each case. At L the folds act by pure subtraction, including the last tick. Every input not yet in [0,D] also evolves by pure subtraction until it reaches [0,D]; after entry this interval is invariant. Thus any input ≤W has entered by the deadline, and an input between W and W+B either enters or finishes ≤B. The full terminal cap follows. Note that the formula is directional: the left and right marks need not play symmetric roles when the cap applies to the physical drivers and the interval starts at zero.
