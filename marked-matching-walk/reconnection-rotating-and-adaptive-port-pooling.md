# Rotating port banks versus one adaptive collision read

Start with the [calibrated port-null atlas](calibrated-port-null-gaussian-gap.md) and the [fixed pooling law](https://github.com/eliottcassidy2000/math/blob/982ae1b5889ef2093ab8d4546ae90ef083f68809/research/reconnection-pooling-exact-information-budget.md). Let X_1,...,X_k be independent with positive probabilities p on q labels. The normalized reinforcement score before the common concentration scaling is

    B = sum_(t<u) (1_{X_t=X_u}/p_(X_t) − 1).

This is an exact finite calculation of the projection of B, not an extension of the peer's asymptotic Gaussian TV theorem.

## Fixed but time-dependent banks

At time t let P_t be a fixed partition into r_t cells. Write Π_t for conditional expectation onto this partition in L²(p), and Π_t^0 for the same projection with constants removed. For observed cells G and H at times t,u the conditional pair score is

    p(G intersect H)/(p(G)p(H)) − 1.

It has conditional mean zero given either individual report. Consequently distinct unordered pairs remain orthogonal even when they share a time. Thus

    Var E[B | reports] = sum_(t<u) tr(Π_t^0 Π_u^0)
                       = sum_(t<u) (sum_(G,H) p(G intersect H)^2/[p(G)p(H)] − 1).

The trace of a product of projections is bounded by the smaller rank, with equality iff the smaller image is contained in the larger. Thus given any fixed per-time counts r_t the exact optimum is

    sum_(t<u) (min(r_t,r_u) − 1).

A nested bank attains it, since q labels can be split one at a time up through q cells. With positive masses one has equality precisely when the partitions form a refinement chain (identical for equal counts), up to the names of the cells. In particular rotating a small fixed bank cannot make up its lost local reinforcement information. For the same partition at every time this reduces to the earlier binom(k,2)(r−1).

## One adaptive report can be strictly stronger

Keep X_1 and X_2 with their labels and take one last binary report of X_3, with equal p_i=1/q. Ask **“is X_3 one of the labels already seen?”** The number of past hits is 2 times that bit if X_1=X_2, and just that bit otherwise. Hence the projected B is the full B, with variance 3(q−1). The best fixed last binary bank has variance q+1 by the formula above, a strict loss of 2(q−2) for all q>=3. For q=3 the adaptive score variance is 6 versus 4. This comparison uses the same q,q,2 per-time report counts in both protocols; it does not compare adaptive binning with rereading an old label.

Stronger, for equal p this protocol preserves the **whole likelihood ratio** of the three-draw reinforced law against its calibrated iid null at every positive concentration. The prefix likelihood ratio is known because the first two labels are known. For the third draw the multiplier depends only on the already-known prefix and the multiplicity of the last label. For nonuniform p the adaptive sufficient report is instead the value N_i/p_i, where N_i is the known past count of label i. At any prefix, the exact next Pólya likelihood multiplier relative to p is

    (α+N_i/p_i)/(α+m),

where α is concentration and m is the number of past draws. The same value suffices for the incremental score. If only b cells are allowed, the optimal conditional score read clusters the scalar N_i/p_i with weights p_i. The conditional lost variance is exactly the within-cell sum of squared deviations, so some optimal grouping consists of contiguous ranges after sorting these values. This is the prefix-aware counterpart of the archived static size calibration bins. It concerns a fully named prefix: it does not claim the posterior counts stay known after repeated pooling.

For equal masses and known prefix of length m, the least last-read alphabet preserving the full next likelihood is the number of distinct observed counts across the q labels. With q at least 1+floor((sqrt(8m+1)−1)/2) this rises in the worst case to exactly that quantity. The d distinct positive counts cost at least 1+...+d and one more possible category is zero. The bound is attained by those d counts and adding leftover observations to the largest, keeping at least one unused label. This gives a square-root rather than a linear bounded-read tariff for a single late adaptive read, but not a theorem about alternating prime-difference states or tournament Hamiltonian paths.

## A noisy final read has a second-power, not fourth-power, penalty

For the adaptive last bit with the first two labels exact, keep that bit with probability a and otherwise either flag its erasure or silently replace it with a baseline bit drawn conditional on the same prefix. The total three-draw score variances are then, respectively, (q−1)(1+2a) and (q−1)(1+2a²). The prefix score has variance q−1 and the centered last increment has variance 2(q−1), orthogonal to the prefix. Flagged erasure retains the increment only on the kept branch; silent fresh replacement shrinks its conditional mean by a. Compare the [fourth-power noise law](https://github.com/eliottcassidy2000/abstract-structures/blob/257b6c2e3964a7b6315d0d8a13341dcb82be99a5/marked-matching-walk/noisy-port-fourth-power-information.md), where *both* reads of a pair are degraded. In each comparison the baseline replacement is independent of the hidden draw, and conditional on the observed prefix.
