# The light-prefix guard price turns only once

**Carrier:** [omitted-one pair guards at arbitrary weights](erdos25-omitted-one-pair-guards-all-weight-prefix.md). Sort the weights. Track the doubled matching bill before dividing by prefix length minus two.

**Move:** write weight gaps as nonnegative digits. The second difference of the reverse-pair bill is the convolution of those gaps with themselves. At an odd prefix the median triangle cancels exactly two ordered convolution terms and leaves every other term nonnegative. Thus the doubled bill is convex even across parity changes. The adjacent sign of the actual price is one monotone comparison, and the search can stop permanently at the first strict rise. Distinct weights allow at most one tied adjacent pair of prefix lengths.

[Proof, stopping test, and 73,200 curvature checks](https://github.com/eliottcassidy2000/math/blob/c3f524acdfe55ce5c3e6475931e3475e69ddfac3/research/erdos25_omitted_one_pair_price_convex_prefix_stop_rule_20261214.md). This prices the certificate only, not Erdős #25 density.
