# Which zero mode matters? Closed phase hits and inverse-word entropy

A shared question: after replacing a finite configuration by averages, which exceptional frequencies can still change the conclusion? Two precise answers have different quantifiers.

## 1. A finite resonance can force a lower-dimensional search

In the [rational torus test](https://github.com/eliottcassidy2000/each-problem/commit/d92d12002a03ed61062f99af2bbe2113549ec39f), fix a relatively open face with constrained coordinates zt=b/Q and free velocity w. When feasible and g=gcd(z)>0, admissible times form a translate of the group of g equally spaced points. A free character m averages to zero except when g divides m·w. For continuous time the exception is m·w=0. A product tent inside the face has positive mean and an absolutely summable Fourier tail, so a miss forces a bounded nonzero exception. Its primitive direction cuts the search down one dimension after enumerating the rational offsets.

The divisor condition remembers a joint relation. For q=3 the [individual weighted-flow gcd data](https://github.com/eliottcassidy2000/each-problem/commit/dc277b66338096b6978419496afb991bb095cba5) agree for (1,2) and (1,4), yet only the first reaches (1/3,2/3). [Grid vertices alone price every incident face](https://github.com/eliottcassidy2000/each-problem/commit/e2040def5819af914d0e12265257ef1214d73a0d): the exact cost for covering all named q-sector faces in dimension d is the number of primitive cyclic lines modulo q. This is the price of demanding every boundary event, not an estimate of its time average.

## 2. A mass near zero can survive without an exact resonance at zero

For [one-target inverse Collatz histories](https://github.com/eliottcassidy2000/proven-conjectures/commit/70b2ec582f904532d535776f42fa39d77cbcf380), conditional on the cited Plasma estimates, average length-b block sums of the specified centered weighted process. The squared normalized Fourier multiplier

    K_b(t)=|Σ_(j=0)^(b−1) exp(2πijt)/b|²

is continuous for fixed b and bounded by one. First take a subsequential spectral limit at fixed b; only then let b grow. A positive excess ε bits per letter forces mass ≥4ε² at zero in this limit. Persistent alternating correlation can instead place its atom at 1/2. Neither this obstruction nor its converse as a necessary test asserts forward convergence.

**Why not check the exact DC coefficient?** Even the deterministic array X_j=exp(2πij/H), 0≤j<H, has zero total for H>1. Its normalized spectral measures converge to a unit atom at zero: every fixed lag h has coefficient tending to one. Taking b=H before the spectral limit would erase precisely this signal in the full-length average. This is an illustration about arrays, not a claim that this array is a legal shortcut history. Separately, [actual legal histories with a single growing block](https://github.com/eliottcassidy2000/each-problem/commit/dbf40a61b0235768cfdc11829d005f8d413eace1) disprove the uniform remainder for arbitrary admissible weights.

## Transfer test

The torus target is fixed first; its geometry fixes the Fourier cutoff. The entropy criterion fixes the probe first; it gives no uniform rate on a sequence of shrinking spectral neighborhoods. To transfer the latter to finite lengths, one needs both a bound on that mass at scale 1/b and a source estimate uniform at the chosen b. A finite list of exact resonances supplies neither.
