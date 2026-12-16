# Short-interval density gives a run-length bound via block drift

[Proof and exact hypotheses](https://github.com/eliottcassidy2000/math/blob/93a705ea247dbba31ea85e685a97d23a7095ba71/research/littlewood-actual-prime-periodic-runs-density-transfer.md)

**Input.** A point set has a uniform lower count in intervals of a length h. An observed run consists of consecutive points of that set. Group it into q-point blocks. Their physical spans increase by at least a positive fixed increment (or decrease at that rate).

**Proof move.** The half made of larger spans has total length quadratic in the number of blocks. If it were long enough to contain a test interval, then the interval would meet too few blocks to achieve the lower count; each block carries just q points. Use the smaller of the geometric and density alternatives. The prime-run example turns the short-interval exponent into half that exponent.

**Loss and hostile test.** Counts of selected points, with unlisted points allowed in between, do not upper bound the full count in the interval; an arbitrary subsequence of a dense point set can have quadratically growing span. Zero drift also gives no quadratic bound and needs a different certificate. In the prime example that certificate is a primorial constraint on a repeated displacement, and same-residue strings rule out universal uncapped run bounds.

**Transfer.** This is a density-to-descent test for ordered point processes. It applies to aperiodic blocks with a one-sided drift inequality, but an average drift over the whole run is not enough: the high-span region must be contiguous or be decomposed with controlled losses.
