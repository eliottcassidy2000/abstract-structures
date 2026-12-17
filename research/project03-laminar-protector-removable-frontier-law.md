# A random optimal laminar protector has a critical removable frontier

In the [optimal ternary read-bank classification](https://github.com/eliottcassidy2000/abstract-structures/blob/780fd506b1012c10dc36044844e630ff223ad8ff/research/project03-ternary-one-error-optimum-complete-bank-classification.md), the protected branch uses a minimum laminar cover of m=2^d panels. Let B_m count those covers, and A_m count separating banks of size m−1 with one empty signature. For a uniformly chosen B_m cover, call a gate removable if deleting it leaves an A_m bank. The number R_m of removable gates converges in distribution to R with
```
E[t^R]=1−sqrt(1−t),    E[R_m]=(d+1)/(2−1/m).
```
Thus the frontier size stays tight, but its mean grows logarithmically with m. A shape with many possible deletions need not be typical.

## The removable gates are precisely the maximal selected cylinders

A cover with m selected laminar cylinders has exactly m nonempty signatures on m leaves. Each signature is determined by its smallest selected cylinder, so every selected cylinder owns exactly one leaf. Removing a cylinder with a selected ancestor merges its own leaf with the leaf belonging to its closest selected ancestor. Removing a maximal selected cylinder instead creates exactly one empty signature and preserves all other distinctions. This proves the characterization, including the possibility that the whole tree root is the unique removable read.

Conversely, starting from an A_m bank, the unique empty-signature leaf can be covered by adjoining any of its d+1 containing cylinders, including its singleton and the root. They are all unselected and can all be removed again. Double counting these reversible extensions gives B_m E[R_m]=(d+1)A_m. The known ratio B_m/A_m=2−1/m gives the exact mean.

## Critical branching limit

At a tree of size m≥2 the root belongs to a uniform cover with probability
```
p_m=2 A_(m/2) B_(m/2)/B_m=m/(2m−1).
```
If the root belongs, the removable frontier there has size one. Otherwise its two independent halves are uniform B_(m/2) covers and their frontier sizes add. This gives the finite generating function recursion F_m(t)=p_m t+(1−p_m)F_(m/2)(t)^2, F_1(t)=t. In particular the large-depth limit can be coupled to a binary Galton–Watson tree which at each node stops or splits with probability 1/2. Use shared independent uniforms for the decisions. At each fixed depth the probabilities converge to 1/2 as m grows; a critical binary tree dies out almost surely since its extinction probability is the smallest fixed point of (1+z²)/2, namely one. Thus the finite decision trees agree with the limiting terminating tree with probability tending to one, by first fixing a sufficiently large finite observation depth. Its leaf generating function is the stated solution of F=(t+F²)/2. The limiting law has infinite mean, consistent with the exact finite mean.

This describes the removable pure probes within a uniformly chosen minimum separator cover on the protected branch. It is not a statement about which projective rays an arithmetic rotation visits.
