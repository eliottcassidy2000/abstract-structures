# The dyadic carry-read budget changes at half the depth exponent

Use the [exact carry ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/8236aec99000798debe0465ca044e0a5fa676ff1/abstract-concepts/gilbreath-dyadic-all-precision-carry-budget.md). Uniformly choose one potential source slot, and let J be the valuation of its reverse Pascal coefficient. The carry chain has transition matrix [[3/4,1/4],[1/4,3/4]], starts at 0, ends at 0, and its statistic is the number of visits to 1 in k steps. Excluding the terminal all-ones sum deletes only O(2^(−k)) of the bridge (all deleted paths have J=0).

The limiting distribution is
```
 (J−k/2)/sqrt(k)  ->  Normal(0,3/4).
```
The bridge condition affects the mean by O(1) and not the limiting variance. To see this directly, the generating function before deleting the all-ones sum is the (0,0) entry of [[3,z],[1,3z]]^k. The dominant eigenvalue is
```
 λ(z) = (3(1+z)+sqrt(9(1−z)^2+4z))/2.
```
Near z=1, the dominant projection has a nonzero analytic (0,0) entry and the smaller eigenvalue contributes exponentially less. The first two derivatives of log λ(e^t) at t=0 are 1/2 and 3/4; expanding at t proportional to 1/sqrt(k) gives the claim and a bounded second moment for the scaled statistic.

This reads out the **critical precision**. If b−1=k/2+s sqrt(k)+o(sqrt(k)) and the target modulus is 2^b, the valuation ledger retains a fraction tending to Φ(s/σ) of all positions, σ=√3/2. Its literal bit count, divided by 4^k sqrt(k)/2, tends to
```
 s Φ(s/σ)+σ φ(s/σ).
```
Here Φ and φ are the standard normal distribution function and density. The bit count is the number of slots times E[(b−1−J)_+]; bounded second moments justify passing to the limit. Exactly at half precision, asymptotically half the addresses survive, and the bit count is asymptotic to √3·4^k√k/(4√(2π)). Fixed small moduli are in a different regime and retain exponentially few addresses. This concerns the size of a sufficient register, not entropy of prime-gap marks or the prime-2 wall.
