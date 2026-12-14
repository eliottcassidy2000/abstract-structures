# Partial wheel marks: exact sparse overlap coefficient

The [Bernoulli-thinned wrapped Gaussian](https://github.com/eliottcassidy2000/math/commit/28b093de8e443041828d57ffb0d9df6808cd4dda) has likelihood
```
X = (a/η) Σ_(j∈Z) B_j φ(a(j+U)),
```
where U is uniform mod 1, the B_j are iid Bernoulli(η), and a is the lattice spacing. Write F=E|X−1|/2. Put t=η/a and take r>0 such that φ(r)=t. **Whenever a≥2r,**
```
1−F = 2tr + 2 Φbar(r) + O(Φbar(a/2)).
```
The absolute implicit constant can be taken 2. In particular at fixed η in (0,1], a→∞ yields 1−F=2tr+2t/r+O(t/r³), with no t²r² collision penalty from the sparse Poisson case. That penalty reappears only once two eligible central sites can share the same fiber. These are statements about the limiting thinned lattice, not the prime tape.

**Proof.** Since E X=1, the overlap is E min(X,1). There is at most one lattice point within distance a/2 of the center, except a phase tie of probability zero. Let X₀ be the contribution of this nearest point alone. Because min(·,1) is increasing and 1-Lipschitz,
```
E min(X₀,1) ≤ 1−F ≤ E min(X₀,1)+E(X−X₀).
```
The nearest point has uniform coordinate in [−a/2,a/2). Therefore E min(X₀,1)=η/a ∫_{−a/2}^{a/2} min(φ(u)/t,1)du=2tr+2Φbar(r)−2Φbar(a/2). Unfolding the other points gives E(X−X₀)=2Φbar(a/2). This proves the formula and its sign: the omitted error lies between −2Φbar(a/2) and 0. The fully marked wrapped model is the special case η=1. The distinction from the [sparse Poisson expansion](https://github.com/eliottcassidy2000/math/commit/c0fdc6995e88d7f8fa3c2fbac88e82c439765218) is geometric: the lattice rules out two nearest central lifts when a≥2r; independent Poisson arrivals cannot.
