# Exact Pareto frontier of the three marked Witt chart budgets

This refines the [independent-cap Hilbert function](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bce3adcf26e000e8857a8a853685687f64945f4f/sources/witt-conic-independent-cap-marks-finite-generators.md) for the [weight-115 generated algebra](https://github.com/eliottcassidy2000/math/blob/c4b3a1040db10474018a2615056feeaa8d21a604/research/witt-order75-conic-cancellation-exact-all-product-caps.md), not the full Witt space.

Use degree m and a budget triple d, so at the three marked points the slot ceilings are 76m+d_i. Duplicate readings at the same point are represented by their smaller ceiling. A budget is Pareto-minimal if feasible but no single component can be decreased by 1 without making it infeasible.

**The complete list** is indexed by t=m,m−2,…≥0.
* At t=0: (0,0,0).
* At t=1: the permutations of (−1,1,1) and (0,0,1).
* At each t≥2: the permutations of (−t,t,t) and (1−t,t−1,t).

There are exactly 1+9m/2 vectors at even m, and 6+9(m−1)/2 at odd m. Each minimal budget is attained by a unique line over F5. At degree two, for example, (150,154,154) and (151,153,154) are incomparable exact physical budgets, as is (152,152,152).

## Proof

For a remaining degree t, the conic restriction contributes a positive dimension exactly when
`f_d(t) = sum_i min(t,d_i) − t ≥ 0`.
At a feasible t any coordinate d_i>t can be clipped to t, and any excess sum above t can be decreased to t. Thus a Pareto vector supported at t has d_i≤t and sum d_i=t. Conversely such a vector cannot be decreased while remaining feasible at t; nor can it be feasible at any t'>t, because sum d_i=t.

For t≥2, consider t−2. Concavity of f_d on the real line and f_d(t)=0 imply that if f_d(t−2)<0, all smaller layers are also infeasible. If f_d(t−2)≥0, the vector is not Pareto: clipping to t−2 or decreasing the clipped sum to t−2 strictly reduces the vector and gives a feasible budget. The clipping loss when passing from t to t−2 is 2 per entry equal to t and 1 per entry equal to t−1. Therefore a vector is minimal iff the loss exceeds 2. Since the entries sum to t, this happens exactly when two entries equal t, or one entry equals t and another equals t−1. The case t=2 obeys the same condition: three entries each at least t−1 with one equal to t would already exceed the total. Likewise three entries t−1 also exceed t for t≥2. For t=0,1 there is no lower layer to consider, and clipping and the sum condition give the listed base cases.

At a minimal vector only its own layer contributes, and the marked root orders are exactly t−d_i, totaling 2t. The restriction has dimension one. Explicit representatives, multiplied by Q^((m−t)/2), are:
* t=0: the constant 1.
* (−t,t,t), t≥1: T_1^t, where T_1 is the tangent at the first marked point.
* (1−t,t−1,t), t≥1: T_1^(t−1)L_12, where L_12 is the chord of points 1 and 2; at t=1 this is the chord case (0,0,1).
The exact tangent and chord orders verify the budgets and make the witnesses definable over F5. Permute the point labels for the remaining directions. The physical common cap cannot be read off by pooling or forgetting those labels.

## Tests and cross-archive checks

An exact F5 replay compared the independent Hilbert formula against the six transported slot tests for 3,087 budget triples, and enumerated all 971 minimal budget vectors for degrees 0–20. The proof itself is unbounded in m.

- [Tournament Krawtchouk distance shell](https://github.com/eliottcassidy2000/math/blob/ec7f20c0e09a9e4658e254f333322b69ece50339/05-knowledge/results/prove_grand_formula.out): The distance shell compresses a pair of tournaments, but loses the actual marked arcs. Here too a scalar budget loses which read is tight. The Pareto vectors distinguish those placements. Only the Krawtchouk identity is used, not the unfinished run.
- [Lonely Runner Toeplitz moment boundary](https://github.com/eliottcassidy2000/math/blob/2e681cfcea623d359a0499f9e18fbdcbe72008fc/07-reflections/the-moment-problem-merge-caratheodory-toeplitz-griffiths-gks-verblunsky-read-the-lrc-ferromagnetic-phase.md): The archive distinguishes proximity to a rank boundary from attainment. Here the Pareto boundary is attained and has an exactly one-dimensional witness; this does not transfer the runner/Ising analogy as a theorem.
- [Cyclic toric Tor reflection](https://github.com/eliottcassidy2000/math/blob/a3a04b9b24cf4e311bd7077778a0803d4f1b965c/05-knowledge/results/gauss_cyclic_toric_tor_hirzebruch_jung_reflection_spectrum_20261211.md): The Tor recurrence retains distinct even and odd remainders. Here Q gives an exact two-degree shift preserving all three centered budgets; parity persists in the number of minimal choices.
