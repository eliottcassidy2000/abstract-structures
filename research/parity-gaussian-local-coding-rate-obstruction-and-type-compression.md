# Local code-rate obstructions and an exact type reduction for the Gaussian test

The [distinct-support bound](https://github.com/eliottcassidy2000/math/blob/785e86dc9c1d573a08d7e29bf67c2ae299fbc99a/research/parity-gaussian-distinct-support-energy-linear-upper-bound.md) charges minimum distance and rank to obtain an asymptotic sufficient criterion. The converse has a local version: a small subset of rows can already obstruct the Gaussian bound even when the overall average rate is tiny. The exact test also compresses to one weight per active column type.

Let C be the dependency space among fair sign characters, and for a named set S of rows write C_S for the subcode of dependencies supported inside S. The Gaussian bound for all weights fails if for some nonempty S,

    dim(C_S)/|S| ≥ 1 − 1/(2 log 2).

In particular, if d_j(C) is the minimum support size of a j-dimensional subcode, a necessary condition for the universal Gaussian bound is d_j(C) > j/(1−1/(2 log 2)) for every positive j. Unlike an ordinary minimum-distance condition, this probes every level of the subcode support hierarchy.

**Proof.** The projected sign word on S is uniform on a translate of the dual of C_S. By changing the signs of the real weights, absorb that translation so the favorable word is all-positive. Put weight 1 on S and 0 elsewhere. Then at tilt 1 the all-positive word alone contributes exp(|S|)·2^(−|S|+dim C_S), at least exp(|S|/2) under the stated rate condition. If equality holds, other words add positive mass; if only one word exists then the displayed obstruction was already strict. This gives a certificate from the actual support of a subcode, not from the full rate. For example attaching arbitrary independent rows does nothing to repair this obstruction even though it can make the full rate arbitrarily small.

## Exact positive envelope with one coordinate per column type

Fix a generator matrix of C. For each nonzero column type v in F₂^r, let m_v be the number of actual rows with that type. The worst exponential moment at any fixed total squared tilted weight can be attained with nonnegative effective signs and equal absolute weights **within each type**, even when the type multiplicities differ. This remains true if a separate squared-weight budget is fixed for each type.

Indeed a change of signs of weights absorbs all frozen row signs, and all terms of the resulting Fourier expansion are nonnegative. Write u_i=(tw_i)^2. In each type block, log cosh(sqrt u) and log tanh(sqrt u) are concave on u>0. The cosine derivative is tanh(sqrt u)/(2 sqrt u), decreasing as in the [single-parity optimization](https://github.com/eliottcassidy2000/abstract-structures/blob/c19a5f1065894411512824d8509a166ab627c4c6/research/random-chowla-parity-block-sharp-gaussian-constant.md). The second derivative sign follows from the first derivative 1/(sqrt u sinh(2 sqrt u)), which strictly decreases. Jensen thus increases both the cosh product and every support factor: each dependency either reads every row in a type block or reads none. Continuity handles zero weights. Zero columns cost independent Gaussian slack, so can be ignored in looking for a violation.

Consequently the full Gaussian question for a specified dependency code is exactly whether the following function is nonpositive for all x_v≥0:

    log(1+Σ_(a≠0) ∏_(v:a·v=1) tanh(x_v)^m_v)
      − Σ_v m_v [x_v²/2 − log cosh(x_v)].

This is an exact reduction to at most 2^r−1 real variables. Unlike a test that equalizes all physical weights, it keeps the relative sizes of the named support groups. It pairs with the subcode obstruction as follows: setting weights to zero outside a chosen group of rows shortens C, not projects it. Mixed constraints that used a discarded row must vanish before charging the remaining block. The theorem is for abstract random signs, not deterministic Liouville or a claim about which code types occur on prime data.
