# A common borrow cut turns terminal expiry into a finite prefix

* The input to this method is Kaczynski's fixed-band compactness result. Its piecewise-periodic edge inverts to ordinary Lucas columns with a single common shift; no independent high phase is needed.
* On a prefix of dyadic length T, quotient the unbounded column address by T. Every column sees the same borrow cut. Its two high gates are arbitrary and jointly realizable, so this is an exact finite problem, not a cap on how far an endpoint can lie.
* Invert the first shore to force the mask set F, then quotient its span on the second shore, leaving only the cost of genuinely new columns.
* [Proof and replay](https://github.com/eliottcassidy2000/math/blob/70268cd6c50fea3fda481ba1493bf3d0cea9faee/research/gilbreath_finite_prefix_terminal_toll_certificate_20261214.md). The first 64 odd-prime labels certify at least ten odd tolls on the exact newest-gap route for every width ≥64. A finite witness eventually exists for each fixed terminal band and budget. This does not eliminate unbounded-height newest gaps or the moving middle.

Archive routes: [compactness vs construction](../concepts/compactness-vs-construction/README.md), [shared-resource cut](borrowed-witness-half-spokes-and-cut-conflict-cycles.md), and [termwise CRT before large lcm](erdos242-termwise-crt-wide-window-sieve.md).

## Stronger read across prime phases

A marked step is now one backwards discrete impulse, and its inverse Pascal read is exactly one Lucas column (not a whole phase bundle). Issue the post-turn order on a right deletion and the current order on an odd left skip; past impulses cannot affect an unmarked left observation. The shift range is controlled by the number of right deletions. Phases that share a single high argument therefore also share the sparse address support. [Proof and exact prime replay](https://github.com/eliottcassidy2000/math/blob/6c8ebf237ae8a564eba3c805cfd766a25e0e7af7/research/gilbreath_retarded_pascal_pulses_and_joint_prime_phase_tolls_20261214.md). Rank ceiling 2(r+H+1); the joint low-word support test certifies 479 for the newest 32 gaps from 65,536 labels and 991 from 131,072 labels, after the respective stated starting indices. Neither result is a whole-wall bound.

The [full-pattern price](https://github.com/eliottcassidy2000/math/blob/3ffa25302f45517bb33319859a2fe3e66551923a/research/gilbreath_terminal_shared_phase_pattern_price_20261214.md) keeps the low phase vector at each shared high address, not only its support. Lift the low phase through the borrow rather than reducing it early. A one- and two-pulse dictionary then certifies 734 and 1,502 for the newest 32 gaps from 32,768 and 65,536 early labels respectively.
