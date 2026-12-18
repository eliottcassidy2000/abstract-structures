# Dyadic period detects the independent-mark threshold

- **Carrier:** binary parity of consecutive odd-prime half-gaps; its absolute-difference integer lift is a separate carrier.
- **Retained marks:** prime 3 anchor, depth, prefix endpoint; Newton coefficients retain the full binary prefix.
- **Exact equivalence:** a dyadic shift matches at every site in the finite prefix if and only if the entire Pascal fold of that depth is zero. The first zero fold is one plus the last nonzero Newton index.
- **Proved transfer:** Littlewood's unconditional anchored aperiodicity forces a first-zero depth exceeding (N^\tau/2) eventually for every fixed (0<\tau<1). Substituting in Kaczynski's exact independent-mark series gives a critical density of one on the actual prime parity. The proof and 16,777,216-gap replay are [here](https://github.com/eliottcassidy2000/math/blob/aad011ceee990030451baa555dc0e803e52f6fdd/research/weil-gilbreath-actual-parity-random-mark-series-unconditional.md).
- **What is lost:** the true prime heights, their mark correlations, and odd-modulus data. This proves neither actual-prime Gilbreath nor uniform cooling time.
- **Next falsifiable test:** estimate the joint probabilities of two all-extreme windows under a measured dependent height-mark process; compare to the independent criterion before using this threshold.
