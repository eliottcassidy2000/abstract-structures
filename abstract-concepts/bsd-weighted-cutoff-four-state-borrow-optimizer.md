# A four-state optimizer for every weighted ordinary BSD jet cutoff

[The weighted ordinary calculation](https://github.com/eliottcassidy2000/math/blob/3abe8c3561d3a9cd12a91828e0ee0e49972c01c2/research/cauchy-bsd-weighted-jet-cutoff-precision-slices.md) gives a closed single-digit-width law and a top-coefficient test in deep precision slices. The following instead finds the worst coefficient at **every** width and precision without scanning the width. It is an ordinary scalar model, not verification of Chapter 15's mixed transfer.

Let M=(p^u+g)^K in Z_p[g]/(g^(L+1)), for u≥1 and K,L≥0. Its smallest coefficient valuation is
```
uK − max_{0≤j≤min(K,L)} (u j − number of borrows in K−j).
```
Indeed, Kummer's borrow count is v_p(binomial(K,j)); terms above K are zero. A maximizing j is a named witness at every precision above the minimum.

Process base-p digits from the low end, with two state bits b,c for the incoming borrows of K−j and L−j. Begin in (0,0), with score zero and all other scores −∞. At place i with digits k_i,l_i, choosing a digit x gives
```
B = 1[x+b>k_i], C = 1[x+c>l_i],
score increment = u p^i x − B.
```
Keep the best score and predecessor at (B,C) and accept only (0,0) after the last input digit. Both bounds on j are then enforced. For either of the at most three digit intervals cut by k_i−b+1 and l_i−c+1, the next state and borrow penalty are fixed, so its largest x dominates. Hence the optimizer uses O(log_p(2+max(K,L))) integer arithmetic steps, even if p is large. Predecessors recover j without a coefficient scan.

For D≥1, the scalar first vanishes modulo p^D somewhere in [ceil(D/u), ceil(D/u)+L]: the constant coefficient proves the lower bound, and every nonzero coefficient pays at least u(K−L) at the upper bound. Vanishing persists under one more multiplication. Binary search therefore finds the exact first power in O(log(2+L) · log_p(2+ceil(D/u)+L)) arithmetic steps.

**Top-only failure.** For p=2,u=2,L=3,K=10 at D=17, the coefficient of g³ has valuation 17, but g² has valuation 16 (binom(10,2)=45). So the top coefficient passes and the full block fails. The next power K=11 fails on g³, and K=12 is the exact first vanishing power. This is outside the deep-slice hypothesis; it is not a counterexample to the cited result. Direct coefficient comparisons: 166,400 cases, p=2,3,5,7,11; u=1..5; K=1..104; L=1..64.

## Three archive connections

- [Five-core rooted tournament recovery](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/05-knowledge/results/chanpak_five_core_bridges_20261110/history/RECOVERY.md): the two complementary ready interfaces need ordered root responses, not the shared path count. Here a bound borrow and a priced borrow are separate named responses; preserving only the price would admit out-of-range coefficients.
- [Two-panel Mondrian quartic crossover](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/mondrian-two-panel-quartic-tail-crossover.md): the finite divider has additive weights on transitions and can be tilted and summed for statistics. Here a max-plus transfer keeps the worst admissible address instead of summing all digit histories.
- [Rule 150 aligned-window discrepancy](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/rule150-all-aligned-window-lengths-exact-discrepancy.md): parity recursion replaces a large search over starts by a small state recurrence for the exact extremum. Here the cutoff likewise needs an extremum plus a reconstructible witness, not an average digit frequency.

The next manuscript check remains external to this calculation: identify the same source and the named endpoint, then test the actual operator on them.

**Coupled ordinary three-divisor stencil.** The two-monomial form reduces the nested valuations to one four-summand multinomial carry. A third borrow and the preceding digit of the high term track the actual degree in the third coordinate. [Digit algorithm and checks](https://github.com/eliottcassidy2000/math/blob/81192fc60c29412e6d4e4e844b35346a732d65d0/research/bsd-three-divisor-ordinary-cutoff-multinomial-digit-register.md); still ordinary, not the mixed-family transfer.
