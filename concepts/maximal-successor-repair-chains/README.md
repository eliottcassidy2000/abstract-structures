# Summable repair losses and maximal-successor chains

**Key:** `G10-chain`. **Aliases:** endpoint multiplicative blocks, capped books, exact-size random multiblowup.

**Carrier.** A sequence of extremal normalized values, an operation transferring a bound between nearby orders, and an envelope delimiting bad orders.

**Move.** Keep the joint probability that both endpoints of an old edge are copied. This turns the loss after normalization into O(1/n), rather than a constant at proportional steps. If every block contains a bad order, take the largest available bad successor in the allowed expansion interval. Starting at the new order, a following bad successor necessarily clears the previous search window. Thus every two steps grow geometrically, although individual ratios can be close to one.

**Preserved / lost.** The accumulated density transfer is preserved because the losses and the assumed bad gains are both summable. The result proves arbitrarily late *whole* intervals, not exclusion of arbitrarily sparse bad orders or an all-orders bound. Padding isolated vertices preserves triangle support of old edges; it has a small but nonzero density cost.

**Exact example.** For cap k versus cap rk, every order in arbitrarily late [N,rN] meets the displayed normalized gain threshold in the [proof on math main](https://github.com/eliottcassidy2000/math/commit/72a3e1a1659a81d5c50f9cbc3a0b2fc70a08ccd9). The endpoint r strengthens the [prior strict-interior block argument](https://github.com/eliottcassidy2000/math/commit/a17e205446eab2510d1c6936d9303d27d111c048).

**Transfer test.** Look for other repair operations with exact-size control and a summable error. The conclusion also needs a vanishing terminal density (here triangle removal); without it the same iteration merely proves a positive lower bound.
