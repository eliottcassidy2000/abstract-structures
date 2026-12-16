# Two-center Hermite repair

[Proof and sharp obstruction](https://github.com/eliottcassidy2000/math/blob/d83ea161579c47ebc84a5a3670c0f937049484d2/research/gilbreath-two-separated-repair-slabs-sharp-newton-exponent.md). Split the first r polynomial derivatives across two distant intervals, balancing the counts of derivatives. Their joint Taylor map is invertible: a polynomial derivative of degree at most r−1 cannot have r named roots with multiplicity. Refit in bounded Taylor coordinates after locking slots, correct approximately in a fixed number of rounds, then finish with exact integer cleanup. Each switch preserves one quota and uses distinct slots.

For m=ceil(r/2), length L needs interior margin of order [log L+(b/L)^m]/L. The exponent m/(m+1) is sharp in the arbitrary forbidden-site model: use a polynomial flat through order m−1 at both repair centers to test two distant alternative slots. This is simultaneous target saturation, not just a large span with residue gaps.
