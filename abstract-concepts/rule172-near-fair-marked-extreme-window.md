# Near fair bias: marked longest gaps in Rule 172

In the [moving-ring extreme law](https://github.com/eliottcassidy2000/math/blob/fcc5d0f001232645533bb495981fcd7ad3e7c3dc/research/fermat-rule172-moving-gap-extremes-critical-bias.md), the longest gap has a log-log term at fair bias but not at any other fixed bias. Here is the transition window and the hidden composition of the excess gaps.

Write A_0=1/φ, B_0=A_0², μ_0=3+2B_0/(1−B_0)+A_0/(1−A_0), and m_n=log_φ n. Assume (p_n−1/2)m_n→s, with s finite. Put a=4B_0/(A_0+2B_0) and
```
F(s) = exp((a−1)s) sinh(s)/s,   F(0)=1.
```
For an integer threshold t within bounded distance of x_n=m_n+log_φ m_n+log_φ(1/(2A_0 μ_0)), the Poisson intensity of gaps exceeding t is
```
F(s) A_0^(t−x_n) + o(1).
```
In particular the fair log-log correction remains; the bias changes the bounded location by log_φ F(s).

A gap has a canonical composition d=3+2k+j, with k suppressed zeros and j extra single steps. Mark it by u=2k/(d−3) when d>3. The long gaps have limiting mark density on [0,1] proportional to exp(−2s u). At exact fairness it is uniform, not concentrated at one half. For any finite set of disjoint mark intervals, the counts of gaps longer than t in those intervals approach independent Poisson variables whose means are the displayed intensity times the respective integrals of the normalized mark density. If the integer phase oscillates with n, the claim uses the varying Poisson means. Thus a single total exceedance count does not retain the relative contribution of the two mechanisms.

## Derivation

For p near 1/2, define A(p),B(p) as in the previous note. Put b= (∂/∂p) log√B at p=1/2. Since A/√B=√(p/(1−p)), the derivative of its logarithm is 2. Differentiating A+B=1 gives A_0 a+2 B_0 b=0, hence the displayed a and b=a−2.

At d=3+L, the exact rooted mass of k is (1−A)(1−B) B^k A^(L−2k). Relative to the fair mass per k, it tends uniformly for L=m_n+O(log m_n) and 0≤2k≤L to exp(s(a−2u)). At fairness the k weights are exactly equal; their mesh in u is 2/L. Riemann summation gives the density and the integral exp(as)∫_0^1 exp(−2su)du=F(s). The same limit holds for the tail sum over d>t: first take d from t+1 up to t+C and then let C grow. Uniformly for bounded s, the remaining terms are bounded relative to the first tail scale by O((1+C/m_n)r^C) for some r<1, since both decay rates stay in a fixed neighborhood of A_0 and the number of splits is at most L/2+1.

For the ring statement, insert a distinct variable for each interval into the rescaled gap series, then use the same exact cyclic logarithmic derivative as in the critical-bias proof. Uniform analyticity on a larger disk holds for p near 1/2, and the root at one stays simple with derivative tending to μ_0. The perturbation at one is the sum of the marked tail masses times their respective (variable minus one). Its coefficients are O(1/n); expansion of the pole gives the product of the Poisson probability generating functions uniformly on fixed compact polydisks. This proves the joint law without treating gaps as independent in a finite fixed-length ring.

## Check and scope

For L=128,512,2048,8192 and seven signed values of s from −3 to 3 (including zero), computed the exact finite-law expressions as sums at p=1/2+s/L in floating point. The mass ratios and mean marks agreed with the limiting expressions to O(1/L) in all 56 comparisons. The largest relative mass error at L=8192 was below 0.000294. The finite summed terms, not a fit to simulated maxima, were checked. This studies forward Rule 172 only. The staircase comparison is that an aggregate total can hide which channels contributed to it; no result for the prime wall or Rule 30 is claimed.
