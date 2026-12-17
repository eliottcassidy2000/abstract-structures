# Rare removable frontiers have a quadratic depth cutoff

The [removable-frontier law](https://github.com/eliottcassidy2000/abstract-structures/blob/4861cc08013913c38ce2b009c1675fc2ba569aa3/research/project03-laminar-protector-removable-frontier-law.md) says a uniform optimal protector on 2^d panels has a tight number R_d of removable reads, yet E R_d is asymptotic to d/2. The [internal-probe Gaussian law](https://github.com/eliottcassidy2000/abstract-structures/blob/43c285a5173299c78d83d4bb7c82f0e482d989d4/research/project03-optimal-bank-internal-probes-gaussian-law.md) is for a different count. For the frontier, the rare large values live on a quadratic depth scale. Precisely, for each u≥0,
```
d E[1−exp(−u R_d/d²)] → sqrt(u) tanh(sqrt(u)/2).
```
This is a transform with an explicit rare-event weight d, not a nondegenerate probability limit for R_d/d².

## Proof by the marked recursion

At level j the root is selected with probability p_j=2^j/(2^(j+1)−1). Set z=exp(−u/d²), e=1−z, and x_j=1−E[z^R_j]. The exact recursion is
```
x_0=e,  x_j=p_j e+(1−p_j)(2x_(j−1)−x_(j−1)²).
```
All x_j lie in [0,1], and x_j≤x_(j−1)+e, hence x_j≤(j+1)e. Replace p_j by 1/2 and call the resulting values y_j. The fair map is 1-Lipschitz on [0,1]; each replacement changes one step by at most (p_j−1/2)(e+2x_(j−1))=O((j+1)2^(−j)e). Summing shows |x_d−y_d|=O(e), negligible after multiplication by d.

Put w_j=d y_j. The fair recursion reads
```
w_j−w_(j−1) = (d² e−w_(j−1)²)/(2d).
```
Since d²e→u and w_0→0, and w_j is uniformly bounded for j≤d, this is the Euler scheme on [0,1] for w'=(u−w²)/2, w(0)=0. Convergence follows by the Lipschitz estimate on that bounded interval and iteration of the one-step error bound. Its endpoint is w(1)=sqrt(u)tanh(sqrt(u)/2), including zero at u=0.

For comparison, the limit law taken first at fixed frontier size has 1−E[z^R]=sqrt(1−z), which would give sqrt(u) without the tanh factor. The factor identifies the effect of terminating the recursive computation at finite depth. The small-u slope is 1/2, consistent with the known exact first moment. The proof concerns finite projective read banks and does not use an arithmetic rotation.
