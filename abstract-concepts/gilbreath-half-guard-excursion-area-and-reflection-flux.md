# Gilbreath half-guard excursion area and exact reflection flux

## The half-unit guard is literally a midpoint

Start from the [fractional-guard decoder](https://github.com/eliottcassidy2000/math/blob/a8eb19d233ab7b53a7991ded7e00064c6bd4a4c9/research/gilbreath-single-fractional-guard-mass-decoder.md), the [zero-guard certificate](https://github.com/eliottcassidy2000/math/blob/e4af43ec93359426b4192e5a764cae2b0c93b44e/research/gilbreath-one-guard-linear-mass-certificate.md) and the [two integer guards](https://github.com/eliottcassidy2000/abstract-structures/blob/5c5d515ac737a2dc03c6cac3eabfd3f8701ded1c/abstract-concepts/gilbreath-pooled-loss-two-guards.md). The map at time t is distance to the integer wall w_t. The two adjacent integer-guard states remain adjacent, and distance to an integer is affine on their closed unit interval. So the half-unit trajectory is exactly their midpoint at **every** fold, not just the first.

For odd positive wall heights write the half-unit trajectory as h_t+1/2, with h_0=0. Then
```
h_(t+1) = h_t−w_t       if h_t≥w_t,
h_(t+1) = w_t−1−h_t     if h_t<w_t.
```
In particular at a clean step w_t=1 one gets h_(t+1)=max(0,h_t−1).

## Isolated and paired failures have very different prices

A first bad wall w=2d+1 followed by L clean walls contributes exactly
```
H(4d−H+1)/2, where H=min(L+1,2d),
```
to the sum of the outgoing h states. The outgoing heights are 2d,2d−1,… down to zero. The full isolated-failure area is d(2d+1). In contrast, a second consecutive wall of the same bad height resets the guard to zero and costs nothing additional: the trajectory is 0 → 2d → 0. Therefore, for any given first bad height 2d+1 and sufficiently long recorded horizon, the minimum unrestricted area is 2d, not quadratic. The first outgoing state proves the lower bound and the paired defects attain it.

These patterns really are realizable on positive integer half-gap tapes, not merely unconstrained wall inputs. Given an odd wall list starting at 1, prescribe each adjacent half-gap cone apex b_t=(w_t+w_(t+1))/2. It suffices to realize a prescribed positive apex at depth t while appending one cell to an existing positive tape of length t. Let c_j be the rightmost cell of its depth-j row, j=0,…,t−1. Append b_t+∑c_j. The new extreme path successively subtracts the c_j with nonnegative intermediate values and ends at b_t. Thus the entire wall list is realized by positive half-gaps, preserving all earlier rows' left endpoints. This construction does not force the cumulative sums to be consecutive primes.

## Aggregate identity

Define S_N=∑_{t=1}^N h_t and C_N=∑_{0≤t<N:h_t≥w_t}(2h_(t+1)+1). On the branch h_t<w_t there is equality w_t−1=h_t+h_(t+1); on the other branch subtract the marked contribution 2h_(t+1)+1. Summing,
```
∑_{t=0}^{N−1}(w_t−1) = 2S_N−h_N−C_N.
```
Thus the guard area prices the total wall surplus from below, while the reflection-address sum is exactly the information lost when upper-bounding that surplus by 2S_N. Neither this identity nor the quadratic isolated-defect law supplies an upper bound on S_N for the true prime-2 array. The paired reset is a specific falsifier for an unrestricted quadratic lower bound on guard area in terms of maximum wall height.

Checked computationally on 32,768 odd-wall tapes and all 8,460 isolated-height/clean-length pairs with 1≤d≤60, 0≤L≤140. The arguments have no such cap.

## Independent archive draws

- [Chebyshev covering excess](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/05-knowledge/hypotheses/HYP-3806-chebyshev-equioscillation-covering-excess.md): compare excess above an exact baseline, but test separation. The lonely-runner archive retains the two binding sites; the paired wall counterexample shows why counting separated high points matters here.
- [Fibonacci binary owner transport](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/05-knowledge/results/session41_owned_attachments_fibonacci_20261023/BINARY_PHASE_DICTIONARY.md): its determinant loses chirality. In the half-guard chart the two residue labels agree on the valid unscaled magnitude rule only after retaining the branch label; C_N records the price of forgetting it in a sum.
- [Ihara cut/cycle split](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/05-knowledge/hypotheses/HYP-3728-bass-is-cut-cycle-ihara-ramanujan-meets-heegner.md): keep endpoint flux distinct from a sum over internal marked sites. The exact algebra here is the branch sum and boundary term h_N, not an identification with Ihara zeta.
