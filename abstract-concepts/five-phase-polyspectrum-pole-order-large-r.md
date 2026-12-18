# The polyspectral log exponent grows exponentially with moment order

In the [ranked polyspectrum theorem](https://github.com/eliottcassidy2000/math/blob/cb7013ea5c4053ca05c46163127a1c4cc20ad0c4/research/hardy-littlewood-higher-polyspectra-ranked-character-tail.md), the fixed-order logarithmic power in the squared tail is 4(κ_r−1). Its pole order has a simple exact spectral formula and an independently controlled large-r expansion. Let a_m be the mth circle Fourier coefficient of g(x)=2|cos(πx)|. Integration on [−1/2,1/2] gives
```
a_m = (4/π)(−1)^(m+1)/(4m²−1),  m∈Z.
κ_r/δ = Σ_(m∈Z) [(1+a_m)^r −1−r a_m].
```
Here δ=1/2 for the split-quadratic model and δ=1 for twins. Indeed the Fourier series is absolutely summable, so c_j=(g^{*j})(0)=Σ a_m^j. The finite binomial sum over j≥2 then gives the displayed formula. Each summand is nonnegative by convexity on a_m≥−1.

The largest positive a_m are a_0=4/π and a_±1=4/(3π). Among the remaining frequencies, the largest positive coefficient is a_±3=4/(35π). Consequently
```
κ_r/δ = (1+4/π)^r + 2(1+4/(3π))^r
        + O(r²(1+4/(35π))^r).
```
For the remainder apply the Taylor bound 0≤(1+a)^r−1−ra≤[r(r−1)/2]a²(1+max(a,0))^(r−2); the discarded coefficients have finite sum of squares. The subtracted affine terms of the three leading modes are only O(r). This isolates the first nonconstant Fourier contribution to the growth in r, while holding each counting theorem at fixed r.

In the units of the ranked error formula the twin log powers are exactly twice the quadratic log powers plus four, since the pole orders differ by a factor of two. This is a statement about the model exponents. It provides no uniform error when the moment order grows with the number of retained characters, and makes no statement about actual prime correlations.
