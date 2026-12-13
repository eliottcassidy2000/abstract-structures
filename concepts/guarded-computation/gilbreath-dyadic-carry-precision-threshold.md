# The carry ledger stops being sparse at half-log precision

The [carry transfer](https://github.com/eliottcassidy2000/math/commit/327440d46f1b54b9ae7fbb3d8b8441afeeb2557a) gives an exact additive apex representation at depth N=2^m. Pick one of its N(N+1)/2 comparison cells uniformly, and let R be its binomial valuation. Then
```
 (R−m/2)/sqrt(3m/4) ⇒ N(0,1).
```
Thus at precision b=m/2+u sqrt(3m/4)+O(1), the fraction of comparison cells needed by this representation tends to Φ(u). At b/m bounded strictly below one half it tends to zero exponentially, and strictly above one half the omitted fraction does so. This concerns the named representation, not a lower bound on algorithms or a prime result.

A uniform cell is a uniform pair of m-bit words conditioned not to overflow. Unconditioned, its carry process starts at zero, stays in its current state with probability 3/4 and switches with probability 1/4. No overflow conditions the final state to zero; the rejection probability is known exactly and the conditioning weight stays bounded. The normalized tilted transition matrix is T(z)=(1/4)[[3,z],[1,3z]], with z marking each outgoing one. Its dominant eigenvalue near z=1 is
```
 λ(z) = (3(1+z)+sqrt(9(1−z)^2+4z))/8.
```
At z=1 the other eigenvalue is 1/2. Analytic diagonalization gives (T(z)^m)_(0,0) = A(z)λ(z)^m plus an exponentially smaller analytic term, uniformly near z=1, with A(1)=1/2. Hence for the bridge (divide by the value at z=1),
```
 log λ(exp(s)) = s/2 + 3s²/8 + O(s³).
```
One way to see its constants is to factor exp(s/2) and use [3 cosh(s/2)+sqrt(1+9 sinh²(s/2))]/4. Substitute s=iv/sqrt(3m/4) into the characteristic function and remove the centering to obtain exp(−v²/2). For the exponential tails use a small fixed real s of the appropriate sign in Markov's inequality; the expansion balances any fixed deviation from one half. The criterion R<b−1 from the original support count now gives the stated transition.

This interpolates between the exact fixed-precision gasket and the nearly full comparison triangle. The coefficient 3/4 in the fluctuation variance comes from carry persistence, not from independent parity projections.
