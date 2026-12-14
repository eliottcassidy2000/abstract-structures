# A bank of one-site Gilbreath forecasts forces a full dyadic clock

Proved for the iid cap-two model; not a statement about prime gaps. The [divided-Pascal height-two formula](https://github.com/eliottcassidy2000/math/commit/b41e23e5f524e286ca9b9f4b5fcbec93c56c6ec8) gives least period M=2^(r+1) in the length n of an observed zero run, at lag m=2^r. For any **rational** q=P(X=2 | X even) in (0,1) other than 1/2, the dyadic forecast bank through lag m forces **at least M hidden states**, including when the parity trace is an iid fair coin. The single forecast at lag m already forces the m primitive frequencies, not merely one high-order mode.

## Proof

Write t=1−2q, h(j)=2^popcount(j) for 0≤j<m. Up to an affine rescaling with nonzero slope, the forecast at lag m is the sequence F(n)=t^K. For 0≤j<m, K(j,m)=h(j)+1 and K(j+m,m)=h(j). Consequently
```
sum(n=0,...,M−1) F(n) z^n = (t+z^m) sum(j=0,...,m−1) t^h(j) z^j .
```
This identity also locates what the lowest modes can forget. For a primitive Mth root, z^m=−1. The remaining polynomial has rational coefficients, degree m−1, and nonzero constant t. It cannot vanish at z because the cyclotomic minimal polynomial has degree m. So all m primitive frequencies occur. To recover **every** lower frequency without needing a nonvanishing assertion for this single polynomial, also use the forecasts at lags 1,2,4,...,m/2. Each exhibits all primitive modes of its own dyadic order by the same argument. The trivial frequency occurs because the probabilities are positive on at least one phase. These disjoint frequency sets total M. Every finite hidden-state representation gives a common characteristic recurrence in n, using powers of the zero-symbol transition divided by P(X=0), so it needs at least M states for this finite bank even before the infinite-horizon conclusion.

The finite bank also decodes the phase n mod M directly, for any real q in the stated range, not just rational. From the exact probability at lag 2^j recover K, since t^K is injective on the integers for 0<|t|<1. The lower digits already recovered determine 2^popcount(n mod 2^j); subtracting it from K reads the complement of bit j of n. This is a marked Pascal XOR followed by one integer subtraction, not a reconstruction from unlabeled marginal frequencies. A periodic counter of M states is sufficient to represent the family of conditioned prediction laws as a function of zero-run length for all lags up to m. That sufficiency is about prediction from zero runs, not a stationary hidden-state model for the whole Gilbreath process.
