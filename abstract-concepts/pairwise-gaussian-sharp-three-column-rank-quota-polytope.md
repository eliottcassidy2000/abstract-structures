# Independent Gaussian pairs leave an exact triangle of winner quotas

Let (X1,X2,X3) have all three pair laws equal to independent standard Gaussians. No joint Gaussian hypothesis is imposed. Ties have probability zero. Write qi for the probability that Xi is largest. Then the **full** quota region is
```
q1+q2+q3=1,    qi≥1/4.
```
In particular every qi is at most 1/2, and the vertices are the three named permutations of (1/2,1/4,1/4).

**Necessity.** Set Ui=Φ(Xi), a uniform variable. Conditional on Ui=u, the two events that the other variables lie below u both have probability u: each follows from the respective independent pair law. Their intersection is between max(0,2u−1) and u. Integrating yields 1/4≤qi≤1/2. The probabilities add to one.

**Sufficiency.** In the [addition-mod-one counterexample](https://github.com/eliottcassidy2000/math/blob/6d4e0ade426ce646f22f330b6e0432b5b9b2ecf2/research/absolute-shtuka-gaussian-pair-extension-obstruction-three-tournament.md), take U,V independently uniform and W=U+V mod 1. W wins exactly on U+V<1 up to null sets. Both (U,W) and (V,W) are independent uniforms by translation invariance, and symmetry shares the other half between U and V. Applying Φ⁻¹ keeps the order. Permuting the distinguished label gives every vertex; mixing these three joint laws preserves the full pair marginals and interpolates all quotas. The mixing weights are exactly 4qi−1.

Thus the entropy of the winner label, if that label is used as a rank-one transport quota, ranges exactly from (3/2)log 2 to log 3. The min follows from concavity on the triangle; the max is the uniform quota. This does not assert that this entropy is the global Lean height budget, that each joint law satisfies the other source axioms, or that real-arithmetic gluing exists. It isolates precisely how much winner information the pair clause alone loses.

Archive checks: the marked [one-edge tournament recovery](https://github.com/eliottcassidy2000/math/commit/ea2c5b4f07832fb9406cb6b3dd84b963f915119c) motivates asking for the labeled region, not just a scalar; [terminal-role compatibility](https://github.com/eliottcassidy2000/math/commit/765f3eb596da2284bf1f2201e2b37fdc35ee6d71) suggests checking one common law for all coordinates; and the [local Gram certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ramanujan-local-gram.md) is a separate instance of complete local pair information not replacing the desired comparison.
