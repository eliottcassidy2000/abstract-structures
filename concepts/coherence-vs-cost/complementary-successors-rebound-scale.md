# Two complementary successors force a large jump

Retain the same unknown B in two different witness rows rather than bound each row independently. In the Hofstadter Q first-return stencil, one candidate successor is B and the other is n−b−B. The second predecessor is at most B+s, while the first predecessor is bounded. If B is large the first pair supplies the jump, and if B is small the second pair does.

Weighting the two differences by 2 and 1 cancels the unknown B, giving a forced upward jump on a linear scale in n. Balancing the ratios gives a square-root scale. The small prefix supplies only bounded offsets; it does not bound the shared unknown. [Proof](https://github.com/eliottcassidy2000/math/blob/177034324de26f8cc319ff1db261696d18551213/research/erdos422_first_low_return_forces_linear_rebound_20261214.md).

This is a necessary condition for a first late return, not a proof of omitted values. The reusable move is to keep the shared variable until the final weighted inequality.
